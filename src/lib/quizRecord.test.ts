import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { applyRating, ratingChanges } from "./quizRating";

// Execute the actual migration in isolated PostgreSQL, never in live user data.
const sql = (name: string) => readFileSync(`drizzle/migrations/${name}`, "utf8");
const alice = "00000000-0000-4000-8000-000000000001";
const bob = "00000000-0000-4000-8000-000000000002";
let db: PGlite;

async function signIn(user: string | null, role = "authenticated") {
  await db.exec("RESET ROLE");
  await db.query("SELECT set_config('request.jwt.claim.sub', $1, false)", [user ?? ""]);
  await db.exec(`SET ROLE ${role}`);
}

async function deal(user = alice, question = "general-knowledge/test", category = "general-knowledge", mode = category, seconds = 5, userRating = 1000, questionRating = 1000) {
  await db.exec("RESET ROLE");
  await db.query("UPDATE public.profiles SET rating = $1 WHERE id = $2", [userRating, user]);
  await db.query("INSERT INTO public.quiz_question_ratings VALUES ($1, $2, $3) ON CONFLICT (question_id) DO UPDATE SET rating = excluded.rating", [question, category, questionRating]);
  await db.query(`INSERT INTO public.quiz_sessions
    (user_id, question_id, category, round, served_at, mode, answer_choice, choice_count, initial_rating)
    VALUES ($1,$2,$3,7,clock_timestamp() - ($4 * interval '1 second'),$5,1,4,1000)`, [user, question, category, seconds, mode]);
}

