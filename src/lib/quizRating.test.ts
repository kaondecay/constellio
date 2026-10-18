import { describe, expect, it } from "vitest";
import { ratingChanges, speedFactor } from "./quizRating";

const base = { category: "general-knowledge" as const, seconds: 5 };

describe("quiz rating", () => {
  it("correct answer gives at most +20", () => {
    expect(ratingChanges({ ...base, userRating: 0, questionRating: 5000, correct: true }).userDelta).toBe(20);
  });
  it("correct answer gives at least +3", () => {
    expect(
      ratingChanges({ ...base, seconds: 999, userRating: 5000, questionRating: 0, correct: true }).userDelta,
    ).toBe(3);
  });
  it("wrong answer costs at most 20", () => {
    expect(ratingChanges({ ...base, userRating: 5000, questionRating: 0, correct: false }).userDelta).toBe(-20);
  });
  it("wrong answer costs at least 3", () => {
    expect(ratingChanges({ ...base, userRating: 0, questionRating: 5000, correct: false }).userDelta).toBe(-3);
  });
  it("question drops at most 5 when solved, 0 if solver far stronger", () => {
    expect(ratingChanges({ ...base, userRating: 0, questionRating: 5000, correct: true }).questionDelta).toBe(-5);
    expect(ratingChanges({ ...base, userRating: 5000, questionRating: 0, correct: true }).questionDelta).toBe(0);
  });
  it("question rises at most 5 when missed, 0 if player far weaker", () => {
    expect(ratingChanges({ ...base, userRating: 5000, questionRating: 0, correct: false }).questionDelta).toBe(5);
    expect(ratingChanges({ ...base, userRating: 0, questionRating: 5000, correct: false }).questionDelta).toBe(0);
  });
  it("speed windows: 10s/1min for general knowledge, 1min/10min for short problems", () => {
    expect(speedFactor("general-knowledge", 10)).toBe(1);
    expect(speedFactor("general-knowledge", 60)).toBe(0);
    expect(speedFactor("short-problems", 60)).toBe(1);
    expect(speedFactor("short-problems", 600)).toBe(0);
  });
});
