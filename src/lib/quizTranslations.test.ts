import { describe, expect, it } from "vitest";

import fs from "node:fs";

import {
  capitalizeStart,
  imagePaths,
  parseTranslationFile,
  punctuationDashes,
  versionMismatch,
} from "./quizTranslations";

describe("parseTranslationFile", () => {
  const raw = [
    "=== ojaa-10-j-s-g-02",
    "Which planet is closest to the Sun?",
    "",
    "## Choices",
    "- Mercury",
    "- Venus",
    "- Mars, the red planet",
    "  continued here",
    "",
    "## Solution",
    "Mercury orbits at $0.39$ AU.",
    "",
    "=== usaaao-20-r1-g-01",
    "Text only, no choices.",
    "",
    "=== ojaa-10-j-s-g-02",
    "Again",
    "## Choices",
    "- a",
    "- b",
  ].join("\r\n");

  it("reads text, choices in order and the optional solution", () => {
    const { entries } = parseTranslationFile(raw);
    expect(entries.get("ojaa-10-j-s-g-02")).toEqual({
      text: "Which planet is closest to the Sun?",
      choices: ["Mercury", "Venus", "Mars, the red planet\ncontinued here"],
      solution: "Mercury orbits at $0.39$ AU.",
    });
  });

  it("reports entries without choices and names listed twice", () => {
    const { entries, problems } = parseTranslationFile(raw);
    expect(entries.has("usaaao-20-r1-g-01")).toBe(false);
    expect(problems).toEqual([
      'usaaao-20-r1-g-01: needs text and a "## Choices" list',
      "ojaa-10-j-s-g-02: listed twice",
    ]);
  });

  it("leaves the solution out when there is none", () => {
    const { entries } = parseTranslationFile("=== x\nQ?\n## Choices\n- a\n- b\n");
    expect(entries.get("x")).toEqual({ text: "Q?", choices: ["a", "b"] });
  });
});

describe("versionMismatch", () => {
  const original = { text: "See ![fig](/problems/a.png)", choices: ["1", "2", "3", "4"] };

  it("accepts the same choice count and the same images", () => {
    expect(versionMismatch(original, { text: "Vezi ![fig](/problems/a.png)", choices: ["1", "2", "3", "4"] })).toBeNull();
  });

  it("rejects a different number of choices or other images", () => {
    expect(versionMismatch(original, { text: "![f](/problems/a.png)", choices: ["1", "2", "3"] })).toMatch(/3 choices/);
    expect(versionMismatch(original, { text: "No figure", choices: ["1", "2", "3", "4"] })).toMatch(/images/);
  });

  it("lists image paths in order", () => {
    expect(imagePaths("![a](/x.png) and ![b](/y.png)")).toEqual(["/x.png", "/y.png"]);
  });
});

describe("capitalizeStart", () => {
  it("capitalizes an ordinary first word", () => {
    expect(capitalizeStart("planetele exterioare")).toBe("Planetele exterioare");
    expect(capitalizeStart("o stea")).toBe("O stea");
    expect(capitalizeStart("a star")).toBe("A star");
  });

  it("leaves notation, symbols and Bayer designations alone", () => {
    for (const s of ["m = 0", "f/10", "pH", "e$^-$", "iv-ii-i-iii", "$x$ is", "α And", "x"])
      expect(capitalizeStart(s)).toBe(s);
  });
});

describe("punctuationDashes", () => {
  it("finds em dashes and spaced en dashes or hyphens", () => {
    expect(punctuationDashes("Vega — a bright star")).toEqual(["—"]);
    expect(punctuationDashes("$M$ – masa")).toEqual([" – "]);
    expect(punctuationDashes("satelit - Pământ")).toEqual([" - "]);
  });

  it("ignores math, ranges, negatives and compounds", () => {
    for (const s of ["$a - b$", "$$x - y$$", "3–5 days", "-12.7", "O-type", "H-R diagram", "Earth-Moon"])
      expect(punctuationDashes(s)).toEqual([]);
  });
});

describe("quiz UI copy", () => {
  it("has no punctuation dashes in quiz, rated or practice strings", () => {
    const src = fs.readFileSync("src/lib/i18n.tsx", "utf8");
    const strings = [...src.matchAll(/"((?:quiz|rated|pt)\.[^"]+)":\s*"((?:[^"\\]|\\.)*)"/g)];
    expect(strings.length).toBeGreaterThan(100);
    const bad = strings.filter((m) => punctuationDashes(m[2]).length).map((m) => `${m[1]}: ${m[2]}`);
    expect(bad).toEqual([]);
  });

  it("has no em dashes or spaced en dashes in the quiz components", () => {
    const files = [
      "src/routes/quiz.tsx",
      ...fs.readdirSync("src/components/quiz").map((f) => `src/components/quiz/${f}`),
    ].filter((f) => f.endsWith(".tsx"));
    const bad = files.filter((f) => /—|&mdash;|\s–\s|&ndash;/.test(fs.readFileSync(f, "utf8")));
    expect(bad).toEqual([]);
  });
});
