import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { clampRating, ratingChanges, START_RATING, type QuizCategory } from "./quizRating";
import {
  matchesFilters,
  validateSettings,
  type PoolEntry,
  type PracticeSettings,
} from "./quizPractice";
import { chooseNext, dayKey, freshEntropy, pickIndex, type PickSeed } from "./quizPick";

export type QuizMode = QuizCategory | "all";

async function admin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

async function userRating(db: Awaited<ReturnType<typeof admin>>, userId: string) {
  const { data } = await db.from("profiles").select("rating").eq("id", userId).maybeSingle();
  if (data) return data.rating;
  await db.from("profiles").insert({ id: userId });
  return START_RATING;
}

/**
 * Local dev usually has no service role key (Lovable Cloud keeps it), so the
 * rated quiz can't use the database there. It runs on this in-memory store
 * instead: one dev server is one process, and the browser's saved state
 * (`hint`) refills it after a restart. Never used in production.
 */
const LOCAL_MODE = import.meta.env.DEV && !process.env["SUPABASE_SERVICE_ROLE_KEY"];
type LocalUser = {
  rating: number;
  session: { questionId: string; servedAt: number } | null;
  seen: Set<string>;
};
const localUsers = new Map<string, LocalUser>();
const localQuestionRatings = new Map<string, number>();

/** What the browser remembers, sent with each request (see ratedQuizStorage.ts). */
type NextInput = {
  mode: QuizMode;
  salt?: string;
  hint?: { lockedId?: string | null; seen?: string[]; rating?: number | null };
};

function validateNext(input: NextInput) {
  if (!["all", "general-knowledge", "short-problems"].includes(input?.mode))
    throw new Error("Bad mode");
  const salt = typeof input.salt === "string" ? input.salt.slice(0, 100) : "";
  const h = input.hint ?? {};
  return {
    mode: input.mode,
    salt,
    hint: {
      lockedId: typeof h.lockedId === "string" ? h.lockedId : null,
      seen: Array.isArray(h.seen) ? h.seen.filter((s) => typeof s === "string").slice(-5000) : [],
      rating:
        typeof h.rating === "number" && Number.isFinite(h.rating)
          ? clampRating(Math.round(h.rating))
          : null,
    },
  };
}

const seedFor = (salt: string): PickSeed => ({ salt, day: dayKey(), entropy: freshEntropy() });

function poolFor<T extends { category: QuizCategory }>(questions: T[], mode: QuizMode) {
  const cats: QuizCategory[] = mode === "all" ? ["general-knowledge", "short-problems"] : [mode];
  return { cats, pool: questions.filter((q) => cats.includes(q.category)) };
}

type ServedQuestion = {
  id: string;
  category: QuizCategory;
  text: string;
  choices: string[];
  rating: number;
  elapsed: number;
};
type NextResult = {
  question: ServedQuestion | null;
  userRating: number;
  /** A new round began in this category: the browser forgets what it saw there. */
  resetCategory: QuizCategory | null;
  /** Served by the in-memory local-dev store. */
  local: boolean;
};

