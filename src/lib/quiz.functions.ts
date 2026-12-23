import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { clampRating, ratingChanges, START_RATING, type QuizCategory } from "./quizRating";
import {
  matchesFilters,
  practiceEligible,
  readableIn,
  coerceLang,
  validateSettings,
  withoutImmediateRepeat,
  type QuizLang,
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

/** Every database call runs as the signed-in player (RLS applies). */
type Db = SupabaseClient<Database>;
type QuizQuestion = QuizQuestions[number];

/**
 * QUIZ_SIGNING_SECRET signs rated deals (quiz_deal_question checks them
 * against the same value in Supabase Vault, `quiz_signing_secret`) and
 * practice-test tokens. Never sent to the browser.
 */
const signingSecret = () => process.env["QUIZ_SIGNING_SECRET"] || undefined;

async function hmac(secret: string, message: string) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(message)));
}

const hex = (bytes: Uint8Array) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

async function userRating(db: Db, userId: string) {
  const { data } = await db.from("profiles").select("rating").eq("id", userId).maybeSingle();
  return data?.rating ?? START_RATING;
}

/**
 * Locks `q` as the player's open question in `mode` through
 * quiz_deal_question, which stores the private answer that
 * quiz_record_answer grades against. Players can't write quiz_sessions or
 * read question ratings, so every question served, also a reopened one, goes
 * through it: re-serving the open question keeps its timer and round.
 */
async function dealQuestion(db: Db, userId: string, mode: QuizMode, q: QuizQuestion, round: number) {
  const secret = signingSecret();
  if (!secret) {
    console.error("[quiz] QUIZ_SIGNING_SECRET is not set: rated questions can't be dealt.");
    throw new Error("The rated quiz is temporarily unavailable.");
  }
  const issuedAt = Date.now();
  const fields = {
    p_mode: mode,
    p_question: q.id,
    p_category: q.category,
    p_round: round,
    p_answer: q.answer,
    p_choice_count: q.choices.length,
    p_initial_rating: q.initialRating,
    p_issued_at: issuedAt,
  };
  // Field order and separator must match quiz_deal_question (0008).
  const message = [
    "quiz_deal_question:v1",
    userId,
    mode,
    q.id,
    q.category,
    round,
    q.answer,
    q.choices.length,
    q.initialRating,
    issuedAt,
  ].join("|");
  const { data, error } = await db.rpc("quiz_deal_question", {
    ...fields,
    p_signature: hex(await hmac(secret, message)),
  });
  if (error) {
    // Most likely another tab locked this question in another category at
    // the same moment (quiz_sessions_user_question_key).
    console.error(error);
    throw new Error("Could not deal a question. Please try again.");
  }
  return z
    .object({
      round: z.number().int(),
      elapsed: z.number(),
      questionRating: z.number().int(),
      userRating: z.number().int(),
    })
    .parse(data);
}

/**
 * Without QUIZ_SIGNING_SECRET in local dev the rated quiz can't use the
 * database. It runs on this in-memory store instead: one dev server is one
 * process, and the browser's saved state (`hint`) refills it after a
 * restart. Never used in production.
 */
const LOCAL_MODE = import.meta.env.DEV && !signingSecret();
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
  /**
   * Narrows which new question is dealt; an open question stays whatever it
   * is. The page sends "en" or "ro" (the player's choice, else the interface
   * language); "both", no longer offered, and a missing value mean "en".
   */
  lang?: QuizLang | "both";
  salt?: string;
  /** The open question of each category, as this browser remembers it. */
  hint?: { locks?: Partial<Record<QuizMode, string>>; seen?: string[]; rating?: number | null };
};

function validateNext(input: NextInput) {
  if (!["all", "general-knowledge", "short-problems"].includes(input?.mode))
    throw new Error("Bad mode");
  const lang = coerceLang(input.lang);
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
  /** Language of text and choices; `alt` is the other one, if translated. */
  lang: "en" | "ro";
  text: string;
  choices: string[];
  alt?: { text: string; choices: string[] };
  rating: number;
  elapsed: number;
};

