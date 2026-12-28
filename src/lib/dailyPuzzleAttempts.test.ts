import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

// Execute the actual migration in isolated PostgreSQL, never in live user data.
const migration = readFileSync("drizzle/migrations/0012_daily_puzzle_attempts.sql", "utf8");
const alice = "00000000-0000-4000-8000-000000000001";
const bob = "00000000-0000-4000-8000-000000000002";
let db: PGlite;

async function signIn(user: string | null, role = "authenticated") {
  await db.exec("RESET ROLE");
  await db.query("SELECT set_config('request.jwt.claim.sub', $1, false)", [user ?? ""]);
  await db.exec(`SET ROLE ${role}`);
}

type Save = {
  user?: string;
  puzzle?: string;
  difficulty?: string;
  /** Days from the server's UTC day. */
  offset?: number;
  status?: string;
  score?: number | null;
  hints?: number;
  guesses?: unknown;
};

/** The upsert PostgREST runs for the app's save. */
const save = (s: Save = {}) =>
  db.query(
    `INSERT INTO public.daily_puzzle_attempts
       (user_id, puzzle_type, difficulty, puzzle_date, status, score, hints_used, guesses)
     VALUES ($1, $2, $3, (now() AT TIME ZONE 'UTC')::date + $4::int, $5, $6, $7, $8::jsonb)
     ON CONFLICT (user_id, puzzle_type, difficulty, puzzle_date) DO UPDATE SET
       user_id = EXCLUDED.user_id, puzzle_type = EXCLUDED.puzzle_type,
       difficulty = EXCLUDED.difficulty, puzzle_date = EXCLUDED.puzzle_date,
       status = EXCLUDED.status, score = EXCLUDED.score,
       hints_used = EXCLUDED.hints_used, guesses = EXCLUDED.guesses`,
    [
      s.user ?? alice,
      s.puzzle ?? "messier",
      s.difficulty ?? "easy",
      s.offset ?? 0,
      s.status ?? "in_progress",
      s.score ?? null,
      s.hints ?? 0,
      JSON.stringify(s.guesses ?? [31]),
    ],
  );

async function rows() {
  const r = await db.query<{
    puzzle_type: string;
    difficulty: string;
    status: string;
    hints_used: number;
    guesses: unknown;
    done: boolean;
  }>(
    `SELECT puzzle_type, difficulty, status, hints_used, guesses, completed_at IS NOT NULL AS done
       FROM public.daily_puzzle_attempts ORDER BY puzzle_type, difficulty, puzzle_date`,
  );
  return r.rows;
}

beforeAll(async () => {
  db = new PGlite();
  // Like Supabase, new tables are open to the API roles until revoked.
  await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
    CREATE SCHEMA auth;
    CREATE TABLE auth.users (id uuid PRIMARY KEY);
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS
      $$ SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    GRANT USAGE ON SCHEMA public, auth TO anon, authenticated, service_role;
    GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated, service_role;
    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated;`);
  await db.exec(migration);
  await db.exec(migration); // safe to run twice
  await db.query("INSERT INTO auth.users VALUES ($1), ($2)", [alice, bob]);
}, 30000);
beforeEach(async () => {
  await db.exec("RESET ROLE; TRUNCATE public.daily_puzzle_attempts;");
  await signIn(alice);
});
afterAll(async () => {
  await db?.close();
});

describe("daily puzzle attempts", () => {
  it("keeps one row per puzzle, mode and day, from the first guess to the end", async () => {
    await save({ guesses: [31] });
    expect(await rows()).toMatchObject([{ status: "in_progress", guesses: [31], done: false }]);
    await save({ guesses: [31, 42] });
    await save({ guesses: [31, 42, 13], status: "won", score: 3 });
    await save({ difficulty: "hard", guesses: [1], status: "forfeited" });
    await save({ puzzle: "constellio", guesses: ["Ori", "Tau"] });
    await save({ guesses: [5], offset: -1 }); // a game saved after its day
    expect(await rows()).toMatchObject([
      { puzzle_type: "constellio", difficulty: "easy", guesses: ["Ori", "Tau"] },
      { puzzle_type: "messier", difficulty: "easy", guesses: [5] },
      { puzzle_type: "messier", difficulty: "easy", guesses: [31, 42, 13], done: true },
      { puzzle_type: "messier", difficulty: "hard", status: "forfeited", done: true },
    ]);
  });

  it.each(["won", "forfeited", "lost"])("never changes a %s game", async (status) => {
    await save({ guesses: [31, 42], status });
    await save({ guesses: [] });
    await save({ guesses: [1, 2, 3, 4] });
    await save({ guesses: [1, 2, 3], status: "won" });
    expect(await rows()).toMatchObject([{ status, guesses: [31, 42] }]);
  });

  it("ignores an unfinished game that is not further on", async () => {
    await save({ guesses: [31, 42] });
    await save({ guesses: [7] }); // stale tab, or an out-of-order request
    await save({ guesses: [7, 8] });
    expect(await rows()).toMatchObject([{ guesses: [31, 42], hints_used: 0 }]);
    await save({ guesses: [31, 42], hints: 1 });
    await save({ guesses: [31, 42], hints: 0 });
    expect(await rows()).toMatchObject([{ guesses: [31, 42], hints_used: 1 }]);
    // Finishing counts even in fewer guesses.
    await save({ guesses: [13], status: "won", score: 1 });
    expect(await rows()).toMatchObject([{ status: "won", guesses: [13] }]);
  });

  it("keeps players to their own rows", async () => {
    await save();
    await signIn(bob);
    expect(await rows()).toEqual([]);
    await expect(save({ user: alice, guesses: [1, 2, 3] })).rejects.toThrow("row-level security");
    const hit = await db.query("UPDATE public.daily_puzzle_attempts SET status = 'won'");
    expect(hit.affectedRows).toBe(0);
    await expect(db.query("DELETE FROM public.daily_puzzle_attempts")).rejects.toThrow(
      "permission denied",
    );
    await signIn(null, "anon");
    await expect(rows()).rejects.toThrow("permission denied");
    await expect(save()).rejects.toThrow("permission denied");
  });

  it("refuses future days, unknown values and oversized logs", async () => {
    await expect(save({ offset: 1 })).rejects.toThrow("row-level security");
    await expect(save({ puzzle: "chess" })).rejects.toThrow("check constraint");
    await expect(save({ difficulty: "medium" })).rejects.toThrow("check constraint");
    await expect(save({ status: "cheated" })).rejects.toThrow("check constraint");
    await expect(save({ guesses: ["x".repeat(5000)] })).rejects.toThrow("check constraint");
    expect(await rows()).toEqual([]);
  });
});
