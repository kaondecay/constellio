/**
 * The rated quiz's state in this browser. The server keeps the real locks;
 * this copy restores the same questions, category and rating on reload
 * before the server answers, and carries the locks in local development,
 * where the server keeps them only in memory.
 *
 * The player picks one of two categories (General knowledge, Short
 * problems), and each has its own open question. Locks saved under the former
 * mixed pool ("all") are still read, so a question left open there is
 * restored in its own category and answered, never stranded. A saved "all"
 * category becomes that question's category, or General knowledge.
 *
 * The language is English or Romanian only. A saved "both" (no longer
 * offered) is dropped, so the quiz follows the interface language again.
 *
 * Only question ids are stored here, never answers.
 */
import type { QuizMode } from "./quiz.functions";
import { quizLang, type QuizLang } from "./quizPractice";
import type { QuizCategory } from "./quizRating";

export type StorageLike = Pick<Storage, "getItem" | "setItem">;

/** The open (served, not yet answered) question of each category. */
export type RatedLocks = Partial<Record<QuizMode, string>>;

export type RatedState = {
  /** Served and not yet answered: shown again until answered. */
  locks: RatedLocks;
  /** The category the player picked. */
  mode: RatedMode;
  /** The player's language choice; absent = follow the interface language. */
  lang?: QuizLang;
  /** Answered in the current round (ids are `<category>/<name>`). */
  seenIds: string[];
  streak: number;
  rating: number | null;
  /**
   * When the current rated-quiz session started (ms since epoch): it ends
   * after an hour (MAX_QUIZ_DURATION_MS) or at End Quiz. Absent = none.
   */
  sessionStartedAt?: number;
};

export const SALT_KEY = "constellio.rated.salt";
const stateKey = (userId: string) => `constellio.rated.v1.${userId}`;
export const MODES: QuizMode[] = ["all", "general-knowledge", "short-problems"];

/** The categories a player can pick, in picker order. */
export type RatedMode = QuizCategory;
export const RATED_MODES: readonly RatedMode[] = ["general-knowledge", "short-problems"];
const isRatedMode = (m: unknown): m is RatedMode => RATED_MODES.includes(m as RatedMode);


/** More than the whole question bank, so a round always fits. */
export const MAX_SEEN = 5000;

export const emptyState = (): RatedState => ({
  locks: {},
  mode: "general-knowledge",
  seenIds: [],
  streak: 0,
  rating: null,
});

/** Whether question `id` (`<category>/<name>`) can be dealt in `mode`. */
export function fitsMode(id: string, mode: QuizMode) {
  return mode === "all" || id.startsWith(`${mode}/`);
}

/** This browser's random salt, made once with crypto.randomUUID. */
export function getOrCreateSalt(
  storage: StorageLike,
  makeId: () => string = () => crypto.randomUUID(),
) {
  try {
    const existing = storage.getItem(SALT_KEY);
    if (existing) return existing;
    const salt = makeId();
    storage.setItem(SALT_KEY, salt);
    return salt;
  } catch {
    return makeId(); // storage blocked: a salt for this page view only
  }
}

function parseLocks(v: Record<string, unknown>): RatedLocks {
  const locks: RatedLocks = {};
  const used = new Set<string>();
  const raw = v.locks && typeof v.locks === "object" ? (v.locks as Record<string, unknown>) : {};
  for (const m of MODES) {
    const id = raw[m];
    if (typeof id === "string" && fitsMode(id, m) && !used.has(id)) {
      locks[m] = id;
      used.add(id);
    }
  }
  // Saved before categories had their own locks: the one lock goes to its category.
  const legacy = v.activeProblemId;
  if (typeof legacy === "string" && !used.has(legacy)) {
    const m = MODES.find((x) => x !== "all" && fitsMode(legacy, x));
    if (m && !locks[m]) locks[m] = legacy;
  }
  return locks;
}