export const getNextQuestion = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(validateNext)
  .handler(async ({ data, context }): Promise<NextResult> => {
    const { QUIZ_QUESTIONS } = await import("./quizContent.server");
    if (LOCAL_MODE) return localNext(QUIZ_QUESTIONS, context.userId, data);

    const db = await admin();
    const userId = context.userId;
    const { cats, pool } = poolFor(QUIZ_QUESTIONS, data.mode);
    const rating = await userRating(db, userId);

    // An unanswered question stays locked, whatever the category: reloading,
    // leaving or switching category can't skip it or reset its timer.
    const { data: session } = await db
      .from("quiz_sessions")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();
    let chosen = session ? QUIZ_QUESTIONS.find((q) => q.id === session.question_id) : undefined;
    let round = session?.round ?? 1;
    let servedAt = session?.served_at ?? new Date().toISOString();
    let resetCategory: QuizCategory | null = null;

    if (!chosen) {
      if (pool.length === 0)
        return { question: null, userRating: rating, resetCategory: null, local: false };
      type Cand = { q: (typeof pool)[number]; round: number };
      const fresh: Cand[] = [];
      const restart: Cand[] = [];
      for (const cat of cats) {
        const catQs = pool.filter((q) => q.category === cat);
        if (!catQs.length) continue;
        const { data: last } = await db
          .from("quiz_attempts")
          .select("round")
          .eq("user_id", userId)
          .eq("category", cat)
          .order("round", { ascending: false })
          .limit(1);
        const r = last?.[0]?.round ?? 1;
        const { data: seenRows } = await db
          .from("quiz_attempts")
          .select("question_id")
          .eq("user_id", userId)
          .eq("category", cat)
          .eq("round", r);
        const seen = new Set((seenRows ?? []).map((s) => s.question_id));
        const unseen = catQs.filter((q) => !seen.has(q.id));
        // A category starts a new round only once every question in it was answered.
        if (unseen.length) unseen.forEach((q) => fresh.push({ q, round: r }));
        else catQs.forEach((q) => restart.push({ q, round: r + 1 }));
      }
      const candidates = fresh.length ? fresh : restart;
      const pick = candidates[pickIndex(candidates.length, seedFor(data.salt))];
      chosen = pick.q;
      round = pick.round;
      if (!fresh.length) resetCategory = chosen.category;
      servedAt = new Date().toISOString();
      await db.from("quiz_sessions").upsert({
        user_id: userId,
        question_id: chosen.id,
        category: chosen.category,
        round,
        served_at: servedAt,
      });
    }

    await db
      .from("quiz_question_ratings")
      .upsert(
        { question_id: chosen.id, category: chosen.category, rating: chosen.initialRating },
        { onConflict: "question_id", ignoreDuplicates: true },
      );
    const { data: qr } = await db
      .from("quiz_question_ratings")
      .select("rating")
      .eq("question_id", chosen.id)
      .single();

    return {
      userRating: rating,
      resetCategory,
      local: false,
      question: {
        id: chosen.id,
        category: chosen.category,
        text: chosen.text,
        choices: chosen.choices,
        rating: qr?.rating ?? chosen.initialRating,
        elapsed: Math.max(0, (Date.now() - new Date(servedAt).getTime()) / 1000),
      },
    };
  });

type QuizQuestions = (typeof import("./quizContent.server"))["QUIZ_QUESTIONS"];

function localNext(
  questions: QuizQuestions,
  userId: string,
  data: ReturnType<typeof validateNext>,
): NextResult {
  let user = localUsers.get(userId);
  if (!user) {
    user = {
      rating: data.hint.rating ?? START_RATING,
      session: null,
      seen: new Set(data.hint.seen),
    };
    localUsers.set(userId, user);
  }
  // After a dev-server restart the lock lives on in the browser.
  if (!user.session && data.hint.lockedId && questions.some((q) => q.id === data.hint.lockedId)) {
    user.session = { questionId: data.hint.lockedId, servedAt: Date.now() };
  }
  let chosen = user.session ? questions.find((q) => q.id === user.session!.questionId) : undefined;
  let resetCategory: QuizCategory | null = null;
  if (!chosen) {
    const next = chooseNext(poolFor(questions, data.mode).pool, user.seen, seedFor(data.salt));
    if (!next) return { question: null, userRating: user.rating, resetCategory: null, local: true };
    chosen = next.question;
    if (next.reset) {
      resetCategory = chosen.category;
      for (const id of user.seen) if (id.startsWith(`${resetCategory}/`)) user.seen.delete(id);
    }
    user.session = { questionId: chosen.id, servedAt: Date.now() };
  }
  return {
    userRating: user.rating,
    resetCategory,
    local: true,
    question: {
      id: chosen.id,
      category: chosen.category,
      text: chosen.text,
      choices: chosen.choices,
      rating: localQuestionRatings.get(chosen.id) ?? chosen.initialRating,
      elapsed: Math.max(0, (Date.now() - user.session!.servedAt) / 1000),
    },
  };
}

