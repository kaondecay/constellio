/**
 * Keeps the signed-in user's daily games in `daily_puzzle_attempts`, on top of
 * the browser save that every player has. Nothing here can hold up a game: the
 * browser save comes first, and a failed write is dropped, because the next
 * guess, visit or reconnection sends the whole game again. The database decides
 * which of two versions of a game to keep (see the trigger in
 * drizzle/migrations/0012_daily_puzzle_attempts.sql).
 */
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  constellioAttempt,
  messierAttempt,
  savedAttempts,
  type DailyAttempt,
} from "@/lib/dailyAttempts";
import {
  saveConstellioGame,
  saveMessierGame,
  type ConstellioSave,
  type Difficulty,
  type MessierSave,
} from "@/lib/dailyGames";
import { notLive } from "@/lib/dailyStreakStore";

/** Which account each browser save was last recorded for: `{ slot: "day user" }`. */
const OWNER_KEY = "daily:attempt-owner";

let userId: string | null = null;
let started = false;
/** False once the database says the table doesn't exist; a reload tries again. */
let live = true;
/** The last version of each game the database has accepted, to skip repeats. */
const sent = new Map<string, string>();

const slot = (a: DailyAttempt) => `${a.puzzle_type}:${a.difficulty}`;

function owners(): Record<string, string> {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(OWNER_KEY) ?? "{}");
    return value && typeof value === "object" ? (value as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function claim(a: DailyAttempt, user: string) {
  try {
    const next = { ...owners(), [slot(a)]: `${a.puzzle_date} ${user}` };
    window.localStorage.setItem(OWNER_KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked: there is no browser save to mix up either.
  }
}

/** On a shared browser, another account's game is not this user's history. */
function belongsToOther(a: DailyAttempt, user: string) {
  const [day, owner] = (owners()[slot(a)] ?? "").split(" ");
  return day === a.puzzle_date && owner !== user;
}

async function record(attempt: DailyAttempt | null) {
  const user = userId;
  if (!attempt || !user) return;
  claim(attempt, user);
  if (!live) return;
  const key = `${user} ${slot(attempt)} ${attempt.puzzle_date}`;
  const body = JSON.stringify(attempt);
  if (sent.get(key) === body) return;
  try {
    const { error } = await supabase
      .from("daily_puzzle_attempts")
      .upsert(
        { ...attempt, user_id: user },
        { onConflict: "user_id,puzzle_type,difficulty,puzzle_date" },
      );
    if (!error) sent.set(key, body);
    else if (notLive(error.code)) live = false;
    else console.warn("[daily history] could not save", error.message);
  } catch (error) {
    console.warn("[daily history] could not save", error);
  }
}

/** Sends the games already in this browser, such as one played before signing in. */
function syncSaved() {
  const user = userId;
  if (!user) return;
  for (const a of savedAttempts()) if (!belongsToOther(a, user)) void record(a);
}

function start() {
  if (started) return;
  started = true;
  // Fires once with the stored session (or null), then on every change.
  supabase.auth.onAuthStateChange((_event, session) => {
    const next = session?.user.id ?? null;
    if (next === userId) return;
    userId = next;
    syncSaved();
  });
  window.addEventListener("online", syncSaved);
}

/** Used by both games: follows the sign-in and sends what the browser has. */
export function useDailyAttemptSync() {
  useEffect(() => {
    start();
    syncSaved();
  }, []);
}

/** Saves the game in this browser and, when signed in, in the user's history. */
export function keepConstellioGame(difficulty: Difficulty, game: ConstellioSave) {
  saveConstellioGame(difficulty, game);
  void record(constellioAttempt(difficulty, game));
}

/** Saves the game in this browser and, when signed in, in the user's history. */
export function keepMessierGame(difficulty: Difficulty, game: MessierSave) {
  saveMessierGame(difficulty, game);
  void record(messierAttempt(difficulty, game));
}
