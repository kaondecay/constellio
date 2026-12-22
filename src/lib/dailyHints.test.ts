import { beforeEach, describe, expect, it } from "vitest";

import {
  CONSTELLIO_HINT_PENALTY,
  HARD_GUESS_LIMIT,
  MESSIER,
  MESSIER_HINT_PENALTY,
  constellioProgress,
  constellioPuzzle,
  constellioScore,
  loadConstellioGame,
  loadMessierGame,
  messierAnswer,
  messierCounted,
  messierHintAvailable,
  messierOutOfGuesses,
  messierProgress,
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
const NEXT_DAY = "2026-12-16";
const SEED = 123456789;

describe("constellio lines hint", () => {
  const p = constellioPuzzle("easy", SEED);

  it("costs exactly 3 points, once", () => {
    const base = constellioScore(p.optimal, p);
    expect(base).toBe(10);
    expect(constellioScore(p.optimal, p, true)).toBe(base - CONSTELLIO_HINT_PENALTY);
    // The penalty is a flag, not a counter: re-saving the same game with the
    // hint (as every hop and every lines toggle does) never charges again.
    saveConstellioGame("easy", { day: DAY, chain: p.optimal, forfeited: false, hint: true });
    saveConstellioGame("easy", { day: DAY, chain: p.optimal, forfeited: false, hint: true });
    const saved = loadConstellioGame("easy", DAY, p.start)!;
    expect(constellioScore(saved.chain, p, saved.hint)).toBe(7);
  });

  it("floors the score at 0", () => {
    // An unfinished chain 4 picks over the optimal scores 10 - 8 = 2; the
    // hint would take it to -1, which is shown as 0.
    const optimalLen = p.optimal.length - 2;
    const chain = [p.start, ...Array(optimalLen + 4).fill("Xxx")];
    expect(constellioScore(chain, p, false)).toBe(2);
    expect(constellioScore(chain, p, true)).toBe(0);
  });

  it("is kept in the existing save object and survives a reload", () => {
    saveConstellioGame("easy", { day: DAY, chain: [p.start], forfeited: false, hint: true });
    expect([...store.keys()]).toEqual(["constellio:game:easy"]);
    const raw = JSON.parse(store.get("constellio:game:easy")!);
    expect(raw).toEqual({ day: DAY, chain: [p.start], forfeited: false, hint: true });
    expect(loadConstellioGame("easy", DAY, p.start)?.hint).toBe(true);
    // Taking the hint before any hop already counts as a game in progress.
    expect(constellioProgress("easy", DAY, SEED)).toEqual({ state: "playing", count: 0 });
  });

  it("reads older saves without the field as no hint", () => {
    store.set(
      "constellio:game:easy",
      JSON.stringify({ day: DAY, chain: [p.start], forfeited: false }),
    );
    expect(loadConstellioGame("easy", DAY, p.start)?.hint).toBe(false);
  });

  it("resets on the next day", () => {
    saveConstellioGame("easy", { day: DAY, chain: [p.start], forfeited: false, hint: true });
    expect(loadConstellioGame("easy", NEXT_DAY, p.start)).toBeNull();
  });
});

describe("messier lines hint", () => {
  it("adds 3 counted guesses, once", () => {
    expect(MESSIER_HINT_PENALTY).toBe(3);
    expect(messierCounted(4, false)).toBe(4);
    expect(messierCounted(4, true)).toBe(7);
  });

  it("never ends a Hard game by itself", () => {
    // Offered while at least one real guess would remain after the penalty.
    expect(messierHintAvailable("hard", HARD_GUESS_LIMIT - MESSIER_HINT_PENALTY - 1)).toBe(true);
    expect(messierHintAvailable("hard", HARD_GUESS_LIMIT - MESSIER_HINT_PENALTY)).toBe(false);
    expect(messierHintAvailable("easy", 50)).toBe(true);
    const lastSafe = HARD_GUESS_LIMIT - MESSIER_HINT_PENALTY - 1;
    expect(messierOutOfGuesses("hard", lastSafe, true)).toBe(false);
    expect(messierOutOfGuesses("hard", lastSafe + 1, true)).toBe(true);
    expect(messierOutOfGuesses("easy", 99, true)).toBe(false);
  });

  it("is kept in the existing save object, survives a reload and shows in progress", () => {
    const answer = messierAnswer("hard", DAY);
    const misses = MESSIER.filter((m) => m.n !== answer.n).map((m) => m.n);
    saveMessierGame("hard", {
      day: DAY,
      guesses: misses.slice(0, 2),
      forfeited: false,
      hint: true,
    });
    expect([...store.keys()]).toEqual(["messier:game:hard"]);
    expect(loadMessierGame("hard", DAY)).toEqual({
      day: DAY,
      guesses: misses.slice(0, 2),
      forfeited: false,
      hint: true,
    });
    expect(messierProgress("hard", DAY)).toEqual({ state: "playing", count: 5 });

    saveMessierGame("hard", {
      day: DAY,
      guesses: [...misses.slice(0, 2), answer.n],
      forfeited: false,
      hint: true,
    });
    expect(messierProgress("hard", DAY)).toEqual({ state: "solved", count: 6 });

    saveMessierGame("hard", {
      day: DAY,
      guesses: misses.slice(0, HARD_GUESS_LIMIT - MESSIER_HINT_PENALTY),
      forfeited: false,
      hint: true,
    });
    expect(messierProgress("hard", DAY)).toEqual({ state: "failed", count: HARD_GUESS_LIMIT });
  });

  it("resets on the next day and reads older saves as no hint", () => {
    saveMessierGame("easy", { day: DAY, guesses: [1], forfeited: false, hint: true });
    expect(loadMessierGame("easy", NEXT_DAY)).toBeNull();
    store.set("messier:game:easy", JSON.stringify({ day: DAY, guesses: [1], forfeited: false }));
    expect(loadMessierGame("easy", DAY)?.hint).toBe(false);
  });
});
