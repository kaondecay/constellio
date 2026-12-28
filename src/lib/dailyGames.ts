/**
 * Puzzle derivation and saved-game storage for the two daily puzzles,
 * shared by the game screens and the hub (which reads the saved games to
 * show today's progress). The rules here are the games' rules: the routes
 * only draw them.
 *
 * Storage keys: `constellio:game:<difficulty>` and `messier:game:<difficulty>`,
 * one entry per difficulty, overwritten each UTC day.
 */
import messierData from "@/data/messier.json";
import { CONSTELLIO, constellationsAboveDec, pickPuzzle, stringSeed } from "@/lib/constellio";

export type Difficulty = "easy" | "hard";
export const DIFFICULTIES: Difficulty[] = ["easy", "hard"];

/** Today's UTC date as YYYY-MM-DD. */
export function utcDayKey(d: Date = new Date()) {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

function readJson(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or blocked: the game still plays, it just isn't kept.
  }
}

// ---- Constellio -------------------------------------------------------------

export type ConstellioPuzzle = { start: string; target: string; optimal: string[] };

/** The set of constellations Easy mode allows (visible from 45° N). */
export function constellioVisibleSet(difficulty: Difficulty) {
  return difficulty === "easy" ? constellationsAboveDec(-45) : null;
}

/** The day's puzzle for one difficulty, from the UTC day seed. */
export function constellioPuzzle(
  difficulty: Difficulty,
  daySeed: number,
  visibleSet: Set<string> | null = constellioVisibleSet(difficulty),
): ConstellioPuzzle {
  const seed = (daySeed ^ (difficulty === "easy" ? 0x45e45e45 : 0xa11a11a1)) >>> 0;
  return pickPuzzle(
    seed,
    visibleSet ?? undefined,
    difficulty === "easy" ? 3 : undefined,
    difficulty === "hard" ? 4 : undefined,
  );
}

/** Constellations in a chain that are neither the start nor the target. */
export function hopCount(chain: string[], start: string, target: string) {
  return chain.filter((code) => code !== start && code !== target).length;
}

/**
 * BFS restricted to a set of allowed nodes: the shortest path through those
 * nodes, or null if they don't connect start to target.
 */
export function pathThrough(allowed: Set<string>, start: string, target: string): string[] | null {
  if (!allowed.has(start) || !allowed.has(target)) return null;
  if (start === target) return [start];
  const prev = new Map<string, string | null>();
  prev.set(start, null);
  const q: string[] = [start];
  while (q.length) {
    const cur = q.shift()!;
    for (const n of CONSTELLIO.adjacency[cur] ?? []) {
      if (!allowed.has(n) || prev.has(n)) continue;
      prev.set(n, cur);
      if (n === target) {
        const out = [n];
        let p: string | null | undefined = cur;
        while (p) {
          out.unshift(p);
          p = prev.get(p);
        }
        return out;
      }
      q.push(n);
    }
  }
  return null;
}

/**
 * `hint` marks that today's constellation-lines hint was taken. It lives in
 * the same saved object as the chain (no extra storage key) and is charged
 * once, whether the lines are later hidden or shown again.
 */
export type ConstellioSave = { day: string; chain: string[]; forfeited: boolean; hint?: boolean };

/** Points the constellation-lines hint costs in Constellio. */
export const CONSTELLIO_HINT_PENALTY = 3;

/**
 * The day's Constellio score out of 10: 2 points per hop over the optimal,
 * half a point per pick off both the player's path and an optimal path, and
 * the hint penalty once if it was taken. Never below 0.
 */
