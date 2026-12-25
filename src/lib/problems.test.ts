import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contestAndYearFromPath, parseProblem, toSummary } from "./problemParse";
import {
  CONTESTS,
  OLYMPIADS,
  isMcqProblem,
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
      .map((f) => ({ id: f, folder: d.name, ...contestAndYearFromPath(`${d.name}/${f}`)! })),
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

describe("Non-MCQ filter", () => {
  const summaries = bank.map((p) => {
    const file = `content/problems/${p.folder}/${p.id}`;
    return toSummary(parseProblem(readFileSync(file, "utf8"), p.id.replace(/\.md$/, ""), file));
  });
  /** As problem-bank.index.tsx combines it with the contest filter. */
  function shown(search: Record<string, unknown>) {
    const { contests, nonMcq } = readProblemBankFilters(parseProblemBankSearch(search));
    return summaries.filter(
      (p) => (!contests.length || contests.includes(p.contest)) && !(nonMcq && isMcqProblem(p)),
    );
  }

  it("is off by default, keeping both kinds and a clean URL", () => {
    const all = shown({});
    expect(all).toHaveLength(bank.length);
    expect(all.some(isMcqProblem)).toBe(true);
    expect(all.some((p) => !isMcqProblem(p))).toBe(true);
    expect(toProblemBankSearch(readProblemBankFilters({}))).not.toHaveProperty("nonmcq");
  });

  it("leaves out grile and mcq: true files when on", () => {
    const found = shown({ nonmcq: 1 });
    expect(found.length).toBeGreaterThan(0);
    expect(found.some(isMcqProblem)).toBe(false);
    expect(found).toHaveLength(summaries.filter((p) => !isMcqProblem(p)).length);
    expect(isMcqProblem({ id: "ioaajr-25-01", mcq: true })).toBe(true);
    expect(parseProblemBankSearch({ nonmcq: "1" })).toEqual({ nonmcq: 1 });
  });

  it("intersects with the contest filter", () => {
    const found = shown({ contest: "USAAAO", nonmcq: 1 });
    expect(found.length).toBeGreaterThan(0);
    expect(found.length).toBeLessThan(shown({ contest: "USAAAO" }).length);
    expect(found.every((p) => p.contest === "USAAAO" && !isMcqProblem(p))).toBe(true);
  });
});
