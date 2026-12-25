/**
 * Daily puzzle streaks: how many UTC days in a row a player has solved a game.
 * Pure rules only; loading and saving live in dailyStreakStore.ts.
 */
import { utcDayKey } from "@/lib/dailyGames";

export type StreakGame = "constellio" | "motd";

/** One finished or unfinished game. Only `won` entries count. */
export type StreakEntry = {
  game: StreakGame;
  /** A UTC day (YYYY-MM-DD) or an ISO timestamp. */
  at: string;
  won: boolean;
};

export type Streak = {
  count: number;
  /** Solved today: the streak is already renewed. */
  today: boolean;
};

/** The UTC day before a YYYY-MM-DD day. */
export function previousUtcDay(day: string) {
  const [y, m, d] = day.split("-").map(Number);
  return utcDayKey(new Date(Date.UTC(y, m - 1, d - 1)));
}

/**
 * The streak of one game as of `todayUtc` (YYYY-MM-DD). It ends today, or
 * yesterday while today's puzzle is still unsolved; anything older is 0.
 * Easy and Hard on the same UTC day are one day.
 */
export function dailyStreak(
  entries: readonly StreakEntry[],
  game: StreakGame,
  todayUtc: string,
): Streak {
  const days = new Set(
    entries.filter((e) => e.won && e.game === game).map((e) => utcDayKey(new Date(e.at))),
  );
  const today = days.has(todayUtc);
  let count = 0;
  for (let d = today ? todayUtc : previousUtcDay(todayUtc); days.has(d); d = previousUtcDay(d)) {
    count += 1;
  }
  return { count, today };
}
