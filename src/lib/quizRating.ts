/** Rating maths for the Quiz. Pure functions, shared by server and tests. */

export type QuizCategory = "general-knowledge" | "short-problems";
export const QUIZ_CATEGORIES: QuizCategory[] = ["general-knowledge", "short-problems"];

export const START_RATING = 1000;
/** No player's rating ever goes below this. */
export const MIN_USER_RATING = 100;
/** Questions keep the full scale, down to 0. */
export const MIN_RATING = 0;
export const MAX_RATING = 5000;

/** Seconds for full speed bonus, and seconds after which there is none. */
export const SPEED_WINDOWS: Record<QuizCategory, { fast: number; slow: number }> = {
  "general-knowledge": { fast: 10, slow: 60 },
  "short-problems": { fast: 60, slow: 600 },
};

/** Weight of difficulty vs speed in the reward for a correct answer. */
const DIFFICULTY_WEIGHT = 0.6;
const SPEED_WEIGHT = 0.4;

/** Chance the player answers correctly (Elo expectation). */
export function expectedScore(userRating: number, questionRating: number) {
  return 1 / (1 + Math.pow(10, (questionRating - userRating) / 400));
}

/** 1 = fast enough for full bonus, 0 = no speed bonus. */
export function speedFactor(category: QuizCategory, seconds: number) {
  const { fast, slow } = SPEED_WINDOWS[category];
  if (seconds <= fast) return 1;
  if (seconds >= slow) return 0;
  return (slow - seconds) / (slow - fast);
}

export function clampRating(r: number) {
  return Math.min(MAX_RATING, Math.max(MIN_RATING, r));
}

/** The same for a player, whose floor is MIN_USER_RATING. */
export function clampUserRating(r: number) {
  return Math.max(MIN_USER_RATING, clampRating(r));
}

export type RatedAnswer = {
  userRating: number;
  questionRating: number;
  correct: boolean;
  category: QuizCategory;
  seconds: number;
};

/** The points an answer is worth, before any limit (see applyRating). */
export function ratingChanges(input: RatedAnswer) {
  const e = expectedScore(input.userRating, input.questionRating);
  if (input.correct) {
    const s = speedFactor(input.category, input.seconds);
    const userDelta = Math.round(3 + 17 * (DIFFICULTY_WEIGHT * (1 - e) + SPEED_WEIGHT * s));
    const questionDelta = -Math.round(5 * (1 - e));
    return { userDelta, questionDelta: questionDelta === 0 ? 0 : questionDelta };
  }
  return {
    userDelta: -Math.round(3 + 17 * e),
    questionDelta: Math.round(5 * e),
  };
}

/**
 * The new ratings after an answer, with the player's change as it really is:
 * 105 minus 12 stops at 100, so the change is -5. quiz_record_answer in
 * PostgreSQL (migration 0010) must give the same numbers.
 */
export function applyRating(input: RatedAnswer) {
  const { userDelta, questionDelta } = ratingChanges(input);
  const userRating = clampUserRating(input.userRating + userDelta);
  return {
    userDelta: userRating - input.userRating,
    questionDelta,
    userRating,
    questionRating: clampRating(input.questionRating + questionDelta),
  };
}
