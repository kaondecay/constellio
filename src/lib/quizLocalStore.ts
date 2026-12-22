/**
 * The rated quiz's in-memory store for local development (no service role
 * key, so no database). Pure apart from the Map it is given, so the deal /
 * answer cycle can be tested. Production uses quiz_sessions and quiz_attempts.
 *
 * Each category (mode) has its own open question: switching category shows
 * that category's question, and no question is open in two categories.
 * Players pick General knowledge or Short problems; "all" is the former mixed
 * pool, still read so a question left open there is served in its own
 * category's view, never stranded.
 */
import { chooseNext, type PickSeed } from "./quizPick";
import type { QuizCategory } from "./quizRating";

export type LocalMode = QuizCategory | "all";
export const LOCAL_MODES: readonly LocalMode[] = ["all", "general-knowledge", "short-problems"];

type Session = { questionId: string; servedAt: number };

export type LocalUser = {
  rating: number;
  /** The open question of each category. */
  sessions: Map<LocalMode, Session>;
  /** Answered in the current round of each category. */
  seen: Set<string>;
  /** The question answered last: never dealt again straight away. */
  lastId: string | null;
};
export type LocalStore = Map<string, LocalUser>;

/** What the browser sends along (see ratedQuizStorage.ts). */
export type LocalHint = {
  locks: Partial<Record<LocalMode, string>>;
  seen: string[];
  rating: number | null;
};

type Q = { id: string; category: QuizCategory };

const fits = (q: Q, mode: LocalMode) => mode === "all" || q.category === mode;

/**
 * The player's record. A new record (first request since the dev server
 * started) is refilled from the browser, including its open questions. An
 * existing record never takes a lock from the browser: a stale tab would
 * otherwise bring back a question that was already answered.
 */
export function localUser(
  store: LocalStore,
  userId: string,
  hint: LocalHint,
  questions: readonly Q[],
  startRating: number,
  now = Date.now(),
): LocalUser {
  const existing = store.get(userId);
  if (existing) return existing;
  const seen = new Set(hint.seen);
  const sessions = new Map<LocalMode, Session>();
  const used = new Set<string>();
  for (const mode of LOCAL_MODES) {
    const id = hint.locks[mode];
    const q = id ? questions.find((x) => x.id === id) : undefined;
    if (!q || seen.has(q.id) || used.has(q.id) || !fits(q, mode)) continue;
    sessions.set(mode, { questionId: q.id, servedAt: now });
    used.add(q.id);
  }
  const user: LocalUser = { rating: hint.rating ?? startRating, sessions, seen, lastId: null };
  store.set(userId, user);
  return user;
}

export type LocalDeal<T> =
  | { kind: "question"; question: T; resetCategory: QuizCategory | null; servedAt: number }
  | { kind: "idle" }
  | { kind: "empty" };

/**
 * The open question of `mode`, or (with `deal`) a new one from `pool` (that
 * category's questions), locked there at once. A question open in another
 * category is never dealt here, so each category shows its own question.
 */
export function localDeal<T extends Q>(
  user: LocalUser,
  questions: readonly T[],
  mode: LocalMode,
  pool: readonly T[],
  deal: boolean,
  seed: PickSeed,
  now = Date.now(),
): LocalDeal<T> {
  const session = user.sessions.get(mode);
  const open = session ? questions.find((q) => q.id === session.questionId) : undefined;
  if (session && open && fits(open, mode))
    return { kind: "question", question: open, resetCategory: null, servedAt: session.servedAt };
  user.sessions.delete(mode); // a lock on a question that no longer exists
  if (mode !== "all") {
    // A question left open in the former mixed pool shows in its own category.
    const legacy = user.sessions.get("all");
    const q = legacy ? questions.find((x) => x.id === legacy.questionId) : undefined;
    if (legacy && q && q.category === mode)
      return { kind: "question", question: q, resetCategory: null, servedAt: legacy.servedAt };
    if (legacy && !q) user.sessions.delete("all");
  } else {
    // One pool now: a question still open in a former category comes first.
    for (const [m, s] of user.sessions) {
      const q = questions.find((x) => x.id === s.questionId);
      if (q && fits(q, m))
        return { kind: "question", question: q, resetCategory: null, servedAt: s.servedAt };
      user.sessions.delete(m);
    }
  }
  if (!deal) return { kind: "idle" };

  const elsewhere = new Set([...user.sessions.values()].map((s) => s.questionId));
  const available = pool.filter((q) => fits(q, mode) && !elsewhere.has(q.id));
  const next = chooseNext(available, user.seen, seed, user.lastId);
  if (!next) return { kind: "empty" };
  let resetCategory: QuizCategory | null = null;
  if (next.reset) {
    resetCategory = next.question.category;
    // Only what could be dealt: a language filter leaves the other language's history alone.
    for (const q of available) if (q.category === resetCategory) user.seen.delete(q.id);
  }
  user.sessions.set(mode, { questionId: next.question.id, servedAt: now });
  return { kind: "question", question: next.question, resetCategory, servedAt: now };
}

/** Every question open in any category (kept out of practice tests). */
export function localOpenIds(user: LocalUser | undefined) {
  return new Set(user ? [...user.sessions.values()].map((s) => s.questionId) : []);
}

/** Answering: only an open question counts; it is unlocked and marked as seen. */
export function localAnswer(user: LocalUser | undefined, questionId: string) {
  const entry = user && [...user.sessions].find(([, s]) => s.questionId === questionId);
  if (!user || !entry) throw new Error("This question is no longer active.");
  const [mode, session] = entry;
  user.sessions.delete(mode);
  user.seen.add(questionId);
  user.lastId = questionId;
  return { servedAt: session.servedAt };
}
