import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { clampRating, ratingChanges, START_RATING, type QuizCategory } from "./quizRating";
import {
  inLanguage,
  matchesFilters,
  PRACTICE_LANGS,
  validateSettings,
  withoutImmediateRepeat,
  type PracticeLang,
  type PoolEntry,
  type PracticeSettings,
} from "./quizPractice";
import { dayKey, freshEntropy, pickIndex, type PickSeed } from "./quizPick";
import {
  localAnswer,
  localDeal,
  localOpenIds,
  localUser,
  LOCAL_MODES,
  type LocalHint,
  type LocalStore,
} from "./quizLocalStore";

export type QuizMode = QuizCategory | "all";

/**
 * Dealing rated questions still needs the service role: players can't write
 * `quiz_sessions` (it holds the private answer) or read question ratings.
 * Submitting answers and practice tests do not.
 */
const hasServiceRole = () => !!process.env["SUPABASE_SERVICE_ROLE_KEY"];

async function admin() {
  if (!hasServiceRole()) {
    console.error("[quiz] SUPABASE_SERVICE_ROLE_KEY is not set: rated questions can't be dealt.");
    throw new Error("The rated quiz is temporarily unavailable. Practice tests still work.");
  }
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
const LOCAL_MODE = import.meta.env.DEV && !hasServiceRole();
const localUsers: LocalStore = new Map();
const localQuestionRatings = new Map<string, number>();

/** What the browser remembers, sent with each request (see ratedQuizStorage.ts). */
type NextInput = {
  mode: QuizMode;
  /**
   * false: only restore a question that is already locked, never deal one
   * (the page opening). Leaving it out deals, as before.
   */
  deal?: boolean;
  /** Narrows which new question is dealt; an open question stays whatever it is. */
  lang?: PracticeLang;
  salt?: string;
  /** The open question of each category, as this browser remembers it. */
  hint?: { locks?: Partial<Record<QuizMode, string>>; seen?: string[]; rating?: number | null };
};

function validateNext(input: NextInput) {
  if (!["all", "general-knowledge", "short-problems"].includes(input?.mode))
    throw new Error("Bad mode");
  const lang = input.lang ?? "both";
  if (!PRACTICE_LANGS.includes(lang)) throw new Error("Bad language");
  const salt = typeof input.salt === "string" ? input.salt.slice(0, 100) : "";
  const h = input.hint ?? {};
  const rawLocks: Record<string, unknown> = h.locks && typeof h.locks === "object" ? h.locks : {};
  const locks: LocalHint["locks"] = {};
  for (const m of LOCAL_MODES) {
    const id = rawLocks[m];
    if (typeof id === "string") locks[m] = id.slice(0, 300);
  }
  return {
    mode: input.mode,
    lang,
    deal: input.deal !== false,
    salt,
    hint: {
      locks,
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
  /** Nothing was locked and nothing was dealt (`deal: false`): show the start screen. */
  idle: boolean;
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

    // Each category has its own open question (quiz_sessions, one row per
    // mode), locked until answered: reloading, leaving or switching category
    // can't skip it or reset its timer. Same rules as quizLocalStore.ts.
    const { data: sessions, error: sessionsError } = await db
      .from("quiz_sessions")
      .select("*")
      .eq("user_id", userId);
    if (sessionsError) {
      console.error(sessionsError);
      throw new Error("Could not load your quiz.");
    }
    const mine = (sessions ?? []).find((s) => s.mode === data.mode);
    let chosen = mine
      ? pool.find((q) => q.id === mine.question_id && q.category === mine.category)
      : undefined;
    let round = mine?.round ?? 1;
    let servedAt = mine?.served_at ?? new Date().toISOString();
    let resetCategory: QuizCategory | null = null;

    if (mine && !chosen) {
      // A lock on a question that no longer exists.
      await db.from("quiz_sessions").delete().eq("user_id", userId).eq("mode", data.mode);
    }

    if (!chosen && !data.deal)
      return { question: null, userRating: rating, resetCategory: null, local: false, idle: true };

    if (!chosen) {
      // A question open in another category is never dealt here.
      const elsewhere = new Set(
        (sessions ?? []).filter((s) => s.mode !== data.mode).map((s) => s.question_id),
      );
      // The language narrows new deals only, never the lock looked up above:
      // switching language must not skip an open question.
      const available = pool.filter((q) => !elsewhere.has(q.id) && inLanguage(q.id, data.lang));
      if (available.length === 0)
        return {
          question: null,
          userRating: rating,
          resetCategory: null,
          local: false,
          idle: false,
        };
      // The question answered last is never dealt again straight away.
      const { data: lastAttempt } = await db
        .from("quiz_attempts")
        .select("question_id")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(1);
      const lastId = lastAttempt?.[0]?.question_id ?? null;
      type Cand = { q: (typeof pool)[number]; round: number };
      const fresh: Cand[] = [];
      const restart: Cand[] = [];
      for (const cat of cats) {
        const catQs = available.filter((q) => q.category === cat);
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
      const others = restart.filter((c) => c.q.id !== lastId);
      const candidates = withoutImmediateRepeat(
        fresh.length ? fresh : others.length ? others : restart,
        data.lang,
        (c) => c.q.id === lastId,
      );
      if (candidates.length === 0)
        return { question: null, userRating: rating, resetCategory: null, local: false, idle: false };
      const pick = candidates[pickIndex(candidates.length, seedFor(data.salt))];
      chosen = pick.q;
      round = pick.round;
      if (!fresh.length) resetCategory = chosen.category;
      servedAt = new Date().toISOString();
      const { error } = await db.from("quiz_sessions").upsert(
        {
          user_id: userId,
          mode: data.mode,
          question_id: chosen.id,
          category: chosen.category,
          round,
          served_at: servedAt,
          answer_choice: chosen.answer,
          choice_count: chosen.choices.length,
          initial_rating: chosen.initialRating,
        },
        { onConflict: "user_id,mode" },
      );
      if (error) {
        // Most likely another tab locked this question in another category
        // at the same moment (quiz_sessions_user_question_key).
        console.error(error);
        throw new Error("Could not deal a question. Please try again.");
      }
    }

    // Upgrade pre-migration locks without resetting their timer or category.
    if (mine && mine.answer_choice === null) {
      const { error } = await db.from("quiz_sessions").update({
        answer_choice: chosen.answer,
        choice_count: chosen.choices.length,
        initial_rating: chosen.initialRating,
      }).eq("user_id", userId).eq("question_id", chosen.id).is("answer_choice", null);
      if (error) throw new Error("Could not refresh your question.");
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
      idle: false,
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
  const user = localUser(localUsers, userId, data.hint, questions, START_RATING);
  const pool = withoutImmediateRepeat(
    poolFor(questions, data.mode).pool.filter((q) => inLanguage(q.id, data.lang)),
    data.lang,
    (q) => q.id === user.lastId,
  );
  const r = localDeal(user, questions, data.mode, pool, data.deal, seedFor(data.salt));
  if (r.kind !== "question")
    return {
      question: null,
      userRating: user.rating,
      resetCategory: null,
      local: true,
      idle: r.kind === "idle",
    };
  const chosen = r.question;
  return {
    userRating: user.rating,
    resetCategory: r.resetCategory,
    local: true,
    idle: false,
    question: {
      id: chosen.id,
      category: chosen.category,
      text: chosen.text,
      choices: chosen.choices,
      rating: localQuestionRatings.get(chosen.id) ?? chosen.initialRating,
      elapsed: Math.max(0, (Date.now() - r.servedAt) / 1000),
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
      const q = QUIZ_QUESTIONS.find((x) => x.id === data.questionId);
      if (!q) throw new Error("Question not found.");
      // Unlocks it and records it as answered, so it can't be dealt again this round.
      const { servedAt } = localAnswer(user, data.questionId);
      const seconds = (Date.now() - servedAt) / 1000;
      const qRating = localQuestionRatings.get(q.id) ?? q.initialRating;
      const correct = data.choice === q.answer;
      const changes = applyRating({
        userRating: user!.rating,
        questionRating: qRating,
        correct,
        category: q.category,
        seconds,
      });
      user!.rating = changes.userRating;
      localQuestionRatings.set(q.id, changes.questionRating);
      return { correct, answer: q.answer, seconds, ...changes };
    }

    // Only the selected choice crosses the database boundary. PostgreSQL
    // derives identity, correctness, elapsed time and rating changes itself.
    const { data: result, error } = await context.supabase.rpc("quiz_record_answer", {
      p_question: data.questionId,
      p_choice: data.choice,
    });
    if (error) {
      console.error(error);
      throw new Error("Could not save your answer. Reload your question and try again.");
    }
    return z.object({
      correct: z.boolean(),
      answer: z.number().int(),
      seconds: z.number(),
      userDelta: z.number().int(),
      questionDelta: z.number().int(),
      userRating: z.number().int(),
      questionRating: z.number().int(),
    }).parse(result);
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

// QUIZ_SIGNING_SECRET signs practice-test tokens (a long random string, set
// as a server secret). Without it in local dev, one dev server is one
// process, so a random per-process secret is enough there.
const DEV_SECRET = import.meta.env.DEV ? crypto.randomUUID() : undefined;

async function sign(payload: string) {
  const secret = process.env["QUIZ_SIGNING_SECRET"] || DEV_SECRET;
  if (!secret) {
    console.error("[quiz] QUIZ_SIGNING_SECRET is not set: practice tests can't be signed.");
    throw new Error("Server is missing its signing key.");
  }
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
    // Keep the player's open rated questions out, so a practice test can't
    // be used to look up its answer. Without a service role key in local dev
    // the lock is in the in-memory store; in production the player's own
    // client reads it (needs the "own sessions" read policy on quiz_sessions;
    // until then it sees no rows, and no new locks are dealt without the key).
    let open = new Set<string>();
    if (LOCAL_MODE) {
      open = localOpenIds(localUsers.get(context.userId));
    } else {
      const db = hasServiceRole() ? await admin() : context.supabase;
      const { data: sessions, error } = await db
        .from("quiz_sessions")
        .select("question_id")
        .eq("user_id", context.userId);
      if (error) console.warn("[quiz] Could not read open rated questions:", error.message);
      open = new Set((sessions ?? []).map((s) => s.question_id));
    }
    const matching = (await practicePool()).filter(
      (q) =>
        !open.has(q.id) &&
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
