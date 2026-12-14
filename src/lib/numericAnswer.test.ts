import { describe, expect, it } from "vitest";
import {
  checkNumericAnswer,
  extractNumericAnswer,
  parseNumberCandidates,
  parseNumberInput,
  resolveNumericAnswer,
  withinTolerance,
} from "./numericAnswer";
import { parseProblem } from "./problemParse";

describe("parseNumberInput", () => {
  it("reads scientific notation", () => {
    expect(parseNumberInput("1.234e9")).toBe(1.234e9);
    expect(parseNumberInput("1.234E9")).toBe(1.234e9);
    expect(parseNumberInput("-4.5e-3")).toBeCloseTo(-4.5e-3, 15);
    expect(parseNumberInput("+2e+3")).toBe(2000);
    expect(parseNumberInput("6.02e23")).toBeCloseTo(6.02e23, -10);
  });

  it("reads × 10^n forms", () => {
    expect(parseNumberInput("1.2 × 10^9")).toBeCloseTo(1.2e9, 0);
    expect(parseNumberInput("1.2x10^-3")).toBeCloseTo(1.2e-3, 15);
    expect(parseNumberInput("1.2*10**9")).toBeCloseTo(1.2e9, 0);
    expect(parseNumberInput("4,2 · 10^{4}")).toBeCloseTo(4.2e4, 6);
    expect(parseNumberInput("10^-4")).toBeCloseTo(1e-4, 15);
  });

  it("reads plain decimals with a dot or a comma", () => {
    expect(parseNumberInput("0.5")).toBe(0.5);
    expect(parseNumberInput(".5")).toBe(0.5);
    expect(parseNumberInput("3,64")).toBe(3.64);
    expect(parseNumberInput("-1,505")).toBe(-1.505);
    expect(parseNumberInput("42")).toBe(42);
    expect(parseNumberInput("−3.5")).toBe(-3.5); // Unicode minus
  });

  it("reads thousands separators", () => {
    expect(parseNumberInput("1,234.5")).toBe(1234.5);
    expect(parseNumberInput("1.234,5")).toBe(1234.5);
    expect(parseNumberInput("1,234,567")).toBe(1234567);
    expect(parseNumberInput("1'000")).toBe(1000);
  });

  it("strips trailing units and leading ≈", () => {
    expect(parseNumberInput("96 km")).toBe(96);
    expect(parseNumberInput("4.2e4 M_sun")).toBe(42000);
    expect(parseNumberInput("  750Mpc ")).toBe(750);
    expect(parseNumberInput("≈ 0.10")).toBe(0.1);
    expect(parseNumberInput("12.5%")).toBe(12.5);
  });

  it("rejects text that is not one number", () => {
    expect(parseNumberInput("")).toBeNull();
    expect(parseNumberInput("abc")).toBeNull();
    expect(parseNumberInput("1.2.3")).toBeNull();
    expect(parseNumberInput("5 6")).toBeNull();
    expect(parseNumberInput("1e400")).toBeNull();
  });
});

describe("parseNumberCandidates", () => {
  it("tries both readings of an ambiguous comma", () => {
    expect(parseNumberCandidates("1,500")).toEqual([1.5, 1500]);
    expect(parseNumberCandidates("100,000 km")).toEqual([100, 100000]);
    expect(parseNumberCandidates("3,64")).toEqual([3.64]);
    expect(parseNumberCandidates("nope")).toEqual([]);
  });
});

describe("withinTolerance (10%)", () => {
  it("accepts the boundary and rejects just outside it", () => {
    expect(withinTolerance(110, 100)).toBe(true);
    expect(withinTolerance(90, 100)).toBe(true);
    expect(withinTolerance(110.01, 100)).toBe(false);
    expect(withinTolerance(89.99, 100)).toBe(false);
    // Floating point: 1.1 − 1 is a hair over 0.1.
    expect(withinTolerance(1.1, 1)).toBe(true);
    expect(withinTolerance(0.9, 1)).toBe(true);
  });

  it("is relative, also for tiny, huge and negative values", () => {
    expect(withinTolerance(1.3e9, 1.234e9)).toBe(true);
    expect(withinTolerance(1.4e9, 1.234e9)).toBe(false);
    expect(withinTolerance(-4.9e-3, -4.5e-3)).toBe(true);
    expect(withinTolerance(-5.0e-3, -4.5e-3)).toBe(false);
    expect(withinTolerance(4.5e-3, -4.5e-3)).toBe(false);
  });

  it("handles an expected value of 0 safely", () => {
    expect(withinTolerance(0, 0)).toBe(true);
    expect(withinTolerance(-0, 0)).toBe(true);
    expect(withinTolerance(0.001, 0)).toBe(false);
    expect(withinTolerance(Number.NaN, 1)).toBe(false);
    expect(withinTolerance(1, Number.POSITIVE_INFINITY)).toBe(false);
  });
});

