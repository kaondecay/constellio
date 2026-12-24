import { describe, expect, it } from "vitest";

import { TOPICS } from "./problems";

import {
  clampCount,
  coerceLang,
  MAX_PRACTICE_COUNT,
  matchesFilters,
  normalizeSelection,
  PRACTICE_CONTEST_LIST,
  PRACTICE_DIFFICULTIES,
  practiceEligible,
  questionLanguage,
  QUIZ_LANGS,
  quizLang,
  toggleSelection,
  validateSettings,
  withoutImmediateRepeat,
  type PracticeFilters,
  type PracticeSettings,
} from "./quizPractice";

const base: PracticeSettings = {
  contests: [],
  topics: [],
  difficulties: [],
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
  const all: PracticeFilters = { contests: [], topics: [], difficulties: [] };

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
    expect(matchesFilters(q("OJAA"), { ...all, contests: ["OJAA"], lang: "en" })).toBe(true);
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

describe("multi-select filters", () => {
  const q = (contest: string, topics: string[], difficulty: number) => ({
    contest,
    topics,
    difficulty,
    langs: ["en", "ro"] as ("en" | "ro")[],
  });
  const pool = [
    q("OJAA", ["Exoplanets"], 1),
    q("OJAA", ["Cosmology", "Galaxies"], 3),
    q("ONAA", ["Exoplanets"], 3),
    q("ONAA", ["Time"], 5),
    q("USAAAO", ["Galaxies"], 2),
    q("USAAAO", ["Cosmology"], 3),
  ];
  const none: PracticeFilters = { contests: [], topics: [], difficulties: [] };
  const hits = (f: Partial<Parameters<typeof matchesFilters>[1]>) =>
    pool.filter((p) => matchesFilters(p, { ...none, ...f })).map((p) => pool.indexOf(p));

  it("no selection in any group means no filter", () => {
    expect(hits({})).toEqual([0, 1, 2, 3, 4, 5]);
  });

  it("ORs several contests together", () => {
    expect(hits({ contests: ["OJAA", "USAAAO"] })).toEqual([0, 1, 4, 5]);
  });

  it("ORs several chapters together, on any of a question's chapters", () => {
    expect(hits({ topics: ["Exoplanets", "Time"] })).toEqual([0, 2, 3]);
    expect(hits({ topics: ["Galaxies"] })).toEqual([1, 4]);
  });

  it("ORs several difficulties together", () => {
    expect(hits({ difficulties: [1, 5] })).toEqual([0, 3]);
  });

  it("ANDs the three groups", () => {
    expect(
      hits({ contests: ["OJAA", "ONAA"], topics: ["Exoplanets", "Cosmology"], difficulties: [3, 5] }),
    ).toEqual([1, 2]);
    expect(hits({ contests: ["USAAAO"], topics: ["Time"] })).toEqual([]);
  });

  it("keeps the language filter for 'all' contests only", () => {
    const ro = { ...q("USAAAO", [], 3), langs: ["en"] as ("en" | "ro")[] };
    expect(matchesFilters(ro, { ...none, lang: "ro" })).toBe(false);
    expect(matchesFilters(ro, { ...none, contests: ["OJAA", "USAAAO"], lang: "ro" })).toBe(true);
  });
});

describe("toggleSelection", () => {
  const C = PRACTICE_CONTEST_LIST;

  it("starts a selection from 'All' with just the clicked option", () => {
    expect(toggleSelection([], "OJAA", C)).toEqual(["OJAA"]);
  });

  it("adds more options while 'All' is off, in display order", () => {
    expect(toggleSelection(["USAAAO"], "ONAA", C)).toEqual(["ONAA", "USAAAO"]);
  });

  it("unselects an option, and the last one falls back to 'All'", () => {
    expect(toggleSelection(["ONAA", "OJAA"], "ONAA", C)).toEqual(["OJAA"]);
    expect(toggleSelection(["OJAA"], "OJAA", C)).toEqual([]);
  });

  it("collapses to 'All' when every option ends up selected", () => {
    expect(toggleSelection(["ONAA", "OJAA"], "USAAAO", C)).toEqual([]);
    expect(toggleSelection([1, 2, 3, 4], 5, PRACTICE_DIFFICULTIES)).toEqual([]);
    expect(toggleSelection(TOPICS.slice(1), TOPICS[0], TOPICS)).toEqual([]);
  });

  it("treats 'every option' exactly like 'All'", () => {
    expect(normalizeSelection([...C].reverse(), C)).toEqual([]);
    const pool = { contest: "ONAA", topics: ["Time"], difficulty: 2 };
    const open = { contests: [], topics: [], difficulties: [] };
    const every = {
      contests: normalizeSelection(C, C),
      topics: normalizeSelection(TOPICS, TOPICS),
      difficulties: normalizeSelection(PRACTICE_DIFFICULTIES, PRACTICE_DIFFICULTIES),
    };
    expect(matchesFilters(pool, every)).toBe(matchesFilters(pool, open));
  });
});

describe("validateSettings with several selections", () => {
  it("accepts lists and orders them", () => {
    const v = validateSettings({
      ...base,
      contests: ["USAAAO", "ONAA"],
      topics: ["Galaxies", "Time"],
      difficulties: [4, 2],
    });
    expect(v.contests).toEqual(["ONAA", "USAAAO"]);
    expect(v.topics).toEqual(TOPICS.filter((t) => t === "Time" || t === "Galaxies"));
    expect(v.difficulties).toEqual([2, 4]);
  });

  it("turns every option, a duplicate-only or a missing list into 'All'", () => {
    expect(validateSettings({ ...base, contests: ["ONAA", "OJAA", "USAAAO"] }).contests).toEqual([]);
    expect(validateSettings({ ...base, difficulties: [1, 2, 3, 4, 5] }).difficulties).toEqual([]);
    expect(validateSettings({ ...base, topics: [...TOPICS] }).topics).toEqual([]);
    expect(validateSettings({ ...base, difficulties: [3, 3] }).difficulties).toEqual([3]);
    const { contests: _c, topics: _t, difficulties: _d, ...rest } = base;
    const v = validateSettings(rest as PracticeSettings);
    expect([v.contests, v.topics, v.difficulties]).toEqual([[], [], []]);
  });

  it("rejects what the UI cannot send", () => {
    expect(() => validateSettings({ ...base, contests: ["IOAA"] as never })).toThrow("Bad contest");
    expect(() => validateSettings({ ...base, contests: "OJAA" as never })).toThrow("Bad contest");
    expect(() => validateSettings({ ...base, topics: ["Astrology"] as never })).toThrow("Bad topic");
    expect(() => validateSettings({ ...base, difficulties: [0] })).toThrow("Bad difficulty");
    expect(() => validateSettings({ ...base, difficulties: [6] })).toThrow("Bad difficulty");
    expect(() => validateSettings({ ...base, difficulties: [2.5] })).toThrow("Bad difficulty");
  });

  it("still reads the single values a tab opened before the change sends", () => {
    const old = { count: 10, minutes: 0, contest: "OJAA", topic: "Time", difficulty: 4 };
    const v = validateSettings(old as never);
    expect([v.contests, v.topics, v.difficulties]).toEqual([["OJAA"], ["Time"], [4]]);
    const all = validateSettings({ count: 5, minutes: 0, contest: "all", topic: "all", difficulty: "mixed" } as never);
    expect([all.contests, all.topics, all.difficulties]).toEqual([[], [], []]);
    expect(() => validateSettings({ ...old, contest: "IOAA" } as never)).toThrow("Bad contest");
  });
});

describe("difficulty 'All' (formerly 'Mixed')", () => {
  const at = (difficulty: number) => ({ contest: "OJAA", topics: ["Time"], difficulty });
  const none: PracticeFilters = { contests: [], topics: [], difficulties: [] };

  it("is the empty selection and matches the full 1–5 range", () => {
    for (const d of PRACTICE_DIFFICULTIES) expect(matchesFilters(at(d), none)).toBe(true);
  });

  it("is not narrowed by an old 'mixed' value: that is read as All", () => {
    const v = validateSettings({ count: 5, minutes: 0, difficulty: "mixed" } as never);
    expect(v.difficulties).toEqual([]);
  });
});
