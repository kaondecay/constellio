/**
 * Daily puzzle wins of the signed-in user, kept in the `daily_puzzle_wins`
 * table (RLS: each user reads only their own rows and adds today's win through
 * `daily_puzzle_record_win`; see drizzle/migrations/0011_daily_puzzle_wins.sql).
 *
 * One store per browser tab, shared by the hub and both games, so a win shows
 * everywhere at once. A win is added at once and taken back if the database
 * refuses it. Signed out, or while the table can't be read, there is no streak.
 */
import { useEffect, useSyncExternalStore } from "react";
import { supabase } from "@/integrations/supabase/client";
import { utcDayKey } from "@/lib/dailyGames";
import { dailyStreak, type Streak, type StreakEntry, type StreakGame } from "@/lib/dailyStreak";

type State = {
  userId: string | null;
  /** Null until the user's wins are known. */
  wins: readonly StreakEntry[] | null;
};

const EMPTY: State = { userId: null, wins: null };

let state: State = EMPTY;
const listeners = new Set<() => void>();
let started = false;

function setState(next: State) {
  state = next;
  for (const l of listeners) l();
}

/** The migration isn't applied yet: PostgREST knows no such table / function. */
export const notLive = (code: string) => ["PGRST205", "PGRST202", "42P01", "42883"].includes(code);

function report(what: string, error: { code: string; message: string }) {
  if (!notLive(error.code)) console.error(`[streaks] could not ${what}`, error.message);
}

async function loadFor(userId: string) {
  // Newest first: PostgREST caps a response at 1000 rows, over a year of both games.
  const { data, error } = await supabase
    .from("daily_puzzle_wins")
    .select("game, day")
    .eq("user_id", userId)
    .order("day", { ascending: false });
  if (state.userId !== userId) return; // signed out or switched meanwhile
  if (error) return report("load", error);
  const wins = data.map((r) => ({ game: r.game as StreakGame, at: r.day, won: true }));
  setState({ userId, wins });
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  // Fires once with the stored session (or null), then on every change.
  supabase.auth.onAuthStateChange((_event, session) => {
    const userId = session?.user.id ?? null;
    if (userId === state.userId) return;
    setState({ userId, wins: null });
    if (userId) void loadFor(userId);
  });
}

function subscribe(listener: () => void) {
  start();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const useWins = () =>
  useSyncExternalStore(
    subscribe,
    () => state,
    () => EMPTY,
  );

async function recordWin(game: StreakGame, day: string) {
  const { userId, wins } = state;
  // A puzzle left open past midnight UTC is no longer today's.
  if (!userId || !wins || day !== utcDayKey()) return;
  if (wins.some((w) => w.game === game && w.at === day)) return;
  const entry: StreakEntry = { game, at: day, won: true };
  setState({ userId, wins: [entry, ...wins] });

  const { data, error } = await supabase.rpc("daily_puzzle_record_win", {
    p_game: game,
    p_day: day,
  });
  if (error) report("save", error);
  if ((error || !data) && state.userId === userId && state.wins) {
    setState({ userId, wins: state.wins.filter((w) => w !== entry) });
  }
}

/**
 * Records the day's win once `won` is true and the user's wins are loaded.
 * It also runs for a saved game reopened the same day, so a win made offline
 * or just before signing in still counts.
 */
export function useRecordDailyWin(game: StreakGame, day: string, won: boolean) {
  const { wins } = useWins();
  const ready = wins !== null;
  useEffect(() => {
    if (won && ready) void recordWin(game, day);
  }, [won, ready, game, day]);
}

/** The game's streak as of `todayUtc`; null when signed out or unknown. */
export function useDailyStreak(game: StreakGame, todayUtc: string): Streak | null {
  const { wins } = useWins();
  return wins && todayUtc ? dailyStreak(wins, game, todayUtc) : null;
}
