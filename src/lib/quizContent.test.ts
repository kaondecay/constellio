import { describe, expect, it } from "vitest";

import { QUIZ_QUESTIONS } from "./quizContent.server";

const problemFiles = import.meta.glob("../../content/problems/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const grileIds = Object.keys(problemFiles)
  .map((path) => path.split("/").pop()?.replace(/\.md$/i, "") ?? "")
  .filter((id) => id.includes("-g-"))
  .sort();

describe("multiple-choice problem bank imports", () => {
  it("imports every grile problem as a short quiz question", () => {
    const importedIds = new Set(
      QUIZ_QUESTIONS.map((question) =>
        question.id.replace(/^short-problems\//, "").replace(/-[ab]$/, ""),
      ).filter((id) => grileIds.includes(id)),
    );

    expect([...importedIds].sort()).toEqual(grileIds);
    expect(grileIds.length).toBeGreaterThan(0);
  });

  it("gives every imported question usable choices and a valid answer", () => {
    for (const id of grileIds) {
      const parts = QUIZ_QUESTIONS.filter((candidate) =>
        [`short-problems/${id}`, `short-problems/${id}-a`, `short-problems/${id}-b`].includes(candidate.id),
      );
      expect(parts.length, id).toBeGreaterThan(0);
      for (const question of parts) {
      expect(question?.choices.length, id).toBeGreaterThanOrEqual(3);
      expect(question?.answer, id).toBeGreaterThanOrEqual(0);
      expect(question?.answer, id).toBeLessThan(question?.choices.length ?? 0);
      expect(question?.text.trim(), id).not.toBe("");
      }
    }
  });
});
