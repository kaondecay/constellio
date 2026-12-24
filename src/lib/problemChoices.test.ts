import { describe, expect, it } from "vitest";

import fs from "node:fs";
import path from "node:path";

import { parseProblem } from "./problemParse";
import { isGrilaId, problemChoices } from "./quizChoices";

const ROOT = "content/problems";

/** Every problem-bank file, parsed the way the site parses it. */
const corpus = fs
  .readdirSync(ROOT)
  .filter((dir) => fs.statSync(path.join(ROOT, dir)).isDirectory())
  .flatMap((dir) =>
    fs
      .readdirSync(path.join(ROOT, dir))
      .filter((f) => f.endsWith(".md") && !/^(README|TEMPLATE)\.md$/i.test(f))
      .map((f) =>
        parseProblem(
          fs.readFileSync(path.join(ROOT, dir, f), "utf8"),
          f.replace(/\.md$/, ""),
          `../../content/problems/${dir}/${f}`,
        ),
      ),
  );

const IOAA_18_08 = `Half of the total light comes from within this ellipse.

(a) Calculate the total apparent magnitude of this galaxy.

(b) Determine the total mass of stars in NGC 1052-DF2, assuming $M/L = 2.0$.

(c) Estimate the dynamical mass of this galaxy.

(d) Show why a smaller distance would weaken the assertion.`;

const GRILA = `Care este cea mai strălucitoare stea de pe cer?
a) Sirius
b) Canopus
c) Arcturus
d) Vega`;

describe("isGrilaId", () => {
  it("accepts only a standalone g segment", () => {
    for (const id of ["ojaa-22-s1-g-07", "onaa-18-g-05", "usaaao-23-r1-g-05", "usaaao-15-nao-g-03"])
      expect(isGrilaId(id), id).toBe(true);
    for (const id of [
      "ioaa-18-08",
      "ioaajr-22-01-4",
      "ojaa-22-s1-p-01",
      "usaaao-23-nao-p-02",
      // a "g" inside a word or number is not a grilă marker
      "galaxy-rotation",
      "ioaa-gamma-01",
      "big-bang-02",
      "ojaa-22-gg-01",
      "ojaa-22-g1-01",
    ])
      expect(isGrilaId(id), id).toBe(false);
  });
});

describe("problemChoices", () => {
  it("never turns a theory problem's (a)–(d) parts into choices", () => {
    expect(problemChoices("ioaa-18-08", "IOAA", IOAA_18_08, "16.1 mag")).toBeNull();
    expect(problemChoices("ojaa-22-s1-p-01", "OJAA", GRILA, "a")).toBeNull();
  });

  it("still splits a genuine grilă", () => {
    expect(problemChoices("ojaa-22-s1-g-07", "OJAA", GRILA, "a")).toEqual({
      text: "Care este cea mai strălucitoare stea de pe cer?",
      choices: ["Sirius", "Canopus", "Arcturus", "Vega"],
      correct: 0,
    });
    // A disputed key keeps the rows, without a verdict.
    expect(problemChoices("ojaa-22-s1-g-07", "OJAA", GRILA, "c/d")?.correct).toBeNull();
  });

  it("leaves the real ioaa-18-08 statement as written, in both languages", () => {
    const p = corpus.find((q) => q.id === "ioaa-18-08");
    expect(p).toBeDefined();
    expect(problemChoices(p!.id, p!.contest, p!.statement, p!.answer)).toBeNull();
    expect(problemChoices(p!.id, p!.contest, p!.statementRo, p!.answer)).toBeNull();
  });

  it("splits a problem without -g- in its id only when it opts in", () => {
    expect(problemChoices("ioaajr-22-01-4", "IOAA Jr.", GRILA, "a")).toBeNull();
    expect(problemChoices("ioaajr-22-01-4", "IOAA Jr.", GRILA, "a", false)).toBeNull();
    const opted = problemChoices("ioaajr-22-01-4", "IOAA Jr.", GRILA, "a", true);
    expect(opted?.choices).toHaveLength(4);
    expect(opted?.correct).toBe(0);
  });

  it("grades the IOAA Jr. 2022 grid, with no number box beside it", () => {
    const grid = corpus.filter((p) => p.mcq);
    const key = grid.map((p) => {
      const got = problemChoices(p.id, p.contest, p.statement, p.answer, p.mcq);
      expect(got?.choices, p.id).toHaveLength(4);
      expect(p.numeric ?? p.numericParts, p.id).toBeNull();
      return [p.id, got!.correct === null ? null : "abcd"[got!.correct]];
    });
    expect(Object.fromEntries(key)).toEqual({
      "ioaajr-22-01-1": "a",
      "ioaajr-22-01-2": "d",
      // No option matches the question, so there is no verdict.
      "ioaajr-22-01-3": null,
      "ioaajr-22-01-4": "a",
      "ioaajr-22-01-5": "b",
      "ioaajr-22-01-6": "a",
      "ioaajr-22-01-7": "a",
      "ioaajr-22-01-8": "c",
      "ioaajr-22-01-9": "b",
      "ioaajr-22-01-10": "a",
    });
  });

  it("shows choices for no other non-grilă problem in the whole bank", () => {
    expect(corpus.length).toBeGreaterThan(1000);
    const wrong = corpus
      .filter((p) => !isGrilaId(p.id) && !p.id.startsWith("ioaajr-22-01-"))
      .filter(
        (p) =>
          problemChoices(p.id, p.contest, p.statement, p.answer, p.mcq) ||
          problemChoices(p.id, p.contest, p.statementRo, p.answer, p.mcq),
      )
      .map((p) => p.id);
    expect(wrong).toEqual([]);
  });

  it("keeps most grile interactive", () => {
    const grile = corpus.filter((p) => isGrilaId(p.id));
    const split = grile.filter((p) => problemChoices(p.id, p.contest, p.statement, p.answer));
    expect(grile.length).toBeGreaterThan(800);
    // Known misses are data issues (3, 5 or 6 options, choices only in a figure).
    expect(grile.length - split.length).toBeLessThanOrEqual(6);
  });
});
