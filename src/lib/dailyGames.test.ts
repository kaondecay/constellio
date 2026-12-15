import { beforeEach, describe, expect, it } from "vitest";

import { CONSTELLIO } from "@/lib/constellio";
import {
  HARD_GUESS_LIMIT,
  MESSIER,
  constellioProgress,
  constellioPuzzle,
  hopCount,
  messierAnswer,
  messierProgress,
  pathThrough,
  saveConstellioGame,
  saveMessierGame,
} from "@/lib/dailyGames";

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  (globalThis as { window?: unknown }).window = {
    localStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
    },
  };
});

const DAY = "2026-12-15";
const SEED = 123456789;

describe("constellio", () => {
  it("picks a connected puzzle within each difficulty's hop bounds", () => {
    const easy = constellioPuzzle("easy", SEED);
    const hard = constellioPuzzle("hard", SEED);
    expect(hopCount(easy.optimal, easy.start, easy.target)).toBeLessThanOrEqual(3);
    expect(hopCount(hard.optimal, hard.start, hard.target)).toBeGreaterThanOrEqual(4);
    for (const p of [easy, hard]) {
      expect(pathThrough(new Set(p.optimal), p.start, p.target)).not.toBeNull();
      expect(p.optimal.every((c) => c in CONSTELLIO.names)).toBe(true);
    }
  });

  it("reads today's progress from storage", () => {
    const p = constellioPuzzle("easy", SEED);
    expect(constellioProgress("easy", DAY, SEED)).toEqual({ state: "idle" });

    saveConstellioGame("easy", { day: DAY, chain: [p.start, p.optimal[1]], forfeited: false });
    expect(constellioProgress("easy", DAY, SEED)).toEqual({ state: "playing", count: 1 });

    saveConstellioGame("easy", { day: DAY, chain: p.optimal, forfeited: false });
    expect(constellioProgress("easy", DAY, SEED)).toEqual({
      state: "solved",
      count: hopCount(p.optimal, p.start, p.target),
    });

    // A forfeit stands even if the chain happens to connect, as in the game.
    saveConstellioGame("easy", { day: DAY, chain: p.optimal, forfeited: true });
    expect(constellioProgress("easy", DAY, SEED).state).toBe("forfeited");

    // Yesterday's save doesn't count today.
    saveConstellioGame("easy", { day: "2026-12-14", chain: p.optimal, forfeited: false });
    expect(constellioProgress("easy", DAY, SEED)).toEqual({ state: "idle" });
  });
});

describe("messier", () => {
  it("reads today's progress from storage", () => {
    const answer = messierAnswer("hard", DAY);
    const misses = MESSIER.filter((m) => m.n !== answer.n).map((m) => m.n);

    saveMessierGame("hard", { day: DAY, guesses: misses.slice(0, 2), forfeited: false });
    expect(messierProgress("hard", DAY)).toEqual({ state: "playing", count: 2 });

    saveMessierGame("hard", {
      day: DAY,
      guesses: [...misses.slice(0, 2), answer.n],
      forfeited: false,
    });
    expect(messierProgress("hard", DAY)).toEqual({ state: "solved", count: 3 });

    saveMessierGame("hard", {
      day: DAY,
      guesses: misses.slice(0, HARD_GUESS_LIMIT),
      forfeited: false,
    });
    expect(messierProgress("hard", DAY)).toEqual({ state: "failed", count: HARD_GUESS_LIMIT });

    saveMessierGame("hard", { day: DAY, guesses: [misses[0]], forfeited: true });
    expect(messierProgress("hard", DAY)).toEqual({ state: "forfeited", count: 1 });
  });
});
