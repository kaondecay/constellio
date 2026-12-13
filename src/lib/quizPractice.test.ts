import { describe, expect, it } from "vitest";

import {
  clampCount,
  MAX_PRACTICE_COUNT,
  validateSettings,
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