export const submitAnswer = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { questionId: string; choice: number }) => {
    if (typeof input.questionId !== "string" || !Number.isInteger(input.choice))
      throw new Error("Bad input");
    return input;
  })
  .handler(async ({ data, context }) => {
    const { QUIZ_QUESTIONS } = await import("./quizContent.server");
    const userId = context.userId;

    if (LOCAL_MODE) {
      const user = localUsers.get(userId);
      if (!user?.session || user.session.questionId !== data.questionId)
        throw new Error("This question is no longer active.");
      const q = QUIZ_QUESTIONS.find((x) => x.id === data.questionId);
      if (!q) throw new Error("Question not found.");
      const seconds = (Date.now() - user.session.servedAt) / 1000;
      const qRating = localQuestionRatings.get(q.id) ?? q.initialRating;
      const correct = data.choice === q.answer;
      const changes = applyRating({
        userRating: user.rating,
        questionRating: qRating,
        correct,
        category: q.category,
        seconds,
      });
      user.rating = changes.userRating;
      localQuestionRatings.set(q.id, changes.questionRating);
      user.seen.add(q.id);
      user.session = null;
      return { correct, answer: q.answer, seconds, ...changes };
    }

    const db = await admin();
    const { data: session } = await db
      .from("quiz_sessions")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();
    if (!session || session.question_id !== data.questionId)
      throw new Error("This question is no longer active.");
    const q = QUIZ_QUESTIONS.find((x) => x.id === data.questionId);
    if (!q) throw new Error("Question not found.");

    const seconds = (Date.now() - new Date(session.served_at).getTime()) / 1000;
    const uRating = await userRating(db, userId);
    const { data: qr } = await db
      .from("quiz_question_ratings")
      .select("rating")
      .eq("question_id", q.id)
      .single();
    const qRating = qr?.rating ?? q.initialRating;
    const correct = data.choice === q.answer;
    const changes = applyRating({
      userRating: uRating,
      questionRating: qRating,
      correct,
      category: q.category,
      seconds,
    });

    const { error } = await db.rpc("quiz_record", {
      p_user: userId,
      p_question: q.id,
      p_category: q.category,
      p_round: session.round,
      p_correct: correct,
      p_seconds: Math.round(seconds * 10) / 10,
      p_user_delta: changes.userDelta,
      p_question_delta: changes.questionDelta,
    });
    if (error) {
      console.error(error);
      throw new Error("Could not save your answer.");
    }

    return { correct, answer: q.answer, seconds, ...changes };
  });

/**
 * The one place an answer turns into rating changes; the maths itself is
 * ratingChanges in quizRating.ts and is unchanged.
 *
 * TODO: rating will later combine the problem's stars (out of 5), its contest
 * (OJAA | ONAA) and a custom difficultyIndex. Change it here and in
 * quizRating.ts only.
 */
function applyRating(input: Parameters<typeof ratingChanges>[0]) {
  const { userDelta, questionDelta } = ratingChanges(input);
  return {
    userDelta,
    questionDelta,
    userRating: clampRating(input.userRating + userDelta),
    questionRating: clampRating(input.questionRating + questionDelta),
  };
}

// ---------------------------------------------------------------------------
// Practice tests: unrated, a filtered set of OJAA/ONAA grile answered in one
// go. Answers and solutions are sent only by gradePracticeTest, and only for
// the questions a signed token says were served to this user.

async function practicePool() {
  const { QUIZ_QUESTIONS } = await import("./quizContent.server");
  return QUIZ_QUESTIONS.filter((q) => q.category === "short-problems" && q.problem);
}

const b64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

// Local dev usually has no service role key (Lovable Cloud keeps it). One dev
// server is one process, so a random per-process secret is enough there.
const DEV_SECRET = import.meta.env.DEV ? crypto.randomUUID() : undefined;

