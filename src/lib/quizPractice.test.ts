import { describe, expect, it } from "vitest";

import {
  clampCount,
  MAX_PRACTICE_COUNT,
  inLanguage,
  matchesFilters,
  validateSettings,
  withoutImmediateRepeat,
  type PracticeSettings,
} from "./quizPractice";

const base: PracticeSettings = {
  contest: "all",
  topic: "all",
  difficulty: "mixed",
  count: 10,
  minutes: 0,
};

describe("custom question count", () => {
  it("keeps a typed number between 1 and the questions available", () => {
    expect(clampCount("7", 40, 10)).toBe(7);
    expect(clampCount("0", 40, 10)).toBe(1);
    expect(clampCount("-5", 40, 10)).toBe(1);
    expect(clampCount("500", 40, 10)).toBe(40);
    expect(clampCount("12.6", 40, 10)).toBe(13);
  });

  it("falls back to the last count for empty or non-numeric text", () => {
    expect(clampCount("", 40, 10)).toBe(10);
    expect(clampCount("  ", 40, 10)).toBe(10);
    expect(clampCount("abc", 40, 10)).toBe(10);
    expect(clampCount("", 4, 10)).toBe(4);
  });

  it("never goes below 1, even with nothing available", () => {
    expect(clampCount("3", 0, 10)).toBe(1);
  });

  it("lets the server accept any whole count in range", () => {
    expect(validateSettings({ ...base, count: 7 }).count).toBe(7);
    expect(validateSettings({ ...base, count: MAX_PRACTICE_COUNT }).count).toBe(MAX_PRACTICE_COUNT);
    for (const count of [0, -1, 2.5, MAX_PRACTICE_COUNT + 1, NaN])
      expect(() => validateSettings({ ...base, count })).toThrow("Bad count");
  });
});

describe("practice language filter", () => {
  const q = (contest: string) => ({ contest, topics: [], difficulty: 3 });
  const all = { contest: "all", topic: "all", difficulty: "mixed" } as const;

  it("narrows 'all' to one language", () => {
    expect(matchesFilters(q("USAAAO"), { ...all, lang: "en" })).toBe(true);
    expect(matchesFilters(q("OJAA"), { ...all, lang: "en" })).toBe(false);
    expect(matchesFilters(q("ONAA"), { ...all, lang: "ro" })).toBe(true);
    expect(matchesFilters(q("USAAAO"), { ...all, lang: "ro" })).toBe(false);
    expect(matchesFilters(q("USAAAO"), { ...all, lang: "both" })).toBe(true);
  });

  it("ignores the language when a contest is chosen", () => {
    expect(matchesFilters(q("OJAA"), { ...all, contest: "OJAA", lang: "en" })).toBe(true);
  });
});

describe("question language", () => {
  it("reads it from the question id", () => {
    expect(inLanguage("short-problems/ojaa-20-j-g-01", "ro")).toBe(true);
    expect(inLanguage("general-knowledge/onaa-18-g-05", "en")).toBe(false);
    expect(inLanguage("short-problems/usaaao-15-r1-g-01", "en")).toBe(true);
    expect(inLanguage("general-knowledge/brightest-star", "ro")).toBe(false);
    expect(inLanguage("general-knowledge/brightest-star", "both")).toBe(true);
  });
});

describe("single-question language pools", () => {
  const isLast = (id: string) => id === "a";

  it("never re-deals the question just answered under a language filter", () => {
    expect(withoutImmediateRepeat(["a"], "en", isLast)).toEqual([]);
    expect(withoutImmediateRepeat(["a", "b"], "en", isLast)).toEqual(["a", "b"]);
    expect(withoutImmediateRepeat(["b"], "en", isLast)).toEqual(["b"]);
    expect(withoutImmediateRepeat(["a"], "both", isLast)).toEqual(["a"]);
  });
});
