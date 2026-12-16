import { describe, expect, it } from "vitest";

import {
  DUPLICATE_IDS,
  DUPLICATE_PROBLEM_IDS,
  QUIZ_QUESTIONS,
  questionKey,
  SKIPPED_PROBLEM_IDS,
} from "./quizContent.server";

const problemFiles = import.meta.glob(
  [
    "../../content/problems/{ojaa,onaa}-*/*.md",
    "../../content/problems/usaaao-*/*-r1-*.md",
  ],
  { query: "?raw", import: "default", eager: true },
) as Record<string, string>;

const grileIds = Object.keys(problemFiles)
  .map((path) => path.split("/").pop()?.replace(/\.md$/i, "") ?? "")
  .filter((id) => id.includes("-g-"))
  .sort();

const importedProblemIds = new Set(
  QUIZ_QUESTIONS.map((q) => q.problem?.id).filter((id): id is string => !!id),
);

describe("multiple-choice problem bank imports", () => {
  it("imports every grilă problem or lists it as skipped, never both", () => {
    expect(grileIds.length).toBeGreaterThan(0);
    for (const id of grileIds) {
      // A copy of a question already dealt (e.g. Seniori 2 = Seniori 1) counts as imported.
      const imported = importedProblemIds.has(id) || DUPLICATE_PROBLEM_IDS.has(id);
      const skipped = SKIPPED_PROBLEM_IDS.includes(id);
      expect(imported !== skipped, id).toBe(true);
    }
  });

  it("imports complete grile and skips incomplete ones", () => {
    expect(importedProblemIds.has("ojaa-20-j-g-01")).toBe(true);
    // No answer field.
    expect(SKIPPED_PROBLEM_IDS).toContain("onaa-19-s1-g-07");
    // Choices only in a picture.
    expect(SKIPPED_PROBLEM_IDS).toContain("onaa-16-s-g-10");
    // Options a, b, c, e.
    expect(SKIPPED_PROBLEM_IDS).toContain("ojaa-20-s1-g-06");
  });

  it("gives every question usable choices and a valid answer", () => {
    for (const q of QUIZ_QUESTIONS) {
      expect(q.choices.length, q.id).toBeGreaterThanOrEqual(2);
      expect(q.answer, q.id).toBeGreaterThanOrEqual(0);
      expect(q.answer, q.id).toBeLessThan(q.choices.length);
      expect(q.text.trim(), q.id).not.toBe("");
      for (const c of q.choices) expect(c.trim(), q.id).not.toBe("");
    }
  });

  it("keeps question ids unique", () => {
    const ids = QUIZ_QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives auto-imported problems exactly four choices and their metadata", () => {
    const q = QUIZ_QUESTIONS.find((x) => x.id === "short-problems/ojaa-20-j-g-01");
    expect(q?.choices).toEqual([
      "1-Saturn",
      "3-Saturn, Uranus, Neptun",
      "4-Jupiter, Saturn, Uranus, Neptun",
      "2-Jupiter, Saturn",
    ]);
    expect(q?.answer).toBe(2);
    expect(q?.problem?.contest).toBe("OJAA");
    expect(q?.problem?.difficulty).toBe(1);
    expect(q?.problem?.solution).toContain("Jupiter");
  });

  it("links hand-written OJAA quiz files to their problem-bank metadata", () => {
    const q = QUIZ_QUESTIONS.find((x) => x.id === "short-problems/ojaa-10-j-s-g-07");
    expect(q?.problem?.id).toBe("ojaa-10-j-s-g-07");
    expect(QUIZ_QUESTIONS.filter((x) => x.problem?.id === "ojaa-10-j-s-g-07")).toHaveLength(1);
  });

  it("does not re-import a grilă moved to general-knowledge", () => {
    const q = QUIZ_QUESTIONS.find((x) => x.id === "general-knowledge/ojaa-10-j-s-g-01");
    expect(q?.category).toBe("general-knowledge");
    expect(q?.problem?.id).toBe("ojaa-10-j-s-g-01");
    expect(QUIZ_QUESTIONS.filter((x) => x.problem?.id === "ojaa-10-j-s-g-01")).toHaveLength(1);
  });

  it("deals each question once, in one category only", () => {
    const keys = QUIZ_QUESTIONS.map(questionKey);
    expect(new Set(keys).size).toBe(keys.length);
    const byCat = (c: string) =>
      new Set(QUIZ_QUESTIONS.filter((q) => q.category === c).map(questionKey));
    const gk = byCat("general-knowledge");
    expect([...byCat("short-problems")].filter((k) => gk.has(k))).toEqual([]);
  });

  it("keeps the general-knowledge copy of a question also found in a contest import", () => {
    const ids = QUIZ_QUESTIONS.map((q) => q.id);
    expect(ids).toContain("general-knowledge/ojaa-14-j-s-g-08"); // Summer Triangle
    expect(ids).not.toContain("short-problems/ojaa-26-j-g-05");
    expect(ids).toContain("general-knowledge/ojaa-14-j-s-g-01"); // azimuth of South
    expect(ids).not.toContain("short-problems/onaa-23-j2-g-06");
    expect(DUPLICATE_IDS).toContain("short-problems/ojaa-26-j-g-05");
  });
});