async function sign(payload: string) {
  const secret = process.env["SUPABASE_SERVICE_ROLE_KEY"] ?? DEV_SECRET;
  if (!secret) throw new Error("Server is missing its signing key.");
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return b64url(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(payload))));
}

type TestToken = { u: string; q: string[]; t: number; m: number };

export const getPracticePool = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async (): Promise<PoolEntry[]> => {
    const pool = await practicePool();
    return pool.map((q) => ({
      contest: q.problem!.contest,
      topics: q.problem!.topics,
      difficulty: q.problem!.difficulty,
    }));
  });

export const startPracticeTest = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: PracticeSettings) => validateSettings(input))
  .handler(async ({ data, context }) => {
    // Keep the player's open rated question out, so a practice test can't
    // be used to look up its answer. Without a service role key (local dev)
    // the lock is in the in-memory store.
    let session: { question_id: string } | null = null;
    if (LOCAL_MODE) {
      const local = localUsers.get(context.userId)?.session;
      session = local ? { question_id: local.questionId } : null;
    } else {
      const db = await admin();
      ({ data: session } = await db
        .from("quiz_sessions")
        .select("question_id")
        .eq("user_id", context.userId)
        .maybeSingle());
    }
    const matching = (await practicePool()).filter(
      (q) =>
        q.id !== session?.question_id &&
        matchesFilters(
          {
            contest: q.problem!.contest,
            topics: q.problem!.topics,
            difficulty: q.problem!.difficulty,
          },
          data,
        ),
    );
    // Fisher–Yates shuffle, then take the first `count`.
    for (let i = matching.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [matching[i], matching[j]] = [matching[j], matching[i]];
    }
    const picked = matching.slice(0, data.count);
    if (!picked.length) throw new Error("No questions match these filters.");

    const startedAt = Date.now();
    const payload = btoa(
      JSON.stringify({
        u: context.userId,
        q: picked.map((q) => q.id),
        t: startedAt,
        m: data.minutes,
      } satisfies TestToken),
    );
    return {
      token: `${payload}.${await sign(payload)}`,
      minutes: data.minutes,
      questions: picked.map((q) => ({
        id: q.id,
        text: q.text,
        choices: q.choices,
        problemId: q.problem!.id,
        title: q.problem!.title,
        contest: q.problem!.contest,
        year: q.problem!.year,
        round: q.problem!.round,
        topics: q.problem!.topics,
        difficulty: q.problem!.difficulty,
      })),
    };
  });

export const gradePracticeTest = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { token: string; choices: (number | null)[] }) => {
    if (typeof input?.token !== "string" || !Array.isArray(input.choices))
      throw new Error("Bad input");
    return input;
  })
  .handler(async ({ data, context }) => {
    const [payload, sig] = data.token.split(".");
    if (!payload || !sig || (await sign(payload)) !== sig)
      throw new Error("This test is not valid.");
    const token = JSON.parse(atob(payload)) as TestToken;
    if (token.u !== context.userId) throw new Error("This test is not valid.");
    if (data.choices.length !== token.q.length) throw new Error("Bad input");

    const pool = await practicePool();
    const elapsed = (Date.now() - token.t) / 1000;
    // With a timer, time taken stops at the limit (auto-submit lands a moment late).
    const seconds = token.m ? Math.min(elapsed, token.m * 60) : elapsed;

    const results = token.q.map((id, i) => {
      const q = pool.find((x) => x.id === id);
      const raw = data.choices[i];
      const choice =
        q && Number.isInteger(raw) && raw! >= 0 && raw! < q.choices.length ? raw : null;
      return {
        id,
        choice,
        answer: q?.answer ?? null,
        correct: !!q && choice === q.answer,
        solution: q?.problem?.solution ?? null,
      };
    });
    return {
      seconds,
      timedOut: !!token.m && elapsed >= token.m * 60,
      score: results.filter((r) => r.correct).length,
      results,
    };
  });
