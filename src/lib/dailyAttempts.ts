/**
 * A saved daily game as a row of `daily_puzzle_attempts` (see
 * drizzle/migrations/0012_daily_puzzle_attempts.sql). Pure mapping only; the
 * writes live in dailyAttemptStore.ts.
 *
 * `guesses` is the save's own `chain` / `guesses` array, so a row read back
 * gives the same game state, score and finish screen as the original.
 */
import { dailySeed } from "@/lib/constellio";
import {
  DIFFICULTIES,
  constellioPuzzle,
  constellioScore,
  loadConstellioGame,
  loadMessierGame,
  messierAnswer,
  messierCounted,
  messierOutOfGuesses,
  pathThrough,
  savedGameDay,
  type ConstellioSave,
  type Difficulty,
  type MessierSave,
} from "@/lib/dailyGames";

export type AttemptStatus = "in_progress" | "won" | "forfeited" | "lost";

type AttemptBase = {
  difficulty: Difficulty;
  /** The puzzle's UTC day, YYYY-MM-DD. */
  puzzle_date: string;
  status: AttemptStatus;
  score: number | null;
  hints_used: number;
};

export type DailyAttempt = AttemptBase &
  (
    | {
        puzzle_type: "constellio";
        guesses: string[];
        target_snapshot: { start: string; target: string; optimal: string[] };
      }
    | { puzzle_type: "messier"; guesses: number[]; target_snapshot: { m: number } }
  );

/** The Constellio puzzle of any UTC day (YYYY-MM-DD), past ones included. */
export function constellioPuzzleOn(difficulty: Difficulty, day: string) {
  return constellioPuzzle(difficulty, dailySeed(new Date(`${day}T00:00:00Z`)).seed);
}

/** Null when nothing was tried yet: no pick, no hint, no forfeit. */
export function constellioAttempt(
  difficulty: Difficulty,
  save: ConstellioSave,
): DailyAttempt | null {
  const { day, chain, forfeited, hint = false } = save;
  if (chain.length <= 1 && !hint && !forfeited) return null;
  const { start, target, optimal } = constellioPuzzleOn(difficulty, day);
  // Same precedence as the game: a forfeit stands even if the chain connects.
  const status = forfeited
    ? "forfeited"
    : pathThrough(new Set(chain), start, target)
      ? "won"
      : "in_progress";
  return {
    puzzle_type: "constellio",
    difficulty,
    puzzle_date: day,
    status,
    score: status === "won" ? constellioScore(chain, { start, target, optimal }, hint) : null,
    hints_used: hint ? 1 : 0,
    guesses: chain,
    target_snapshot: { start, target, optimal },
  };
}

/** Null when nothing was tried yet: no guess, no hint, no forfeit. */
export function messierAttempt(difficulty: Difficulty, save: MessierSave): DailyAttempt | null {
  const { day, guesses, forfeited, hint = false } = save;
  if (!guesses.length && !hint && !forfeited) return null;
  const answer = messierAnswer(difficulty, day);
  const status =
    guesses[guesses.length - 1] === answer.n
      ? "won"
      : messierOutOfGuesses(difficulty, guesses.length, hint)
        ? "lost"
        : forfeited
          ? "forfeited"
          : "in_progress";
  return {
    puzzle_type: "messier",
    difficulty,
    puzzle_date: day,
    status,
    score: messierCounted(guesses.length, hint),
    hints_used: hint ? 1 : 0,
    guesses,
    target_snapshot: { m: answer.n },
  };
}

/**
 * The games in this browser's storage. A slot keeps its last game until the
 * next one is saved over it, so this can include an earlier day.
 */
export function savedAttempts(): DailyAttempt[] {
  return DIFFICULTIES.flatMap((difficulty) => {
    const cDay = savedGameDay("constellio", difficulty);
    const mDay = savedGameDay("messier", difficulty);
    const c =
      cDay && loadConstellioGame(difficulty, cDay, constellioPuzzleOn(difficulty, cDay).start);
    const m = mDay && loadMessierGame(difficulty, mDay);
    return [c && constellioAttempt(difficulty, c), m && messierAttempt(difficulty, m)].filter(
      (a): a is DailyAttempt => Boolean(a),
    );
  });
}