type Result = { correct: boolean; answer: number; seconds: number; userDelta: number; questionDelta: number; userRating: number; questionRating: number };
async function record(question = "general-knowledge/test", choice: number | null = 1) {
  const { rows } = await db.query<{ result: Result }>("SELECT public.quiz_record_answer($1, $2) AS result", [question, choice]);
  return rows[0]!.result;
}

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
    CREATE SCHEMA auth;
    CREATE TABLE auth.users (id uuid PRIMARY KEY);
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS
      $$ SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    GRANT USAGE ON SCHEMA public, auth TO anon, authenticated, service_role;
    GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated, service_role;`);
  await db.exec(sql("0001_migration.sql"));
  await db.exec(sql("0003_quiz_sessions_per_category.sql"));
  // Reproduce the existing private-rating policy, without the obsolete problems table.
  await db.exec('DROP POLICY "read ratings" ON public.quiz_question_ratings; REVOKE SELECT ON public.quiz_question_ratings FROM authenticated;');
  await db.exec(sql("0007_authenticated_quiz_recording.sql"));
  await db.exec(sql("0009_quiz_forfeit_question.sql"));
  await db.exec(sql("0010_quiz_min_user_rating.sql"));
  // Live Cloud has these grants, but no session policies: RLS must still hide answers.
  await db.exec("GRANT SELECT, UPDATE ON public.quiz_sessions TO authenticated");
  await db.query("INSERT INTO auth.users VALUES ($1), ($2)", [alice, bob]);
}, 30000);

beforeEach(async () => {
  await db.exec("RESET ROLE; TRUNCATE public.quiz_sessions, public.quiz_attempts, public.quiz_question_ratings; UPDATE public.profiles SET rating = 1000;");
});
afterAll(async () => { await db?.close(); });

describe("authenticated quiz recording", () => {
  it("rejects a null auth.uid even for the authenticated role", async () => {
    await signIn(null);
    await expect(record()).rejects.toThrow("Authentication required");
  });
  it("does not grant anonymous users execute permission", async () => {
    await signIn(null, "anon");
    await expect(record()).rejects.toThrow("permission denied");
  });
  it("keeps the caller-supplied scoring function inaccessible to players", async () => {
    await signIn(alice);
    await expect(db.query("SELECT public.quiz_record($1,'fake','general-knowledge',1,true,0,20,-5)", [alice])).rejects.toThrow("permission denied");
  });
  it("cannot answer another user's active question", async () => {
    await deal(bob);
    await signIn(alice);
    await expect(record()).rejects.toThrow("No active question");
    await db.exec("RESET ROLE");
    expect((await db.query("SELECT * FROM public.quiz_attempts")).rows).toHaveLength(0);
    expect((await db.query("SELECT * FROM public.quiz_sessions")).rows).toHaveLength(1);
  });
  it("atomically records an answer and updates both ratings", async () => {
    await deal(); await signIn(alice);
    expect(await record()).toMatchObject({ correct: true, answer: 1, userDelta: 15, questionDelta: -3, userRating: 1015, questionRating: 997 });
    await db.exec("RESET ROLE");
    const { rows } = await db.query("SELECT user_id, category, round, correct FROM public.quiz_attempts");
    expect(rows).toEqual([{ user_id: alice, category: "general-knowledge", round: 7, correct: true }]);
    expect((await db.query<{ rating: number }>("SELECT rating FROM public.profiles WHERE id=$1", [alice])).rows[0]?.rating).toBe(1015);
    expect((await db.query<{ rating: number }>("SELECT rating FROM public.profiles WHERE id=$1", [bob])).rows[0]?.rating).toBe(1000);
    expect((await db.query("SELECT * FROM public.quiz_sessions")).rows).toHaveLength(0);
  });
  it("allows one attempt only, including two queued submissions", async () => {
    await deal(); await signIn(alice);
    const results = await Promise.allSettled([record(), record()]);
    expect(results.map(r => r.status)).toEqual(["fulfilled", "rejected"]);
    expect((await db.query("SELECT * FROM public.quiz_attempts")).rows).toHaveLength(1);
  });
  it("clears only the answered category lock", async () => {
    await deal();
    await deal(alice, "short-problems/other", "short-problems", "all");
    await signIn(alice); await record();
    await db.exec("RESET ROLE");
    expect((await db.query("SELECT question_id,mode FROM public.quiz_sessions")).rows).toEqual([{ question_id: "short-problems/other", mode: "all" }]);
  });
  it.each([-1, 4, null])("rejects invalid choice %s without consuming the lock", async choice => {
    await deal(); await signIn(alice);
    await expect(record(undefined, choice)).rejects.toThrow("Invalid answer");
    await db.exec("RESET ROLE");
    expect((await db.query("SELECT * FROM public.quiz_sessions")).rows).toHaveLength(1);
    expect((await db.query("SELECT * FROM public.quiz_attempts")).rows).toHaveLength(0);
  });
  it("fails closed for a legacy session until the trusted dealer refreshes it", async () => {
    await deal();
    await db.exec("UPDATE public.quiz_sessions SET answer_choice = NULL");
    await signIn(alice);
    await expect(record()).rejects.toThrow("trusted dealer");
  });
  it("does not expose or allow players to change answer snapshots", async () => {
    await deal(); await signIn(alice);
    expect((await db.query("SELECT answer_choice FROM public.quiz_sessions")).rows).toEqual([]);
    await db.exec("UPDATE public.quiz_sessions SET answer_choice = 0");
    expect((await record()).answer).toBe(1);
  });
  it("rolls back all changes when an attempt insert fails", async () => {
    await deal();
    await db.exec("ALTER TABLE public.quiz_attempts ADD CONSTRAINT test_reject CHECK (false)");
    await signIn(alice);
    await expect(record()).rejects.toThrow("test_reject");
    await db.exec("RESET ROLE; ALTER TABLE public.quiz_attempts DROP CONSTRAINT test_reject");
    expect((await db.query("SELECT * FROM public.quiz_sessions")).rows).toHaveLength(1);
    expect((await db.query<{ rating: number }>("SELECT rating FROM public.profiles WHERE id=$1", [alice])).rows[0]?.rating).toBe(1000);
    expect((await db.query<{ rating: number }>("SELECT rating FROM public.quiz_question_ratings")).rows[0]?.rating).toBe(1000);
  });
  it.each([
    ["general-knowledge", 5, 0, 5000, true],
    ["general-knowledge", 70, 5000, 0, true],
    ["general-knowledge", 5, 5000, 0, false],
    ["general-knowledge", 5, 0, 5000, false],
    ["general-knowledge", 35, 1000, 1200, true],
    ["short-problems", 5, 1000, 1000, true],
    ["short-problems", 330, 1800, 1200, true],
    ["short-problems", 700, 1000, 1000, true],
    ["short-problems", 5, 1000, 1000, false],
    ["general-knowledge", 5, 100, 100, false],
    ["general-knowledge", 5, 105, 105, false],
    ["general-knowledge", 5, 113, 113, false],
    ["general-knowledge", 5, 100, 40, true],
    ["short-problems", 5, 4999, 5000, true],
  ] as const)("matches existing scoring for %s at %ss, ratings %s/%s, correct=%s", async (category, seconds, userRating, questionRating, correct) => {
    await deal(alice, "test", category, category, seconds, userRating, questionRating);
    await signIn(alice);
    const result = await record("test", correct ? 1 : 0);
    expect(result).toMatchObject({ ...applyRating({ category, seconds: result.seconds, userRating, questionRating, correct }), correct });
  });
});

describe("minimum player rating of 100", () => {
  const stored = async (user = alice) => {
    await db.exec("RESET ROLE");
    return (await db.query<{ rating: number }>("SELECT rating FROM public.profiles WHERE id=$1", [user])).rows[0]?.rating;
  };
  it.each([[100, 100, 0], [105, 100, -5], [113, 101, -12]])("a wrong answer at %i leaves %i (%i)", async (before, after, delta) => {
    await deal(alice, undefined, undefined, undefined, 5, before, before);
    await signIn(alice);
    expect(await record(undefined, 0)).toMatchObject({ correct: false, userRating: after, userDelta: delta });
    expect(await stored()).toBe(after);
    // The history holds the change that really happened.
    expect((await db.query("SELECT user_delta FROM public.quiz_attempts")).rows).toEqual([{ user_delta: delta }]);
  });
  it("holds for End Quiz too", async () => {
    await deal(alice, undefined, undefined, undefined, 5, 105, 105);
    await signIn(alice);
    const { rows } = await db.query<{ result: Result }>("SELECT public.quiz_forfeit_question('general-knowledge/test') AS result");
    expect(rows[0]?.result).toMatchObject({ userRating: 100, userDelta: -5 });
    expect(await stored()).toBe(100);
  });
  it("holds in the older service-role function", async () => {
    await deal(alice, undefined, undefined, undefined, 5, 105, 105);
    await db.exec("SET ROLE service_role");
    await db.query("SELECT public.quiz_record($1,'general-knowledge/test','general-knowledge',1,false,5,-12,3)", [alice]);
    expect(await stored()).toBe(100);
  });
  it("lifts players who are already below, and only them, also when run twice", async () => {
    await db.query("UPDATE public.profiles SET rating = 40 WHERE id = $1", [alice]);
    await db.exec(sql("0010_quiz_min_user_rating.sql"));
    await db.exec(sql("0010_quiz_min_user_rating.sql"));
    expect(await stored(alice)).toBe(100);
    expect(await stored(bob)).toBe(1000);
    await signIn(null, "anon");
    await expect(record()).rejects.toThrow("permission denied");
  });
});

describe("End Quiz forfeit", () => {
  async function forfeit(question = "general-knowledge/test") {
    const { rows } = await db.query<{ result: Result | null }>("SELECT public.quiz_forfeit_question($1) AS result", [question]);
    return rows[0]!.result;
  }

  it("rejects a null auth.uid and anonymous callers", async () => {
    await deal();
    await signIn(null);
    await expect(forfeit()).rejects.toThrow("Authentication required");
    await signIn(null, "anon");
    await expect(forfeit()).rejects.toThrow("permission denied");
  });
  it("counts the open question as a wrong answer, scored exactly like one", async () => {
    await deal(alice, "general-knowledge/test", "general-knowledge", "general-knowledge", 20, 1200, 900);
    await signIn(alice);
    const result = await forfeit();
    const expected = ratingChanges({ category: "general-knowledge", seconds: result!.seconds, userRating: 1200, questionRating: 900, correct: false });
    expect(result).toMatchObject({ ...expected, correct: false, answer: 1, userRating: 1200 + expected.userDelta, questionRating: 900 + expected.questionDelta });
    await db.exec("RESET ROLE");
    expect((await db.query("SELECT correct, round FROM public.quiz_attempts")).rows).toEqual([{ correct: false, round: 7 }]);
    expect((await db.query("SELECT * FROM public.quiz_sessions")).rows).toHaveLength(0);
  });
  it("returns null when nothing is open, without touching the rating", async () => {
    await signIn(alice);
    expect(await forfeit()).toBeNull();
    await deal(); await signIn(alice);
    await record();
    expect(await forfeit()).toBeNull();
    await db.exec("RESET ROLE");
    expect((await db.query("SELECT * FROM public.quiz_attempts")).rows).toHaveLength(1);
  });
  it("cannot end another user's question", async () => {
    await deal(bob);
    await signIn(alice);
    expect(await forfeit()).toBeNull();
    await db.exec("RESET ROLE");
    expect((await db.query("SELECT * FROM public.quiz_sessions")).rows).toHaveLength(1);
    expect((await db.query("SELECT * FROM public.quiz_attempts")).rows).toHaveLength(0);
  });
  it("ends only the forfeited category's question", async () => {
    await deal();
    await deal(alice, "short-problems/other", "short-problems");
    await signIn(alice); await forfeit();
    await db.exec("RESET ROLE");
    expect((await db.query("SELECT question_id FROM public.quiz_sessions")).rows).toEqual([{ question_id: "short-problems/other" }]);
  });
});
