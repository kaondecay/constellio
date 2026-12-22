import { describe, expect, it } from "vitest";

import {
  clampCount,
  coerceLang,
  MAX_PRACTICE_COUNT,
  matchesFilters,
  practiceEligible,
  questionLanguage,
  QUIZ_LANGS,
  quizLang,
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
  });

  it("keeps translated questions in either language", () => {
    expect(matchesFilters({ ...q("OJAA"), langs: ["en", "ro"] }, { ...all, lang: "en" })).toBe(true);
  });

  it("ignores the language when a contest is chosen", () => {
    expect(matchesFilters(q("OJAA"), { ...all, contest: "OJAA", lang: "en" })).toBe(true);
  });
});

describe("question language", () => {
  it("reads the original language from the question id", () => {
    expect(questionLanguage("short-problems/ojaa-20-j-g-01")).toBe("ro");
    expect(questionLanguage("general-knowledge/onaa-18-g-05")).toBe("ro");
    expect(questionLanguage("short-problems/usaaao-15-r1-g-01")).toBe("en");
    expect(questionLanguage("general-knowledge/brightest-star")).toBe("en");
  });
});

describe("EN or RO only, on every /quiz picker", () => {
  it("offers English and Romanian, no Both", () => {
    expect([...QUIZ_LANGS]).toEqual(["en", "ro"]);
  });

  it("falls back from Both or nothing to the interface language, then English", () => {
    expect(quizLang("both", "ro")).toBe("ro");
    expect(quizLang(undefined, "ro")).toBe("ro");
    expect(quizLang("both", "en")).toBe("en");
    expect(quizLang(undefined, undefined)).toBe("en");
    expect(quizLang("ro", "en")).toBe("ro");
  });

  it("coerces a stale Both or missing language from an old tab to English on the server", () => {
    expect(coerceLang("both")).toBe("en");
    expect(coerceLang(undefined)).toBe("en");
    expect(coerceLang("ro")).toBe("ro");
    expect(() => coerceLang("fr")).toThrow("Bad language");
  });

  it("starts a practice test from an old tab that still sends Both, in English", () => {
    const stale = { ...base, lang: "both" } as unknown as PracticeSettings;
    expect(validateSettings(stale).lang).toBe("en");
    expect(validateSettings(base).lang).toBe("en");
    expect(validateSettings({ ...base, lang: "ro" }).lang).toBe("ro");
    expect(() =>
      validateSettings({ ...base, lang: "fr" } as unknown as PracticeSettings),
    ).toThrow("Bad language");
  });
});

describe("single-question language pools", () => {
  const isLast = (id: string) => id === "a";

  it("never re-deals the question just answered", () => {
    expect(withoutImmediateRepeat(["a"], isLast)).toEqual([]);
    expect(withoutImmediateRepeat(["a", "b"], isLast)).toEqual(["a", "b"]);
    expect(withoutImmediateRepeat(["b"], isLast)).toEqual(["b"]);
  });
});

describe("practice pool", () => {
  const problem = { id: "ojaa-20-j-g-01", contest: "OJAA", topics: [], difficulty: 1 };
  it("takes questions with problem-bank details from either category", () => {
    expect(practiceEligible({ problem })).toBe(true);
  });
  it("leaves out hand-written questions without them", () => {
    expect(practiceEligible({})).toBe(false);
    expect(practiceEligible({ problem: undefined })).toBe(false);
  });
});
