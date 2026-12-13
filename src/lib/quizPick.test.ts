import { describe, expect, it } from "vitest";
import { chooseNext, dayKey, freshEntropy, pickIndex } from "./quizPick";

const pool = Array.from({ length: 50 }, (_, i) => ({ id: `short-problems/q-${i}` }));

describe("pickIndex", () => {
  it("is deterministic for the same seed and stays in range", () => {
    const seed = { salt: "abc", day: "2026-12-13", entropy: 42 };
    expect(pickIndex(50, seed)).toBe(pickIndex(50, seed));
    for (let e = 0; e < 200; e++) {
      const i = pickIndex(7, { ...seed, entropy: e });
      expect(i).toBeGreaterThanOrEqual(0);
      expect(i).toBeLessThan(7);
    }
  });

  it("gives different users different openers", () => {
    const firsts = new Set(
      Array.from({ length: 40 }, (_, u) =>
        pickIndex(pool.length, { salt: `user-${u}`, day: "2026-12-13", entropy: 0 }),
      ),
    );
    expect(firsts.size).toBeGreaterThan(15);
  });

  it("gives the same user a different opener on different days", () => {
    const firsts = new Set(
      Array.from({ length: 30 }, (_, d) =>
        pickIndex(pool.length, {
          salt: "same-user",
          day: `2026-12-${String(d + 1).padStart(2, "0")}`,
          entropy: 0,
        }),
      ),
    );
    expect(firsts.size).toBeGreaterThan(10);
  });

  it("never starts at index 0 for everyone", () => {
    const zeros = Array.from({ length: 100 }, () =>
      pickIndex(pool.length, { salt: "s", day: dayKey(), entropy: freshEntropy() }),
    ).filter((i) => i === 0).length;
    expect(zeros).toBeLessThan(20);
  });

  it("rejects an empty pool", () => {
    expect(() => pickIndex(0, { salt: "", day: "", entropy: 0 })).toThrow();
  });
});

describe("chooseNext", () => {
  const seed = { salt: "s", day: "2026-12-13", entropy: 7 };

  it("picks only unseen questions while there are any", () => {
    const seen = new Set(pool.slice(0, 49).map((q) => q.id));
    for (let e = 0; e < 20; e++) {
      const r = chooseNext(pool, seen, { ...seed, entropy: e })!;
      expect(r.question.id).toBe("short-problems/q-49");
      expect(r.reset).toBe(false);
    }
  });

  it("starts a new round once everything was seen", () => {
    const r = chooseNext(pool, new Set(pool.map((q) => q.id)), seed)!;
    expect(pool).toContain(r.question);
    expect(r.reset).toBe(true);
  });

  it("returns null for an empty pool", () => {
    expect(chooseNext([], new Set(), seed)).toBeNull();
  });
});

describe("dayKey", () => {
  it("formats the UTC date as YYYY-MM-DD", () => {
    expect(dayKey(new Date("2026-12-13T23:30:00Z"))).toBe("2026-12-13");
  });
});
