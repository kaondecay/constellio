import { describe, expect, it } from "vitest";

import { QUIZ_QUESTIONS, SKIPPED_PROBLEM_IDS } from "./quizContent.server";

const problemFiles = import.meta.glob("../../content/problems/{ojaa,onaa}-*/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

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
      const imported = importedProblemIds.has(id);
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
    const q = QUIZ_QUESTIONS.find((x) => x.id === "short-problems/ojaa-10-j-s-g-01");
    expect(q?.problem?.id).toBe("ojaa-10-j-s-g-01");
    expect(QUIZ_QUESTIONS.filter((x) => x.problem?.id === "ojaa-10-j-s-g-01")).toHaveLength(1);
  });
});
