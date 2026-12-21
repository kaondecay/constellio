/**
 * The rated quiz's state in this browser. The server keeps the real locks;
 * this copy restores the same questions, category and rating on reload
 * before the server answers, and carries the locks in local development,
 * where the server keeps them only in memory.
 *
 * The rated quiz deals from one pool ("all"). Locks saved under the former
 * per-category modes (general-knowledge, short-problems) are still read, so a
 * question left open there is restored and answered, never stranded.
 *
 * Only question ids are stored here, never answers.
 */
import type { QuizMode } from "./quiz.functions";
import { inLanguage, PRACTICE_LANGS, type PracticeLang } from "./quizPractice";

export type StorageLike = Pick<Storage, "getItem" | "setItem">;

/** The open (served, not yet answered) question of each category. */
export type RatedLocks = Partial<Record<QuizMode, string>>;

export type RatedState = {
  /** Served and not yet answered: shown again until answered. */
  locks: RatedLocks;
  /** Always "all" since categories were merged; a saved category is ignored. */
  mode: QuizMode;
  /** The player's language choice; absent = follow the interface language. */
  lang?: PracticeLang;
  /** Answered in the current round (ids are `<category>/<name>`). */
  seenIds: string[];
  streak: number;
  rating: number | null;
};

export const SALT_KEY = "constellio.rated.salt";
const stateKey = (userId: string) => `constellio.rated.v1.${userId}`;
export const MODES: QuizMode[] = ["all", "general-knowledge", "short-problems"];
/** More than the whole question bank, so a round always fits. */
export const MAX_SEEN = 5000;

export const emptyState = (): RatedState => ({
  locks: {},
  mode: "all",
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
    return {
      locks: parseLocks(v),
      mode: "all",
      ...(PRACTICE_LANGS.includes(v.lang as PracticeLang) ? { lang: v.lang as PracticeLang } : {}),
      seenIds: Array.isArray(v.seenIds)
        ? v.seenIds.filter((s): s is string => typeof s === "string")
        : [],
      streak: Number.isInteger(v.streak) && (v.streak as number) > 0 ? (v.streak as number) : 0,
      rating: typeof v.rating === "number" && Number.isFinite(v.rating) ? v.rating : null,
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
 * The server holds no open question in `mode` (answered on another device, or
 * the question was removed): forget the browser's copy of that lock.
 */
export function clearLock(state: RatedState, mode: QuizMode): RatedState {
  if (!state.locks[mode]) return state;
  const locks = { ...state.locks };
  delete locks[mode];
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
  lang: PracticeLang = "both",
): RatedState {
  const seenIds = resetCategory
    ? state.seenIds.filter((s) => !s.startsWith(`${resetCategory}/`) || !inLanguage(s, lang))
    : state.seenIds;
  // One question is open in one category only.
  const locks: RatedLocks = {};
  for (const m of MODES) if (state.locks[m] && state.locks[m] !== id) locks[m] = state.locks[m];
  locks[mode] = id;
  return { ...state, locks, seenIds };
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