export function constellioScore(chain: string[], puzzle: ConstellioPuzzle, hint = false) {
  const { start, target } = puzzle;
  const optimalLen = hopCount(puzzle.optimal, start, target);
  const solved = pathThrough(new Set(chain), start, target);
  let s = 10;
  if (solved) {
    s -= 2 * Math.max(0, hopCount(solved, start, target) - optimalLen);
    const inPath = new Set(solved);
    const optimalSet = new Set(puzzle.optimal);
    const chargeable = chain.filter(
      (c) => !inPath.has(c) && !optimalSet.has(c) && c !== start && c !== target,
    );
    s -= 0.5 * chargeable.length;
  } else {
    s -= 2 * Math.max(0, hopCount(chain, start, target) - optimalLen);
  }
  if (hint) s -= CONSTELLIO_HINT_PENALTY;
  return Math.max(0, s);
}
const constellioKey = (difficulty: Difficulty) => `constellio:game:${difficulty}`;

export function loadConstellioGame(
  difficulty: Difficulty,
  day: string,
  start: string,
): ConstellioSave | null {
  const g = readJson(constellioKey(difficulty)) as Partial<ConstellioSave> | null;
  if (!g || g.day !== day || !Array.isArray(g.chain) || g.chain[0] !== start) return null;
  if (!g.chain.every((c) => typeof c === "string" && c in CONSTELLIO.names)) return null;
  return { day, chain: g.chain, forfeited: g.forfeited === true, hint: g.hint === true };
}

export function saveConstellioGame(difficulty: Difficulty, game: ConstellioSave) {
  writeJson(constellioKey(difficulty), game);
}

// ---- Messier of the Day -----------------------------------------------------

/**
 * One catalogue entry. `ra` and `dec` are decimal degrees; `raText` and
 * `decText` are the catalogue position as printed ("05h 34m", "+22° 00′").
 */
export type MessierObject = {
  n: number;
  ra: number;
  dec: number;
  raText: string;
  decText: string;
  pos: string;
};

export const MESSIER: MessierObject[] = (
  messierData as Array<{
    target: { name: string };
    ra: { decimal: number; h: string; m: string; s: string };
    dec: { decimal: number; d: string; m: string };
  }>
).map((m) => ({
  n: Number(m.target.name.slice(1)),
  ra: m.ra.decimal,
  dec: m.dec.decimal,
  raText: `${m.ra.h}h ${m.ra.m}m`,
  decText: `${m.dec.d}° ${m.dec.m}′`,
  pos: `RA ${m.ra.h}h ${m.ra.m}m ${String(Math.floor(Number(m.ra.s))).padStart(2, "0")}s · Dec ${m.dec.d}° ${m.dec.m}′`,
}));

export const HARD_GUESS_LIMIT = 10;

/** Well-known Messier objects commonly required for ONAA (Easy rotation). */
export const EASY_MESSIERS = [
  1, 8, 11, 13, 16, 17, 20, 21, 24, 27, 31, 32, 33, 41, 42, 43, 44, 45, 47, 51, 52, 57, 65, 66, 81,
  82, 101, 104,
];

const rad = Math.PI / 180;

/** Angular separation in degrees. */
export function separation(a: MessierObject, b: MessierObject) {
  const c =
    Math.sin(a.dec * rad) * Math.sin(b.dec * rad) +
    Math.cos(a.dec * rad) * Math.cos(b.dec * rad) * Math.cos((a.ra - b.ra) * rad);
  return Math.acos(Math.max(-1, Math.min(1, c))) / rad;
}

/** The day's hidden object for one difficulty. */
export function messierAnswer(difficulty: Difficulty, day: string): MessierObject {
  const pool = difficulty === "easy" ? MESSIER.filter((m) => EASY_MESSIERS.includes(m.n)) : MESSIER;
  return pool[stringSeed(`messier-${difficulty}-${day}`) % pool.length];
}

/** `hint`: today's constellation-lines hint was taken (see MESSIER_HINT_PENALTY). */
export type MessierSave = { day: string; guesses: number[]; forfeited: boolean; hint?: boolean };

/** Guesses the constellation-lines hint adds to the Messier count. */
export const MESSIER_HINT_PENALTY = 3;