export function loadRatedState(storage: StorageLike, userId: string): RatedState {
  try {
    const raw = storage.getItem(stateKey(userId));
    if (!raw) return emptyState();
    const v = JSON.parse(raw) as Record<string, unknown>;
    const locks = parseLocks(v);
    // "all" (the former mixed pool) or nothing saved: the category of a
    // question still open there, else General knowledge.
    const mode = isRatedMode(v.mode)
      ? v.mode
      : (RATED_MODES.find((m) => locks.all && fitsMode(locks.all, m)) ?? "general-knowledge");
    return {
      locks,
      mode,
      // quizLang with no fallback: a saved "both" or junk counts as no choice.
      ...(quizLang(v.lang, null) === v.lang ? { lang: v.lang as QuizLang } : {}),
      seenIds: Array.isArray(v.seenIds)
        ? v.seenIds.filter((s): s is string => typeof s === "string")
        : [],
      streak: Number.isInteger(v.streak) && (v.streak as number) > 0 ? (v.streak as number) : 0,
      rating: typeof v.rating === "number" && Number.isFinite(v.rating) ? v.rating : null,
      ...(typeof v.sessionStartedAt === "number" &&
      Number.isFinite(v.sessionStartedAt) &&
      v.sessionStartedAt > 0
        ? { sessionStartedAt: v.sessionStartedAt }
        : {}),
    };
  } catch {
    return emptyState();
  }
}

export function saveRatedState(storage: StorageLike, userId: string, state: RatedState) {
  try {
    storage.setItem(stateKey(userId), JSON.stringify(state));
  } catch {
    // Storage full or blocked: the server still holds the locks.
  }
}

/**
 * The player picked a category. Only the preference changes: every
 * category's open question stays locked until it is answered.
 */
export function selectMode(state: RatedState, mode: RatedMode): RatedState {
  return { ...state, mode };
}

/**
 * The server holds no open question in `mode` (answered on another device, or
 * the question was removed): forget the browser's copy of that lock, and of
 * a former mixed-pool lock in that category, which would have been served.
 */
export function clearLock(state: RatedState, mode: QuizMode): RatedState {
  const legacy = mode !== "all" && state.locks.all && fitsMode(state.locks.all, mode);
  if (!state.locks[mode] && !legacy) return state;
  const locks = { ...state.locks };
  delete locks[mode];
  if (legacy) delete locks.all;
  return { ...state, locks };
}

/**
 * A question was served in `mode`: lock it there. `resetCategory` starts a
 * new round in that category.
 */
export function lockProblem(
  state: RatedState,
  mode: QuizMode,
  id: string,
  resetCategory?: string | null,
): RatedState {
  // Every question can be shown in either language, so a new round clears
  // the whole category, as the server does.
  const seenIds = resetCategory
    ? state.seenIds.filter((s) => !s.startsWith(`${resetCategory}/`))
    : state.seenIds;
  // One question is open in one category only.
  const locks: RatedLocks = {};
  for (const m of MODES) if (state.locks[m] && state.locks[m] !== id) locks[m] = state.locks[m];
  locks[mode] = id;
  return { ...state, locks, seenIds };
}

/**
 * A question is on screen: the session runs from `startedAt` unless one is
 * already running.
 */
export function startSession(state: RatedState, startedAt: number): RatedState {
  return state.sessionStartedAt === undefined ? { ...state, sessionStartedAt: startedAt } : state;
}

/** End Quiz or the one-hour cap: no session runs until the next Start. */
export function endSession(state: RatedState): RatedState {
  if (state.sessionStartedAt === undefined) return state;
  const next = { ...state };
  delete next.sessionStartedAt;
  return next;
}

/** A question was answered: unlock it and update streak and rating. */
export function recordAnswer(
  state: RatedState,
  id: string,
  correct: boolean,
  rating: number,
): RatedState {
  const seenIds = state.seenIds.includes(id)
    ? state.seenIds
    : [...state.seenIds, id].slice(-MAX_SEEN);
  const locks: RatedLocks = {};
  for (const m of MODES) if (state.locks[m] && state.locks[m] !== id) locks[m] = state.locks[m];
  return {
    ...state,
    locks,
    seenIds,
    streak: correct ? state.streak + 1 : 0,
    rating,
  };
}
