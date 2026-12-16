/**
 * Practice tests: options and pool filtering, shared by the setup screen
 * (live count) and the server (picking the questions). No answers in here.
 */
import { TOPICS } from "./problems";

export type Topic = (typeof TOPICS)[number];

export const PRACTICE_CONTESTS = ["all", "ONAA", "OJAA", "USAAAO"] as const;
export const PRACTICE_COUNTS = [5, 10, 15, 20] as const;
/** Upper bound for a custom count; the server then deals at most what matches. */
export const MAX_PRACTICE_COUNT = 1000;
/** Preset countdowns in minutes; 0 = no timer. Any whole minute count up to the max also works. */
export const PRACTICE_TIMERS = [0, 5, 10, 15] as const;
export const MAX_PRACTICE_MINUTES = 180;

export function isValidMinutes(m: unknown): m is number {
  return Number.isInteger(m) && (m as number) >= 0 && (m as number) <= MAX_PRACTICE_MINUTES;
}

/** A whole number of questions, 1–MAX_PRACTICE_COUNT. */
export function isValidCount(n: unknown): n is number {
  return Number.isInteger(n) && (n as number) >= 1 && (n as number) <= MAX_PRACTICE_COUNT;
}

/**
 * A typed custom count made safe to start with: rounded, then held between 1
 * and `max` (the questions available). Empty or non-numeric text keeps `fallback`.
 */
export function clampCount(text: string, max: number, fallback: number) {
  const n = text.trim() === "" ? NaN : Math.round(Number(text));
  const v = Number.isFinite(n) ? n : fallback;
  return Math.max(1, Math.min(Math.max(1, max), v));
}

export type PracticeFilters = {
  contest: (typeof PRACTICE_CONTESTS)[number];
  topic: Topic | "all";
  difficulty: number | "mixed"; // 1–5
};

export type PracticeSettings = PracticeFilters & {
  /** A preset or a custom count, 1–MAX_PRACTICE_COUNT. */
  count: number;
  /** 0 = untimed; otherwise 1–MAX_PRACTICE_MINUTES. */
  minutes: number;
};

/** What the setup screen needs to count matches: no ids, no answers. */
export type PoolEntry = { contest: string; topics: string[]; difficulty: number };

export function matchesFilters(q: PoolEntry, f: PracticeFilters) {
  return (
    (f.contest === "all" || q.contest === f.contest) &&
    (f.topic === "all" || q.topics.includes(f.topic)) &&
    (f.difficulty === "mixed" || q.difficulty === f.difficulty)
  );
}

/** Throws on anything a hand-edited request could send that the UI can't. */
export function validateSettings(input: PracticeSettings): PracticeSettings {
  const { contest, topic, difficulty, count, minutes } = input ?? ({} as PracticeSettings);
  if (!PRACTICE_CONTESTS.includes(contest)) throw new Error("Bad contest");
  if (topic !== "all" && !(TOPICS as readonly string[]).includes(topic))
    throw new Error("Bad topic");
  if (
    difficulty !== "mixed" &&
    !(Number.isInteger(difficulty) && difficulty >= 1 && difficulty <= 5)
  )
    throw new Error("Bad difficulty");
  if (!isValidCount(count)) throw new Error("Bad count");
  if (!isValidMinutes(minutes)) throw new Error("Bad timer");
  return { contest, topic, difficulty, count, minutes };
}