/** Both wordings, never the answer or the solution. */
const wording = (q: QuizQuestion) => ({
  lang: q.lang,
  text: q.text,
  choices: q.choices,
  ...(q.alt && { alt: { text: q.alt.text, choices: q.alt.choices } }),
});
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
    const QUIZ_QUESTIONS = await loadQuizQuestions();
    if (LOCAL_MODE) return localNext(QUIZ_QUESTIONS, context.userId, data);

    const db = context.supabase;
    const userId = context.userId;
    const { cats, pool } = poolFor(QUIZ_QUESTIONS, data.mode);
    const rating = await userRating(db, userId);

    // Each category has its own open question (quiz_sessions, one row per
    // mode), locked until answered: reloading, leaving or switching category
    // can't skip it or reset its timer. Same rules as quizLocalStore.ts.
    // Players may read these columns of their own rows, never the answer.
    const { data: sessions, error: sessionsError } = await db
      .from("quiz_sessions")
      .select("mode, question_id, category, round")
      .eq("user_id", userId);
    if (sessionsError) {
      console.error(sessionsError);
      throw new Error("Could not load your quiz.");
    }
    // Players pick General knowledge or Short problems. A question still
    // open under the former mixed pool ("all") is served in its own
    // category, under its own mode, so it isn't stranded (quiz_record_answer
    // grades by question, not mode). A page from before the change may still
    // ask for "all": it gets any open question first, as it did then.
    const rows = sessions ?? [];
    const mine =
      rows.find((s) => s.mode === data.mode) ??
      (data.mode === "all"
        ? rows.find((s) => s.mode !== "all")
        : rows.find((s) => s.mode === "all" && s.category === data.mode));
    let chosen = mine
      ? pool.find((q) => q.id === mine.question_id && q.category === mine.category)
      : undefined;
    const dealMode = (chosen && mine ? mine.mode : data.mode) as QuizMode;
    let round = mine?.round ?? 1;
    let resetCategory: QuizCategory | null = null;

    // A lock on a question that no longer exists is replaced by the next deal
    // (quiz_deal_question upserts on user and mode).
    if (!chosen && !data.deal)
      return { question: null, userRating: rating, resetCategory: null, local: false, idle: true };

    if (!chosen) {
      // A question open in another category is never dealt here.
      const elsewhere = new Set(
        (sessions ?? []).filter((s) => s.mode !== data.mode).map((s) => s.question_id),
      );
      // The language narrows new deals only, never the lock looked up above:
      // switching language must not skip an open question.
      const available = pool.filter((q) => !elsewhere.has(q.id) && readableIn(q, data.lang));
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
        (c) => c.q.id === lastId,
      );
      if (candidates.length === 0)
        return { question: null, userRating: rating, resetCategory: null, local: false, idle: false };
      const pick = candidates[pickIndex(candidates.length, seedFor(data.salt))];
      chosen = pick.q;
      round = pick.round;
      if (!fresh.length) resetCategory = chosen.category;
    }

    const served = await dealQuestion(db, userId, dealMode, chosen, round);
    return {
      userRating: served.userRating,
      resetCategory,
      local: false,
      idle: false,
      question: {
        id: chosen.id,
        category: chosen.category,
        ...wording(chosen),
        rating: served.questionRating,
        elapsed: served.elapsed,
      },
    };
  });

type QuizQuestions = (typeof import("./quizContent.server"))["QUIZ_QUESTIONS"];

/** Live files in dev; in production the list parsed at build time (Worker CPU limit). */
async function loadQuizQuestions(): Promise<QuizQuestions> {
  if (import.meta.env.DEV) return (await import("./quizContent.server")).QUIZ_QUESTIONS;
  return (await import("virtual:quiz-questions")).default;
}

/** Worked solutions, loaded only to grade a practice test. */
async function loadQuizSolutions() {
  if (import.meta.env.DEV) {
    const m = await import("./quizContent.server");
    return m.splitSolutions(m.QUIZ_QUESTIONS).solutions;
  }
  return (await import("virtual:quiz-solutions")).default;
}

function localNext(
  questions: QuizQuestions,
  userId: string,
  data: ReturnType<typeof validateNext>,
): NextResult {
  const user = localUser(localUsers, userId, data.hint, questions, START_RATING);
  const pool = withoutImmediateRepeat(
    poolFor(questions, data.mode).pool.filter((q) => readableIn(q, data.lang)),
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
      ...wording(chosen),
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
    const QUIZ_QUESTIONS = await loadQuizQuestions();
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
    return answerResult.parse(result);
  });

