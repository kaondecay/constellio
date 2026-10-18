/** Rating maths for the Quiz. Pure functions, shared by server and tests. */

export type QuizCategory = "general-knowledge" | "short-problems";
export const QUIZ_CATEGORIES: QuizCategory[] = ["general-knowledge", "short-problems"];

export const START_RATING = 1000;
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

export function ratingChanges(input: {
  userRating: number;
  questionRating: number;
  correct: boolean;
  category: QuizCategory;
  seconds: number;
}) {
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
