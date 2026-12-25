import { describe, expect, it } from "vitest";

import { dailyStreak, previousUtcDay, type StreakEntry, type StreakGame } from "./dailyStreak";

const TODAY = "2026-12-25";
const win = (at: string, game: StreakGame = "constellio"): StreakEntry => ({ game, at, won: true });
const loss = (at: string, game: StreakGame = "constellio"): StreakEntry => ({
  game,
  at,
  won: false,
});

describe("dailyStreak", () => {
  it("is 0 without any wins", () => {
    expect(dailyStreak([], "constellio", TODAY)).toEqual({ count: 0, today: false });
  });

  it("counts consecutive days ending today", () => {
    expect(dailyStreak([win(TODAY)], "constellio", TODAY)).toEqual({ count: 1, today: true });
    const four = ["2026-12-24", TODAY, "2026-12-22", "2026-12-23", "2026-12-20"].map((d) => win(d));
    expect(dailyStreak(four, "constellio", TODAY)).toEqual({ count: 4, today: true });
  });

  it("stays alive all day after a win yesterday", () => {
    const wins = [win("2026-12-23"), win("2026-12-24")];
    expect(dailyStreak(wins, "constellio", TODAY)).toEqual({ count: 2, today: false });
  });

  it("is 0 when the last win is two or more days old", () => {
    const wins = [win("2026-12-22"), win("2026-12-23")];
    expect(dailyStreak(wins, "constellio", TODAY)).toEqual({ count: 0, today: false });
  });

  it("counts Easy and Hard on one UTC day once", () => {
    const wins = [win("2026-12-25T00:10:00Z"), win("2026-12-25T21:40:00Z")];
    expect(dailyStreak(wins, "constellio", TODAY).count).toBe(1);
  });

  it("keeps the two games apart", () => {
    const wins = [win("2026-12-24"), win(TODAY), win("2026-12-24", "motd")];
    expect(dailyStreak(wins, "constellio", TODAY)).toEqual({ count: 2, today: true });
    expect(dailyStreak(wins, "motd", TODAY)).toEqual({ count: 1, today: false });
  });

  it("ignores games that were not won", () => {
    expect(dailyStreak([loss(TODAY)], "constellio", TODAY).count).toBe(0);
    expect(dailyStreak([win("2026-12-24"), loss(TODAY)], "constellio", TODAY)).toEqual({
      count: 1,
      today: false,
    });
    const gap = [win("2026-12-23"), loss("2026-12-24"), win(TODAY)];
    expect(dailyStreak(gap, "constellio", TODAY).count).toBe(1);
  });

  it("splits days at midnight UTC, whatever the offset of the timestamp", () => {
    const boundary = [win("2026-12-24T23:55:00Z"), win("2026-12-25T00:05:00Z")];
    expect(dailyStreak(boundary, "constellio", TODAY).count).toBe(2);
    // 01:30 in Bucharest on the 25th is still the 24th in UTC.
    const local = [win("2026-12-25T01:30:00+02:00")];
    expect(dailyStreak(local, "constellio", TODAY)).toEqual({ count: 1, today: false });
  });

  it("crosses month, leap-day and year ends", () => {
    expect(previousUtcDay("2027-01-01")).toBe("2026-12-31");
    expect(previousUtcDay("2028-03-01")).toBe("2028-02-29");
    const wins = ["2026-12-30", "2026-12-31", "2027-01-01"].map((d) => win(d));
    expect(dailyStreak(wins, "constellio", "2027-01-01").count).toBe(3);
  });
});
