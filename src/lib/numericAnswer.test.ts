import { describe, expect, it, vi } from "vitest";
import {
  checkNumericAnswer,
  extractNumericAnswer,
  parseNumericInput,
  resolveNumericAnswer,
  withinTolerance,
} from "./numericAnswer";
import { parseProblem } from "./problemParse";
import { problemChoices } from "./quizChoices";

/** The value read, or the reason there is none. */
function read(input: string, unit: string | null = null) {
  const parsed = parseNumericInput(input, unit);
  return parsed.ok ? parsed.value : parsed.reason;
}

function expectValues(cases: [string, number][], unit: string | null = null) {
  for (const [input, value] of cases) {
    const got = read(input, unit);
    expect(typeof got, `${input} → ${got}`).toBe("number");
    expect(Math.abs((got as number) / value - 1), `${input} → ${got}`).toBeLessThan(1e-12);
  }
}

describe("parseNumericInput", () => {
  it("reads decimals, signs and thousands separators", () => {
    expectValues([
      ["42", 42],
      ["0.5", 0.5],
      [".5", 0.5],
      ["3.", 3],
      ["3.14", 3.14],
      ["3,14", 3.14],
      ["0,5", 0.5],
      ["-1,505", -1.505],
      ["−1.5", -1.5],
      ["- 1.5", -1.5],
      ["+1.5", 1.5],
      ["1,234.5", 1234.5],
      ["1.234,5", 1234.5],
      ["1.234.567", 1234567],
      ["1,234,567", 1234567],
      ["59 703", 59703],
      ["100 000", 100000],
      ["100\u00a0000", 100000],
      ["100\u2009000", 100000],
      ["100\u202f000", 100000],
      ["1 234,5", 1234.5],
      ["1'000", 1000],
    ]);
  });

  it("reads scientific notation in the ways students type it", () => {
    for (const input of [
      "3.7e-4",
      "3.7E-4",
      "3,7e-4",
      "3.7x10-4",
      "3.7X10^-4",
      "3.7 × 10^-4",
      "3.7×10^{-4}",
      "3.7*10**(-4)",
      "3.7 · 10^-4",
      "3.7×10⁻⁴",
      "3.7 × 10−4",
      "$3.7 \\times 10^{-4}$",
      "3.7 \\cdot 10^{-4}",
    ]) {
      expectValues([[input, 3.7e-4]]);
    }
    expectValues([
      ["1E11", 1e11],
      ["2.5e+3", 2500],
      ["10^5", 1e5],
      ["10^-4", 1e-4],
      ["10^{-4}", 1e-4],
      ["10⁵", 1e5],
      ["10⁻⁴", 1e-4],
      ["-10^3", -1000],
    ]);
  });

  it("strips dollars and a leading assignment", () => {
    expectValues([
      ["$3.2$", 3.2],
      ["$$3.2$$", 3.2],
      ["m = 4.63", 4.63],
      ["$m = 4.63$", 4.63],
      ["m = $4.63$", 4.63],
      ["R ≈ 12.5", 12.5],
      ["R_p=12.5", 12.5],
      ["T_{int} \\approx 121", 121],
      ["\\Delta m = 1.5", 1.5],
      ["Δt = 5", 5],
      ["≈ 0.10", 0.1],
    ]);
  });

  it("reads simple fractions and multiples of π", () => {
    expectValues([
      ["1/3", 1 / 3],
      ["-2/5", -0.4],
      ["3.5/2", 1.75],
      ["π", Math.PI],
      ["-π", -Math.PI],
      ["2π", 2 * Math.PI],
      ["2*pi", 2 * Math.PI],
      ["2 pi", 2 * Math.PI],
      ["2\\pi", 2 * Math.PI],
      ["π/2", Math.PI / 2],
      ["3π/4", (3 * Math.PI) / 4],
    ]);
  });

  it("rejects what it does not fully understand instead of cutting it off", () => {
    for (const input of [
      "5h 30min",
      "5h30min",
      "5h 3m",
      "2+3",
      "2-3",
      "2*3",
      "1/0",
      "1/0.0",
      "1/2/3",
      "1/3π",
      "π+1",
      "1.2.3",
      "1,23.4",
      "5 6",
      "59 70",
      "0 500",
      "1, 234",
      "12.5 - 13",
      "3.7x10",
      "3.7x104",
      "3.7×10^2.5",
      "10^2^3",
      "2^3",
      "10-4",
      "1e400",
      "1e-400",
      "NaN",
      "Infinity",
      "abc",
      "$3.2",
      "5$600$",
      "m = n = 3",
      "1".repeat(101),
    ]) {
      expect(read(input), input).toBe("invalid_format");
      // A unit on the page must not let them through either.
      expect(read(input, "h"), input).toBe("invalid_format");
    }
    expect(read("")).toBe("empty");
    expect(read("  \u00a0")).toBe("empty");
    expect(read("1.2abc")).toBe("unexpected_text");
    expect(read("2e")).toBe("unexpected_text");
    expect(read("4.63 mag")).toBe("unexpected_text");
  });

  it("accepts the expected unit however it is written", () => {
    for (const [input, value, unit] of [
      ["100 000 km", 100000, "km"],
      ["100 000 KM", 100000, "$\\text{ km}$"],
      ["100000km", 100000, "$\\text{ km}$"],
      ["$750 \\text{ Mpc}$", 750, "$\\text{ Mpc}$"],
      ["$0.462$ ms", 0.462, "ms"],
      ["4.2e4 M_sun", 42000, "$M_\\odot$"],
      ["4.2e4 $M_\\odot$", 42000, "$M_\\odot$"],
      ["4.2e4 M☉", 42000, "$M_{\\odot}$"],
      ["0.72 AU", 0.72, "$\\text{ A.U.}$"],
      ["38.4°", 38.4, "$^\\circ$"],
      ["38.4 deg", 38.4, "$^{\\circ}$"],
      ["33.7'", 33.7, "$^{\\prime}$"],
      ["0.58''/pixel", 0.58, "''  per pixel"],
      ["1.58^m", 1.58, "$^m$"],
      ["1.58 mag", 1.58, "$^{m}$"],
      ["84.82 %", 84.82, "%"],
      ["0.004\\%", 0.004, "$\\%$"],
      ["139.87 km s^-1", 139.87, "km/s"],
      ["139.87 km s⁻¹", 139.87, "km/s"],
      ["64 ani", 64, "$\\text{ years}$"],
      ["1.58 light-years", 1.58, "$\\text{ ly}$"],
      ["1/2 km", 0.5, "km"],
    ] as const) {
      expect(read(input, unit), input).toBe(value);
    }
    expect(parseNumericInput("96 km", "km")).toMatchObject({ value: 96, unit: "km" });
    expect(parseNumericInput("96", "km")).toMatchObject({ value: 96, unit: null });
  });

  it("reports another unit instead of ignoring it", () => {
    expect(read("1.8 km", "m")).toBe("unit_mismatch");
    expect(read("1.8 km", "$\\text{ m}$")).toBe("unit_mismatch");
    expect(read("5 m/s^2", "m/s")).toBe("unit_mismatch");
    expect(read("5 m^2", "m")).toBe("unit_mismatch");
    expect(read("5 s/km", "km/s")).toBe("unit_mismatch");
    expect(read("4 R_sun", "$M_\\odot$")).toBe("unit_mismatch");
    expect(read("1.2abc", "km")).toBe("unit_mismatch");
    expect(read("60 days", "$\\text{ sidereal days}$")).toBe("unit_mismatch");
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
  const check = (input: string, value: number, unit: string | null = null) => {
    const graded = checkNumericAnswer(input, { value, unit });
    return graded.result === "invalid" ? graded.reason : graded.result;
  };

  it("grades typed answers", () => {
    expect(check("1.25e9", 1.234e9)).toBe("correct");
    expect(check("2e9", 1.234e9)).toBe("incorrect");
    expect(check("3,7", 3.64)).toBe("correct");
    expect(check("hello", 3.64)).toBe("invalid_format");
    expect(check("1.8 km", 1800, "m")).toBe("unit_mismatch");
  });

  it("asks about a lone separator before 3 digits only when it matters", () => {
    expect(check("12.400", 12400)).toBe("ambiguous_separator");
    expect(check("12,400", 12400)).toBe("ambiguous_separator");
    expect(check("100,000 km", 1e5, "km")).toBe("ambiguous_separator");
    expect(check("-12.400", -12400)).toBe("ambiguous_separator");
    expect(check("12400", 12400)).toBe("correct");
    // The decimal reading is right.
    expect(check("1.500", 1.5)).toBe("correct");
    expect(check("-1,505", -1.505)).toBe("correct");
    // Neither reading is right.
    expect(check("1.500", 7)).toBe("incorrect");
    // Not thousands: a leading zero, or an exponent.
    expect(check("0.500", 500)).toBe("incorrect");
    expect(check("1.234e9", 1.234e12)).toBe("incorrect");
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

  it("warns about fields that have no effect", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const parse = (id: string, answer: string, fields: string) =>
      parseProblem(`---\ntitle: T\nanswer: ${answer}\n${fields}\n---\n## Problem\nx\n`, id).numeric;
    try {
      expect(parse("ioaa-19-90", "5 km", "numericAnswer: none")).toBeNull();
      expect(parse("ioaa-19-91", "a) 1, b) 2", "numericAnswer: 5\nnumericUnit: km")).toEqual({
        value: 5,
        unit: "km",
      });
      expect(parse("ioaa-19-92", "a) 1, b) 2", "")).toBeNull();
      expect(warn).not.toHaveBeenCalled();

      expect(parse("ioaa-19-93", "5 km", "numericAnswer: 5h 30min")).toBeNull();
      expect(warn).toHaveBeenCalledTimes(1);
      expect(warn.mock.lastCall?.[0]).toMatch(/ioaa-19-93.*numericAnswer "5h 30min"/);

      expect(parse("ioaa-19-94", "a) 1, b) 2", "numericUnit: km")).toBeNull();
      expect(warn).toHaveBeenCalledTimes(2);
      expect(warn.mock.lastCall?.[0]).toMatch(/ioaa-19-94.*numericUnit "km"/);

      expect(parse("ioaa-19-95", "5 km", "numericAnswer: none\nnumericUnit: pc")).toBeNull();
      expect(warn).toHaveBeenCalledTimes(3);
      // The same message again stays quiet.
      parse("ioaa-19-95", "5 km", "numericAnswer: none\nnumericUnit: pc");
      expect(warn).toHaveBeenCalledTimes(3);
    } finally {
      warn.mockRestore();
    }
  });

  it("leaves a grilă with a note after its letter without any verdict", () => {
    const [raw] = Object.values(
      import.meta.glob("../../content/problems/ojaa-22/ojaa-22-s1-g-08.md", {
        query: "?raw",
        import: "default",
        eager: true,
      }),
    ) as string[];
    const p = parseProblem(raw, "ojaa-22-s1-g-08", "ojaa-22/ojaa-22-s1-g-08.md");
    expect(p.answer).toMatch(/^b \(barem oficial/);
    expect(p.numeric).toBeNull();
    expect(problemChoices(p.id, p.contest, p.statement, p.answer)?.correct).toBeNull();
  });
});