const answerResult = z.object({
  correct: z.boolean(),
  answer: z.number().int(),
  seconds: z.number(),
  userDelta: z.number().int(),
  questionDelta: z.number().int(),
  userRating: z.number().int(),
  questionRating: z.number().int(),
});

/**
 * End Quiz on the rated quiz, and its one-hour session cap: the open question
 * counts as a wrong answer (same rating changes, unlocked, never dealt again
 * this round). `null` when it was no longer open (answered in another tab).
 */
export const forfeitQuestion = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { questionId: string }) => {
    if (typeof input?.questionId !== "string" || !input.questionId) throw new Error("Bad input");
    return input;
  })
  .handler(async ({ data, context }) => {
    const QUIZ_QUESTIONS = await loadQuizQuestions();
    const userId = context.userId;

    if (LOCAL_MODE) {
      const user = localUsers.get(userId);
      const q = QUIZ_QUESTIONS.find((x) => x.id === data.questionId);
      if (!q || !user || ![...user.sessions.values()].some((s) => s.questionId === q.id))
        return null;
      const { servedAt } = localAnswer(user, data.questionId);
      const seconds = (Date.now() - servedAt) / 1000;
      const qRating = localQuestionRatings.get(q.id) ?? q.initialRating;
      const changes = applyRating({
        userRating: user.rating,
        questionRating: qRating,
        correct: false,
        category: q.category,
        seconds,
      });
      user.rating = changes.userRating;
      localQuestionRatings.set(q.id, changes.questionRating);
      return { correct: false, answer: q.answer, seconds, ...changes };
    }

    // As with an answer, PostgreSQL derives everything from the protected session.
    const { data: result, error } = await context.supabase.rpc("quiz_forfeit_question", {
      p_question: data.questionId,
    });
    if (error) {
      console.error(error);
      throw new Error("Could not end the quiz. Please try again.");
    }
    return result === null ? null : answerResult.parse(result);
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
// Practice tests: unrated, a filtered set of OJAA/ONAA/USAAAO grile answered
// in one go. Answers and solutions are sent only by gradePracticeTest, and only
// for the questions a signed token says were served to this user.

async function practicePool() {
  const QUIZ_QUESTIONS = await loadQuizQuestions();
  return QUIZ_QUESTIONS.filter(practiceEligible);
}

const b64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

// Practice-test tokens are signed with QUIZ_SIGNING_SECRET too. Without it in
// local dev, one dev server is one process, so a random per-process secret is
// enough there. (A token is base64 with no "|", so it can never pass for a
// signed deal.)
const DEV_SECRET = import.meta.env.DEV ? crypto.randomUUID() : undefined;

async function sign(payload: string) {
  const secret = signingSecret() ?? DEV_SECRET;
  if (!secret) {
    console.error("[quiz] QUIZ_SIGNING_SECRET is not set: practice tests can't be signed.");
    throw new Error("Server is missing its signing key.");
  }
  return b64url(await hmac(secret, payload));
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
      langs: q.alt ? ["en", "ro"] : [q.lang],
    }));
  });

export const startPracticeTest = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: PracticeSettings) => validateSettings(input))
  .handler(async ({ data, context }) => {
    // Keep the player's open rated questions out, so a practice test can't
    // be used to look up its answer. In local mode the lock is in the
    // in-memory store; otherwise the player reads their own (0008 policy).
    let open = new Set<string>();
    if (LOCAL_MODE) {
      open = localOpenIds(localUsers.get(context.userId));
    } else {
      const { data: sessions, error } = await context.supabase
        .from("quiz_sessions")
        .select("question_id")
        .eq("user_id", context.userId);
      if (error) {
        console.error(error);
        throw new Error("Could not start a practice test. Please try again.");
      }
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
            langs: q.alt ? ["en", "ro"] : [q.lang],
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
      lang: data.lang ?? "en",
      questions: picked.map((q) => ({
        id: q.id,
        ...wording(q),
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

    const [pool, solutions] = await Promise.all([practicePool(), loadQuizSolutions()]);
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
        solution: (q && solutions[id]?.solution) ?? null,
        /** The solution in the other language, when translated. */
        solutionAlt: (q && solutions[id]?.solutionAlt) ?? null,
      };
    });
    return {
      seconds,
      timedOut: !!token.m && elapsed >= token.m * 60,
      score: results.filter((r) => r.correct).length,
      results,
    };
  });
