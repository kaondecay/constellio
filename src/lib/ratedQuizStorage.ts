/**
 * The rated quiz's state in this browser. The server keeps the real lock
 * (quiz_sessions); this copy restores the same question, category and rating
 * on reload before the server answers, and carries the lock in local
 * development, where the server keeps it only in memory.
 *
 * Only question ids are stored here, never answers.
 */
import type { QuizMode } from "./quiz.functions";

export type StorageLike = Pick<Storage, "getItem" | "setItem">;

export type RatedState = {
  /** Served and not yet answered: shown again until it is answered. */
  activeProblemId: string | null;
  mode: QuizMode;
  /** Answered in the current round (ids are `<category>/<name>`). */
  seenIds: string[];
  streak: number;
  rating: number | null;
};

export const SALT_KEY = "constellio.rated.salt";
const stateKey = (userId: string) => `constellio.rated.v1.${userId}`;
const MODES: QuizMode[] = ["all", "general-knowledge", "short-problems"];
/** More than the whole question bank, so a round always fits. */
export const MAX_SEEN = 5000;

export const emptyState = (): RatedState => ({
  activeProblemId: null,
  mode: "all",
  seenIds: [],
  streak: 0,
  rating: null,
});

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

export function loadRatedState(storage: StorageLike, userId: string): RatedState {
  try {
    const raw = storage.getItem(stateKey(userId));
    if (!raw) return emptyState();
    const v = JSON.parse(raw) as Partial<RatedState>;
    return {
      activeProblemId: typeof v.activeProblemId === "string" ? v.activeProblemId : null,
      mode: MODES.includes(v.mode as QuizMode) ? (v.mode as QuizMode) : "all",
      seenIds: Array.isArray(v.seenIds)
        ? v.seenIds.filter((s): s is string => typeof s === "string")
        : [],
      streak: Number.isInteger(v.streak) && v.streak! > 0 ? v.streak! : 0,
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
    // Storage full or blocked: the server still holds the lock.
  }
}

/** A question was served: lock it. `resetCategory` starts a new round there. */
export function lockProblem(
  state: RatedState,
  id: string,
  resetCategory?: string | null,
): RatedState {
  const seenIds = resetCategory
    ? state.seenIds.filter((s) => !s.startsWith(`${resetCategory}/`))
    : state.seenIds;
  return { ...state, activeProblemId: id, seenIds };
}

/** The locked question was answered: unlock it and update streak and rating. */
export function recordAnswer(
  state: RatedState,
  id: string,
  correct: boolean,
  rating: number,
): RatedState {
  const seenIds = state.seenIds.includes(id)
    ? state.seenIds
    : [...state.seenIds, id].slice(-MAX_SEEN);
  return {
    ...state,
    activeProblemId: state.activeProblemId === id ? null : state.activeProblemId,
    seenIds,
    streak: correct ? state.streak + 1 : 0,
    rating,
  };
}
