import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contestAndYearFromPath } from "./problemParse";
import {
  CONTESTS,
  OLYMPIADS,
  parseProblemBankSearch,
  readProblemBankFilters,
  toProblemBankSearch,
} from "./problems";

/** Contest (from its folder, which decides it) and year of every problem in the bank. */
const bank = readdirSync("content/problems", { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) =>
    readdirSync(`content/problems/${d.name}`)
      .filter((f) => f.endsWith(".md"))
      .map((f) => ({ id: f, ...contestAndYearFromPath(`${d.name}/${f}`)! })),
  );

/** What the bank lists for a URL: contests and years, as in problem-bank.index.tsx. */
function listed(search: Record<string, unknown>) {
  const { contests, years } = readProblemBankFilters(parseProblemBankSearch(search));
  return bank.filter(
    (p) =>
      (!contests.length || contests.includes(p.contest)) && (!years.length || years.includes(p.year)),
  );
}

describe("contest filter", () => {
  it("offers exactly the contests that are in the bank, in every menu", () => {
    expect([...OLYMPIADS].sort()).toEqual([...new Set(bank.map((p) => p.contest))].sort());
    expect(OLYMPIADS).toEqual(["IOAA", "IOAA Jr.", "USAAAO", "ONAA", "OJAA"]);
    expect(CONTESTS).toEqual([...OLYMPIADS, "Other"]);
  });

  it("finds every problem of each contest, and of no other", () => {
    const counts = OLYMPIADS.map((contest) => {
      const found = listed({ contest });
      expect(new Set(found.map((p) => p.contest)), contest).toEqual(new Set([contest]));
      return found.length;
    });
    expect(counts.reduce((a, b) => a + b, 0)).toBe(bank.length);
  });

  it("keeps IOAA and IOAA Jr. apart, and combines with other filters", () => {
    expect(listed({ contest: "IOAA" }).some((p) => p.id.startsWith("ioaajr"))).toBe(false);
    expect(listed({ contest: "IOAA Jr.", year: 2025 }).every((p) => p.id.startsWith("ioaajr-25-"))).toBe(true);
    const both = listed({ contest: "IOAA Jr.,USAAAO", year: "2024,2025" });
    expect(new Set(both.map((p) => `${p.contest} ${p.year}`))).toEqual(
      new Set(["IOAA Jr. 2024", "IOAA Jr. 2025", "USAAAO 2024", "USAAAO 2025"]),
    );
  });

  it("survives the URL, in any case, and resets to nothing", () => {
    for (const contest of OLYMPIADS) {
      const search = parseProblemBankSearch({ contest: contest.toLowerCase() });
      expect(search).toEqual({ contest });
      expect(toProblemBankSearch(readProblemBankFilters(search))).toEqual({ contest });
    }
    const all = OLYMPIADS.join(",");
    expect(readProblemBankFilters(parseProblemBankSearch({ contest: all })).contests).toEqual(OLYMPIADS);
    expect(toProblemBankSearch(readProblemBankFilters({}))).toEqual({});
  });
});
