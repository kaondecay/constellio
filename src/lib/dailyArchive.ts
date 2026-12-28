/**
 * The calendar of past daily games: which days a month shows, what each day
 * holds, and a saved row turned back into its game. Pure rules only; the
 * month is loaded in components/daily/PuzzleArchive.tsx. Nothing here writes.
 *
 * Spoilers stop at `archivedGame`: a game of today that is still open comes
 * out without its answer, so nothing drawn from it can give it away.
 */
import type { Tables } from "@/integrations/supabase/types";
import { CONSTELLIO } from "@/lib/constellio";
import { constellioPuzzleOn, type AttemptStatus, type DailyAttempt } from "@/lib/dailyAttempts";
import {
  MESSIER,
  messierAnswer,
  separation,
  type Difficulty,
  type MessierObject,
} from "@/lib/dailyGames";
import type { StreakGame } from "@/lib/dailyStreak";

export type ArchivePuzzle = DailyAttempt["puzzle_type"];

/** The puzzle's name in `daily_puzzle_wins`. */
export const WINS_GAME: Record<ArchivePuzzle, StreakGame> = {
  constellio: "constellio",
  messier: "motd",
};

/** The columns the calendar reads. */
export const ARCHIVE_COLUMNS =
  "difficulty, puzzle_date, status, score, hints_used, guesses, target_snapshot";
export type ArchiveRow = Pick<
  Tables<"daily_puzzle_attempts">,
  "difficulty" | "puzzle_date" | "status" | "score" | "hints_used" | "guesses" | "target_snapshot"
>;

type GameBase = {
  difficulty: Difficulty;
  /** The puzzle's UTC day, YYYY-MM-DD. */
  day: string;
  status: AttemptStatus;
  score: number | null;
  hint: boolean;
};
export type ArchivedConstellio = GameBase & {
  puzzle: "constellio";
  start: string;
  target: string;
  /** The start first, then every pick in order. */
  chain: string[];
  /** Null while the answer must stay hidden. */
  optimal: string[] | null;
};
export type ArchivedMessier = GameBase & {
  puzzle: "messier";
  guesses: { m: MessierObject; sep: number }[];
  /** Null while the answer must stay hidden. */
  answer: MessierObject | null;
};
export type ArchivedGame = ArchivedConstellio | ArchivedMessier;

/** A finished game shows its answer; an unfinished one only once its day is over. */
export function answerVisible(status: string, day: string, today: string) {
  return status !== "in_progress" || day < today;
}

const STATUSES: readonly string[] = ["in_progress", "won", "forfeited", "lost"];
const isCode = (c: unknown): c is string => typeof c === "string" && c in CONSTELLIO.names;
const object = (n: unknown) => MESSIER.find((m) => m.n === n);

/** The game a row was saved from, or null when the row can't be read. */
export function archivedGame(
  puzzle: ArchivePuzzle,
  row: ArchiveRow,
  today: string,
): ArchivedGame | null {
  const { difficulty, puzzle_date: day, status, guesses } = row;
  if (difficulty !== "easy" && difficulty !== "hard") return null;
  if (!STATUSES.includes(status) || !Array.isArray(guesses)) return null;
  const base: GameBase = {
    difficulty,
    day,
    status: status as AttemptStatus,
    score: row.score,
    hint: row.hints_used > 0,
  };
  const visible = answerVisible(status, day, today);
  // The answer as it was that day; worked out again only if it wasn't saved.
  const saved = (row.target_snapshot ?? {}) as Record<string, unknown>;

  if (puzzle === "constellio") {
    if (!guesses.every(isCode)) return null;
    const { start, target, optimal } =
      isCode(saved.start) &&
      isCode(saved.target) &&
      Array.isArray(saved.optimal) &&
      saved.optimal.every(isCode)
        ? { start: saved.start, target: saved.target, optimal: saved.optimal }
        : constellioPuzzleOn(difficulty, day);
    return {
      ...base,
      puzzle,
      start,
      target,
      chain: guesses.length ? guesses : [start],
      optimal: visible ? optimal : null,
    };
  }

  const answer = object(saved.m) ?? messierAnswer(difficulty, day);
  const known = guesses.map(object).filter((m) => m !== undefined);
  if (known.length !== guesses.length) return null;
  return {
    ...base,
    puzzle,
    guesses: known.map((m) => ({ m, sep: separation(m, answer) })),
    answer: visible ? answer : null,
  };
}

// ---- Months -----------------------------------------------------------------

/** The month (YYYY-MM) of a YYYY-MM-DD day. */
export const monthOf = (day: string) => day.slice(0, 7);

/** The month `by` months later (earlier when negative). */
export function shiftMonth(month: string, by: number) {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + by, 1)).toISOString().slice(0, 7);
}

/** Every day of a month, YYYY-MM-DD. */
export function daysOf(month: string) {
  const [y, m] = month.split("-").map(Number);
  const count = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
}

/** Empty cells before the 1st in a week that starts on Monday. */
export function leadingBlanks(month: string) {
  return (new Date(`${month}-01T00:00:00Z`).getUTCDay() + 6) % 7;
}

export type ArchiveDay = { day: string } & (
  | { kind: "future" }
  | { kind: "empty" }
  /** A win from before games were saved: nothing else is known about it. */
  | { kind: "solved" }
  | { kind: "game"; game: ArchivedGame }
);

/**
 * The days of a month in one difficulty. `rows` holds both difficulties: a win
 * is recorded per day, not per difficulty, so one that the other difficulty's
 * game accounts for says nothing about this one.
 */
export function archiveMonth({
  puzzle,
  difficulty,
  month,
  today,
  rows,
  wins,
}: {
  puzzle: ArchivePuzzle;
  difficulty: Difficulty;
  month: string;
  today: string;
  rows: readonly ArchiveRow[];
  /** Days (YYYY-MM-DD) with a row in `daily_puzzle_wins`. */
  wins: readonly string[];
}): ArchiveDay[] {
  return daysOf(month).map((day) => {
    if (day > today) return { day, kind: "future" };
    const ofDay = rows.filter((r) => r.puzzle_date === day);
    const row = ofDay.find((r) => r.difficulty === difficulty);
    const game = row && archivedGame(puzzle, row, today);
    if (game) return { day, kind: "game", game };
    const wonOther = ofDay.some((r) => r.difficulty !== difficulty && r.status === "won");
    return { day, kind: wins.includes(day) && !wonOther ? "solved" : "empty" };
  });
}