describe("checkNumericAnswer", () => {
  it("grades typed answers", () => {
    expect(checkNumericAnswer("1.25e9", 1.234e9)).toBe("correct");
    expect(checkNumericAnswer("2e9", 1.234e9)).toBe("incorrect");
    expect(checkNumericAnswer("100,000", 1e5)).toBe("correct");
    expect(checkNumericAnswer("3,7", 3.64)).toBe("correct");
    expect(checkNumericAnswer("hello", 3.64)).toBe("invalid");
  });
});

describe("extractNumericAnswer", () => {
  it("finds one value with its unit", () => {
    expect(extractNumericAnswer("$750 \\text{ Mpc}$")).toEqual({
      value: 750,
      unit: "$\\text{ Mpc}$",
    });
    expect(extractNumericAnswer("$w \\approx 37.44 \\text{ km}$")?.value).toBe(37.44);
    expect(extractNumericAnswer("$4.2 \\times 10^4 M_{\\odot}$")).toEqual({
      value: 42000,
      unit: "$M_{\\odot}$",
    });
    expect(extractNumericAnswer("$R_p / R_\\star \\approx 0.10$")).toEqual({
      value: 0.1,
      unit: null,
    });
    expect(extractNumericAnswer("$\\approx 10^{-4}$")?.value).toBeCloseTo(1e-4, 15);
    expect(extractNumericAnswer("96 km")).toEqual({ value: 96, unit: "km" });
    expect(extractNumericAnswer("$-1.5 \\text{ mag}$")?.value).toBe(-1.5);
  });

  it("reads commas by language", () => {
    expect(extractNumericAnswer("3,64", { decimalComma: true })?.value).toBe(3.64);
    expect(extractNumericAnswer("$m \\approx 1{,}58^m$")?.value).toBe(1.58);
    expect(extractNumericAnswer("$15,625 \\cdot 10^{16}\\text{ m}$", { decimalComma: true })
      ?.value).toBeCloseTo(1.5625e17, -5);
    expect(extractNumericAnswer("$\\approx 100,000$")?.value).toBe(100000);
  });

  it("skips anything that is not a single number", () => {
    for (const answer of [
      "a",
      "c",
      "Yes",
      "$\\text{See Table}$",
      "a) 3,9 b) 2,5",
      "13^h 13^m 55,8^s",
      "$H = 02^h 08^m, z = 24^{\\circ} 33'$",
      "$M_{cep} = -2.5 \\log k - \\frac{10}{3} \\log P$",
      "$v = 2\\sqrt{GM/R}$",
      "$R_1 = 0.84 R_{\\odot}, R_2 = 0.61 R_{\\odot}$",
      "2nd February",
      "",
    ]) {
      expect(extractNumericAnswer(answer), answer).toBeNull();
    }
  });
});

describe("resolveNumericAnswer and the parser", () => {
  it("prefers the numericAnswer field and can turn the checker off", () => {
    expect(resolveNumericAnswer("1.234e9", "km", "a) 1, b) 2")).toEqual({
      value: 1.234e9,
      unit: "km",
    });
    expect(resolveNumericAnswer("5", "M_\\odot", null)?.unit).toBe("$M_\\odot$");
    expect(resolveNumericAnswer("none", undefined, "$750 \\text{ Mpc}$")).toBeNull();
  });

  it("is set by parseProblem", () => {
    const raw = `---
title: T
answer: $750 \\text{ Mpc}$
---
## Problem
x
`;
    expect(parseProblem(raw, "ioaa-19-01", "ioaa-19/ioaa-19-01.md").numeric?.value).toBe(750);
    const off = raw.replace("---\n##", "numericAnswer: none\n---\n##");
    expect(parseProblem(off, "ioaa-19-01", "ioaa-19/ioaa-19-01.md").numeric).toBeNull();
  });
});