/** Guesses counted for the day: the ones typed plus the hint penalty, once. */
export function messierCounted(guessCount: number, hint: boolean) {
  return guessCount + (hint ? MESSIER_HINT_PENALTY : 0);
}

/**
 * Whether the hint may be taken now. Easy has no cap. On Hard the penalty
 * comes out of the guess limit, so the hint is offered only while at least
 * one real guess would remain after it: it can never end the game by itself.
 */
export function messierHintAvailable(difficulty: Difficulty, guessCount: number) {
  return difficulty === "easy" || guessCount + MESSIER_HINT_PENALTY < HARD_GUESS_LIMIT;
}

/** Hard mode is lost once the counted guesses reach the limit. */
export function messierOutOfGuesses(difficulty: Difficulty, guessCount: number, hint: boolean) {
  return difficulty === "hard" && messierCounted(guessCount, hint) >= HARD_GUESS_LIMIT;
}
const messierKey = (difficulty: Difficulty) => `messier:game:${difficulty}`;

export function loadMessierGame(difficulty: Difficulty, day: string): MessierSave | null {
  const g = readJson(messierKey(difficulty)) as Partial<MessierSave> | null;
  if (!g || g.day !== day || !Array.isArray(g.guesses)) return null;
  if (!g.guesses.every((n) => Number.isInteger(n))) return null;
  return { day, guesses: g.guesses, forfeited: g.forfeited === true, hint: g.hint === true };
}

export function saveMessierGame(difficulty: Difficulty, game: MessierSave) {
  writeJson(messierKey(difficulty), game);
}

/**
 * The UTC day of the game kept for one puzzle and difficulty, or null. It can
 * be an earlier day: a save stays until the next game is saved over it.
 */
export function savedGameDay(
  game: "constellio" | "messier",
  difficulty: Difficulty,
): string | null {
  const key = game === "constellio" ? constellioKey(difficulty) : messierKey(difficulty);
  const day = (readJson(key) as { day?: unknown } | null)?.day;
  return typeof day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : null;
}

// ---- Today's progress, for the hub -----------------------------------------

/**
 * Where a player stands on today's puzzle: `count` is hops for a solved
 * Constellio, chain picks while playing, or the number of Messier guesses.
 */
export type DailyProgress =
  | { state: "idle" }
  | { state: "playing" | "solved" | "forfeited" | "failed"; count: number };

export function constellioProgress(
  difficulty: Difficulty,
  day: string,
  daySeed: number,
): DailyProgress {
  const puzzle = constellioPuzzle(difficulty, daySeed);
  const saved = loadConstellioGame(difficulty, day, puzzle.start);
  if (!saved) return { state: "idle" };
  const picks = saved.chain.length - 1;
  // Same precedence as the game: a forfeit stands even if the chain connects.
  if (saved.forfeited) return { state: "forfeited", count: picks };
  const path = pathThrough(new Set(saved.chain), puzzle.start, puzzle.target);
  if (path) return { state: "solved", count: hopCount(path, puzzle.start, puzzle.target) };
  return picks > 0 || saved.hint ? { state: "playing", count: picks } : { state: "idle" };
}

export function messierProgress(difficulty: Difficulty, day: string): DailyProgress {
  const saved = loadMessierGame(difficulty, day);
  if (!saved) return { state: "idle" };
  const answer = messierAnswer(difficulty, day);
  const known = saved.guesses.filter((n) => MESSIER.some((m) => m.n === n));
  const n = known.length;
  const hint = saved.hint === true;
  const count = messierCounted(n, hint);
  if (n && known[n - 1] === answer.n) return { state: "solved", count };
  if (messierOutOfGuesses(difficulty, n, hint)) return { state: "failed", count };
  if (saved.forfeited) return { state: "forfeited", count };
  return n > 0 || hint ? { state: "playing", count } : { state: "idle" };
}
