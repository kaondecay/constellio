import { describe, expect, it } from "vitest";
import {
  applyRating,
  clampRating,
  clampUserRating,
  MIN_USER_RATING,
  ratingChanges,
  speedFactor,
} from "./quizRating";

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

describe("minimum player rating", () => {
  const wrong = (userRating: number, questionRating: number) =>
    applyRating({ ...base, userRating, questionRating, correct: false });

  it("is 100, for players only", () => {
    expect(MIN_USER_RATING).toBe(100);
    expect([-50, 0, 99, 100, 101, 6000].map(clampUserRating)).toEqual([100, 100, 100, 100, 101, 5000]);
    expect(clampRating(40)).toBe(40);
  });
  it("stays at 100 after a wrong answer, and says nothing was lost", () => {
    for (const question of [0, 100, 1000, 5000]) {
      const r = wrong(100, question);
      expect(r).toMatchObject({ userRating: 100, userDelta: 0 });
      // Never "-0", which would show as a minus.
      expect(Object.is(r.userDelta, -0)).toBe(false);
    }
  });
  it("stops at 100 on the way down, with the change that really happened", () => {
    // Even odds cost 12 points: 105 - 12 would be 93.
    expect(ratingChanges({ ...base, userRating: 105, questionRating: 105, correct: false }).userDelta).toBe(-12);
    expect(wrong(105, 105)).toMatchObject({ userRating: 100, userDelta: -5 });
    expect(wrong(112, 112)).toMatchObject({ userRating: 100, userDelta: -12 });
    expect(wrong(113, 113)).toMatchObject({ userRating: 101, userDelta: -12 });
  });
  it("still lets a player at 100 climb", () => {
    expect(applyRating({ ...base, userRating: 100, questionRating: 100, correct: true })).toMatchObject({
      userRating: 115,
      userDelta: 15,
    });
  });
  it("leaves normal updates and question ratings unchanged", () => {
    for (const correct of [true, false]) {
      const input = { ...base, userRating: 1000, questionRating: 1200, correct };
      const { userDelta, questionDelta } = ratingChanges(input);
      expect(applyRating(input)).toEqual({
        userDelta,
        questionDelta,
        userRating: 1000 + userDelta,
        questionRating: 1200 + questionDelta,
      });
    }
    // A question may still sit below 100.
    expect(applyRating({ ...base, userRating: 100, questionRating: 40, correct: true }).questionRating).toBe(38);
  });
  it("keeps the change and the rating consistent at the top as well", () => {
    expect(applyRating({ ...base, userRating: 4999, questionRating: 5000, correct: true })).toMatchObject({
      userRating: 5000,
      userDelta: 1,
    });
  });
});
