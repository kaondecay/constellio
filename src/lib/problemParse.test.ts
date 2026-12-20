import { describe, expect, it } from "vitest";
import { contestAndYearFromPath, parseProblem, toSummary } from "./problemParse";

describe("folder-based contest and year", () => {
  it("treats every file inside ojaa-15 as OJAA 2015", () => {
    const raw = `---
title: Sample problem
---

## Problem
Find the orbital period.
`;
    const fromPlugin = parseProblem(raw, "problem-1", "ojaa-15/problem-1.md");
    expect(fromPlugin.contest).toBe("OJAA");
    expect(fromPlugin.year).toBe(2015);

    const fromGlob = parseProblem(raw, "problem-1", "../../content/problems/ojaa-15/problem-1.md");
    expect(fromGlob.contest).toBe("OJAA");
    expect(fromGlob.year).toBe(2015);
  });

  it("overrides mismatched frontmatter contest and year with the folder", () => {
    const raw = `---
id: custom-01
title: Mismatched meta
contest: Other
year: 2012
---
`;
    const parsed = parseProblem(raw, "custom-01", "ojaa-15/custom-01.md");
    expect(parsed.contest).toBe("OJAA");
    expect(parsed.year).toBe(2015);
  });

  it("supports all known contests, 4-digit years, and Windows paths", () => {
    expect(contestAndYearFromPath("ioaajr-25/p1.md")).toEqual({ contest: "IOAA Jr.", year: 2025 });
    expect(contestAndYearFromPath("onaa-19/p1.md")).toEqual({ contest: "ONAA", year: 2019 });
    expect(contestAndYearFromPath("usaaao-24/p1.md")).toEqual({ contest: "USAAAO", year: 2024 });
    expect(contestAndYearFromPath("ojaa-2015\\p1.md")).toEqual({ contest: "OJAA", year: 2015 });
  });

  it("falls back to id prefix and frontmatter when not in a contest-year folder", () => {
    const raw = `---
id: onaa-18-03
title: Loose file
year: 2018
---
`;
    const parsed = parseProblem(raw, "onaa-18-03", "onaa-18-03.md");
    expect(parsed.contest).toBe("ONAA");
    expect(parsed.year).toBe(2018);
  });

  it("parses frontmatter even with a leading blank line", () => {
    const raw = `\n---\nid: ioaa-21-02\ntitle: Temperature of the Earth\ncontest: IOAA\nyear: 2021\n---\n\n## Problem\nBody`;
    const parsed = parseProblem(raw, "ioaa-21-02", "ioaa-21/ioaa-21-02.md");
    expect(parsed.title).toBe("Temperature of the Earth");
    expect(parsed.contest).toBe("IOAA");
    expect(parsed.year).toBe(2021);
  });
});

describe("Romanian text", () => {
  const english = `---
title: Pressure of Light
---

## Problem
Find the diameter.

## Solution
Balance the forces.
`;

  it("reads title_ro, Problem ro and Solution ro without touching the English", () => {
    const raw = `${english.replace("title:", 'title_ro: "Presiunea luminii"\ntitle:')}
## Problem ro
Calculați diametrul $d$.

## Solution ro
Egalăm forțele.
`;
    const p = parseProblem(raw, "ioaa-14-07", "ioaa-14/ioaa-14-07.md");
    expect(p.titleRo).toBe("Presiunea luminii");
    expect(p.statementRo).toBe("Calculați diametrul $d$.");
    expect(p.solutionRo).toBe("Egalăm forțele.");
    expect(p.title).toBe("Pressure of Light");
    expect(p.statement).toBe("Find the diameter.");
    expect(p.solution).toBe("Balance the forces.");
    expect(toSummary(p).titleRo).toBe("Presiunea luminii");
  });

  it("leaves the Romanian fields out when missing or empty, so the page falls back to English", () => {
    for (const raw of [english, `${english}\n## Problem ro\n\n## Solution ro\n`]) {
      const p = parseProblem(raw, "ioaa-14-07", "ioaa-14/ioaa-14-07.md");
      expect(p).not.toHaveProperty("titleRo");
      expect(p).not.toHaveProperty("statementRo");
      expect(p).not.toHaveProperty("solutionRo");
      expect(toSummary(p)).not.toHaveProperty("titleRo");
      expect(p.statement).toBe("Find the diameter.");
    }
  });
});
