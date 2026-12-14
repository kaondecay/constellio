import { describe, expect, it } from "vitest";

import { parseProblemBankSearch, readProblemBankFilters } from "./problems";
import { scoreFields, searchTerms, snippet } from "./siteSearch";

describe("problem bank URL filters", () => {
  it("reads contest, edition/year and category, case-insensitively", () => {
    const search = parseProblemBankSearch({ contest: "ojaa", edition: 2022, topic: "cosmology" });
    expect(search).toEqual({ contest: "OJAA", year: 2022, category: "Cosmology" });
    expect(readProblemBankFilters(search)).toMatchObject({
      contests: ["OJAA"],
      years: [2022],
      topics: ["Cosmology"],
    });
  });

  it("accepts comma lists and drops invalid values", () => {
    const search = parseProblemBankSearch({
      contest: "IOAA,IOAA Jr.",
      year: "2019,x",
      difficulty: "2,9",
    });
    expect(readProblemBankFilters(search)).toMatchObject({
      contests: ["IOAA", "IOAA Jr."],
      years: [2019],
      difficulties: [2],
    });
  });

  it("keeps a round as one exact value, commas included", () => {
    const search = parseProblemBankSearch({ round: " Juniori, Seniori " });
    expect(search).toEqual({ round: "Juniori, Seniori" });
    expect(readProblemBankFilters(search).round).toBe("Juniori, Seniori");
  });

  it("returns nothing for an empty query string", () => {
    expect(parseProblemBankSearch({})).toEqual({});
  });
});

describe("site search ranking", () => {
  it("needs every term and ignores accents", () => {
    const terms = searchTerms("Cărți olimpiadă");
    expect(scoreFields(terms, [{ text: "Carti pentru olimpiada", weight: 1 }])).toBeGreaterThan(0);
    expect(scoreFields(searchTerms("carti galaxii"), [{ text: "Carti", weight: 1 }])).toBe(0);
  });

  it("ranks a title match above a statement match", () => {
    const terms = searchTerms("transit");
    const title = scoreFields(terms, [{ text: "Transit depth", weight: 10 }]);
    const body = scoreFields(terms, [{ text: "a planet in transit", weight: 2 }]);
    expect(title).toBeGreaterThan(body);
  });

  it("cuts a snippet around the match", () => {
    const text = `${"x ".repeat(100)}parallax of Sirius ${"y ".repeat(100)}`;
    const out = snippet(text, ["parallax"], 60);
    expect(out).toContain("parallax");
    expect(out.startsWith("…")).toBe(true);
  });
});
