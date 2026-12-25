import { describe, expect, it, vi } from "vitest";
import {
  checkNumericAnswer,
  checkNumericParts,
  extractNumericAnswer,
  numericCheckInfo,
  parseNumericInput,
  resolveNumericAnswer,
  resolveNumericParts,
  withinTolerance,
  type NumericAnswer,
  type NumericRules,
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
    // Hours and minutes need a box that asks for a time.
    for (const input of ["5h 30min", "5h30min", "5h 3m"]) {
      expect(read(input), input).toBe("invalid_format");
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

  it("reports a unit of another kind instead of ignoring it", () => {
    expect(read("1.8 km", "s")).toBe("unit_mismatch");
    expect(read("1.8 s", "$\\text{ km}$")).toBe("unit_mismatch");
    expect(read("5 kg", "K")).toBe("unit_mismatch");
    expect(read("5 rad", "Hz")).toBe("unit_mismatch");
    expect(read("5 %", "km")).toBe("unit_mismatch");
    expect(read("5 km", "%")).toBe("unit_mismatch");
    expect(read("5 km", "mag")).toBe("unit_mismatch");
    expect(read("5 m/s^2", "m/s")).toBe("unit_mismatch");
    expect(read("5 m^2", "m")).toBe("unit_mismatch");
    expect(read("5 s/km", "km/s")).toBe("unit_mismatch");
    expect(read("4 R_sun", "$M_\\odot$")).toBe("unit_mismatch");
    expect(read("1.2abc", "km")).toBe("unit_mismatch");
    expect(read("60 days", "$\\text{ sidereal days}$")).toBe("unit_mismatch");
  });
});

describe("unit conversion", () => {
  /** One typed value read in the unit asked for. */
  const expectConverted = (cases: [string, string, number][]) => {
    for (const [input, unit, value] of cases) {
      const got = read(input, unit);
      expect(typeof got, `${input} in ${unit} → ${got}`).toBe("number");
      expect(Math.abs((got as number) / value - 1), `${input} in ${unit} → ${got}`).toBeLessThan(
        1e-9,
      );
    }
  };

  it("converts between units of the same kind", () => {
    expectConverted([
      ["1.8 km", "m", 1800],
      ["1.8 km", "$\\text{ m}$", 1800],
      ["1000 mm", "m", 1],
      ["2 Mm", "km", 2000],
      ["1 AU", "km", 149597870.7],
      ["1 ua", "Gm", 149.5978707],
      ["1 ly", "m", 9.4607304725808e15],
      ["1 a.l.", "km", 9.4607304725808e12],
      ["1 pc", "$\\text{ ly}$", 3.261563777],
      ["1 Mpc", "kpc", 1000],
      ["1 R_sun", "km", 695700],
      ["1 R⊕", "$\\text{ km}$", 6378.1],
      ["0.5 h", "min", 30],
      ["1.5 ore", "$\\text{ minutes}$", 90],
      ["250 ms", "s", 0.25],
      ["365.25 zile", "ani", 1],
      ["1 Gyr", "$\\text{ years}$", 1e9],
      ["1 M_sun", "kg", 1.98841e30],
      ["2 t", "kg", 2000],
      ["1 M☉", "$M_\\oplus$", 1.98841e30 / 5.97217e24],
      ["60 arcmin", "deg", 1],
      ["60'", "$^\\circ$", 1],
      ["3600''", "°", 1],
      ["500 mas", "arcsec", 0.5],
      ["π rad", "$^\\circ$", 180],
      ["1 km/s", "m/s", 1000],
      ["1 km s^-1", "$\\text{ m s}^{-1}$", 1000],
      ["36 km/h", "m/s", 10],
      ["1 kPa", "Pa", 1000],
      ["1 keV", "J", 1.602176634e-16],
      ["1 L☉", "W", 3.828e26],
      ["1 GHz", "MHz", 1000],
      ["5 mK", "K", 0.005],
      ["1 Jy", "mJy", 1000],
      ["1 g/cm^3", "kg/m^3", 1000],
      ["1 mbar", "Pa", 100],
      ["1 bar", "Pa", 1e5],
      ["1 kbar", "Pa", 1e8],
      ["1.6e11 Pa", "Mbar", 1.6],
      ["1.6 Mbar", "Pa", 1.6e11],
      ["160 GPa", "Mbar", 1.6],
      ["1 Gbar", "Pa", 1e14],
    ]);
  });

  it("keeps SI prefixes case-sensitive", () => {
    for (const [small, big] of [
      ["mm", "Mm"],
      ["ms", "Ms"],
      ["mW", "MW"],
      ["mHz", "MHz"],
      ["mK", "MK"],
      ["mJy", "MJy"],
      ["mPa", "MPa"],
      ["mbar", "Mbar"],
      ["mpc", "Mpc"],
    ]) {
      expectConverted([[`1 ${small}`, big, 1e-9]]);
      const typed = checkNumericAnswer(`1 ${small}`, { value: 1, unit: big });
      // Not graded as wrong: the unit asked for is shown again.
      expect(typed, small).toEqual({ result: "invalid", reason: "unit_mismatch" });
      expect(checkNumericAnswer(`5 ${small}`, { value: 1, unit: big }).result).toBe("incorrect");
      expect(checkNumericAnswer(`1e9 ${small}`, { value: 1, unit: big }).result).toBe("correct");
    }
    // All capitals: mPa or MPa? Not guessed.
    expect(read("1 MPA", "MPa")).toBe("unit_mismatch");
    expect(read("1 MBAR", "Mbar")).toBe("unit_mismatch");
    expect(read("1 MHZ", "MHz")).toBe("unit_mismatch");
    expect(read("1 MM", "mm")).toBe("unit_mismatch");
    expect(read("1 MPC", "Mpc")).toBe("unit_mismatch");
    expect(read("1 MS", "s")).toBe("unit_mismatch");
  });

  it("reads words in any case, and a miscased symbol that has one meaning", () => {
    expectConverted([
      ["2 Years", "years", 2],
      ["2 ANI", "years", 2],
      ["2 Hours", "h", 2],
      ["2 KM", "km", 2],
      ["2 hz", "Hz", 2],
      ["2 pa", "Pa", 2],
      ["2 au", "$\\text{ AU}$", 2],
    ]);
  });

  it("converts ångströms, ergs and months", () => {
    expectConverted([
      ["93548 Å", "$\\mu\\text{m}$", 9.3548],
      ["5000 \u212b", "nm", 500],
      ["5000 A\u030a", "nm", 500],
      ["5000 \\AA", "nm", 500],
      ["5000 angstrom", "nm", 500],
      ["656 nm", "Å", 6560],
      ["1e7 erg", "J", 1],
      ["3.828e33 erg/s", "$L_\\odot$", 1],
      ["1000 erg/s/cm^2", "W/m^2", 1],
      ["1 J", "erg", 1e7],
      // A month is a twelfth of a Julian year: 30.4375 days.
      ["6 months", "years", 0.5],
      ["6 luni", "ani", 0.5],
      ["1 lună", "zile", 30.4375],
      ["1 yr", "months", 12],
    ]);
    expect(read("5 Å", "s")).toBe("unit_mismatch");
    expect(read("5 A", "nm")).toBe("unit_mismatch");
    expect(read("5 erg", "W")).toBe("unit_mismatch");
    expect(read("6 months", "km")).toBe("unit_mismatch");
    expect(read("6 months", "$\\text{ sidereal days}$")).toBe("unit_mismatch");
  });

  it("converts fluxes, surface densities and dotted A.U.", () => {
    for (const unit of ["$\\text{m}^{-2}\\text{s}^{-1}$", "$\\text{m}^{-2} \\text{s}^{-1}$", "1/m^2/s"]) {
      if (unit !== "1/m^2/s") expectConverted([["6.4e10 cm^-2 s^-1", unit, 6.4e14]]);
      expect(read("6.4e10 cm^-2", unit)).toBe("unit_mismatch");
      expect(read("6.4e10 cm^-3 s^-1", unit)).toBe("unit_mismatch");
    }
    expectConverted([
      ["6.4e10 cm⁻² s⁻¹", "$\\text{m}^{-2}\\text{s}^{-1}$", 6.4e14],
      ["5 g/cm^2", "kg/m^2", 50],
      ["5 kg/m²", "$\\text{kg/m}^2$", 5],
      ["5 L☉/pc²", "$L_\\odot/\\text{kpc}^2$", 5e6],
      ["5 M_sun yr^-1 kpc^-2", "$M_\\odot/\\text{yr}/\\text{kpc}^2$", 5],
      ["5 M☉/an/kpc²", "$M_\\odot\\,\\text{yr}^{-1}\\,\\text{kpc}^{-2}$", 5],
      ["5 AU/rad", "au/rad", 5],
      ["1 pc/rad", "au/rad", 648000 / Math.PI],
      ["3.1 A.U.^2/year", "$\\text{AU}^2/\\text{yr}$", 3.1],
      ["3.1 U.A.²/an", "$\\text{AU}^2/\\text{yr}$", 3.1],
    ]);
    expect(read("5 kg/m^3", "kg/m^2")).toBe("unit_mismatch");
    expect(read("5 L☉/kpc³", "$L_\\odot/\\text{kpc}^2$")).toBe("unit_mismatch");
    expect(read("5 M☉/kpc²", "$M_\\odot/\\text{yr}/\\text{kpc}^2$")).toBe("unit_mismatch");
    expect(read("5 AU", "au/rad")).toBe("unit_mismatch");
    expect(read("3.1 A.U./year", "$\\text{AU}^2/\\text{yr}$")).toBe("unit_mismatch");
  });

  it("shifts between °C and K, for a temperature on its own", () => {
    expectConverted([
      ["17 °C", "K", 290.15],
      ["-18,34 °C", "K", 254.81],
      ["17 ^\\circ C", "$\\text{ K}$", 290.15],
      ["17 deg C", "K", 290.15],
      ["17 grade Celsius", "K", 290.15],
      ["290.15 K", "°C", 17],
      ["0.29015 kK", "°C", 17],
      ["1 MK", "°C", 1e6 - 273.15],
      ["17 °C", "°C", 17],
      ["17 celsius", "°C", 17],
      // Per kilometre or per watt, a degree is a kelvin.
      ["6.5 °C/km", "K/km", 6.5],
      ["6.5 K/km", "°C/km", 6.5],
    ]);
    expect(read("0 °C", "K")).toBe(273.15);
    expect(read("17 °F", "K")).toBe("unit_mismatch");
    expect(read("17 °", "K")).toBe("unit_mismatch");
    expect(read("17 C", "K")).toBe("unit_mismatch");
    expect(read("5 C/kg", "°C/kg")).toBe("unit_mismatch");

    const check = (input: string, box: NumericAnswer) => checkNumericAnswer(input, box).result;
    const kelvin = { value: 290, unit: "K", tolerance: 0.01 };
    expect(check("17 °C", kelvin)).toBe("correct");
    expect(check("290 °C", kelvin)).toBe("incorrect");
    // The tolerance is that of the box, also close to 0 °C.
    const celsius = { value: 0.5, unit: "°C", toleranceAbs: 1 };
    expect(check("273.15 K", celsius)).toBe("correct");
    expect(check("272 K", celsius)).toBe("incorrect");
    expect(check("0.5 K", celsius)).toBe("incorrect");
  });

  it("does not shift a temperature change", () => {
    const change = { value: 82, unit: "K", toleranceAbs: 1.2, acceptAbs: true };
    expect(checkNumericAnswer("82 °C", change).result).toBe("correct");
    expect(checkNumericAnswer("-82 °C", change).result).toBe("correct");
    expect(checkNumericAnswer("-191.15 °C", change).result).toBe("incorrect");
    expect(checkNumericAnswer("355 K", change).result).toBe("incorrect");
  });

  it("does not convert sidereal days, magnitudes or unknown units", () => {
    expect(read("183 days", "$\\text{ sidereal days}$")).toBe("unit_mismatch");
    expect(read("183.5 sidereal days", "$\\text{ sidereal days}$")).toBe(183.5);
    expect(read("183.5 zile siderale", "$\\text{ sidereal days}$")).toBe(183.5);
    expect(read("183.5 sidereal days", "days")).toBe("unit_mismatch");
    expect(read("1.5 m", "mag")).toBe(1.5);
    expect(read("1.5 mag", "m")).toBe("unit_mismatch");
    expect(read("170 msh", "$\\text{ msh}$")).toBe(170);
    expect(read("170 stadia", "m")).toBe("unit_mismatch");
  });

  it("reads the subscript of M_J and M_S", () => {
    expect(read("0.35 M_J", "$M_J$")).toBe(0.35);
    expect(read("0.35 MJ", "$M_J$")).toBe(0.35);
    expect(read("0.35 kJ", "$M_J$")).toBe("unit_mismatch");
    expect(read("0.35 M_J", "J")).toBe("unit_mismatch");
    expectConverted([["2 M_sun", "$M_S$", 2]]);
  });

  it("converts a percentage only when a % is written somewhere", () => {
    const check = (input: string, value: number, unit: string | null) =>
      checkNumericAnswer(input, { value, unit, tolerance: 0.02 });
    expect(check("84.8%", 0.848, null).result).toBe("correct");
    expect(check("84.8 \\%", 0.848, null).result).toBe("correct");
    expect(check("0.848", 0.848, null).result).toBe("correct");
    expect(check("84.8", 0.848, null).result).toBe("incorrect");
    expect(check("0.848%", 0.848, null).result).toBe("incorrect");

    expect(check("84.8%", 84.8, "%").result).toBe("correct");
    expect(check("84.8", 84.8, "%").result).toBe("correct");
    expect(check("0.848", 84.8, "%").result).toBe("correct");
    expect(check("0.848%", 84.8, "%").result).toBe("incorrect");
    expect(check("8480", 84.8, "%").result).toBe("incorrect");
    // Any other text on a box without a unit is still reported.
    expect(check("0.848 km", 0.848, null)).toEqual({
      result: "invalid",
      reason: "unexpected_text",
    });
  });
});

describe("other ways to type a number", () => {
  it("reads hours, minutes and seconds where a time is asked", () => {
    for (const [input, unit, value] of [
      ["5h 30min", "h", 5.5],
      ["5h30min", "ore", 5.5],
      ["5 ore 30 minute", "h", 5.5],
      ["4h 21m 7.2s", "h", 4 + 21 / 60 + 7.2 / 3600],
      ["4^h 21^m 7,2^s", "h", 4 + 21 / 60 + 7.2 / 3600],
      ["$4^{h} 21^{m}$", "h", 4.35],
      ["t = 3 min 20 s", "s", 200],
      ["2d 12h", "days", 2.5],
      ["2 zile 12 ore", "h", 60],
      ["5h 12s", "s", 18012],
      ["-1h 30m", "h", -1.5],
      ["0h 50m 52s", "min", 50 + 52 / 60],
    ] as const) {
      expect(read(input, unit), input).toBeCloseTo(value, 9);
    }
  });

  it("reads degrees, minutes and seconds where an angle is asked", () => {
    for (const [input, unit, value] of [
      ["4° 1'", "°", 4 + 1 / 60],
      ["21° 30' 15.9''", "$^\\circ$", 21 + 30 / 60 + 15.9 / 3600],
      ["21°30′15,9″", "°", 21 + 30 / 60 + 15.9 / 3600],
      ["21^\\circ 30^\\prime 15^{\\prime\\prime}", "°", 21 + 30 / 60 + 15 / 3600],
      ['-16° 42\' 0"', "°", -16.7],
      ["4 deg 30 arcmin", "°", 4.5],
      ["39' 39''", "arcsec", 2379],
      ["1° 30'", "rad", Math.PI / 120],
    ] as const) {
      expect(read(input, unit), input).toBeCloseTo(value, 9);
    }
    // An apostrophe that groups thousands stays one.
    expect(read("1'000''", "arcsec")).toBe(1000);
  });

  it("does not guess at an incomplete or impossible one", () => {
    for (const input of ["5h 30", "5h 75min", "5.5h 30min", "5h 30min 61s", "30min 5h", "1d 25h", "5h 5h"]) {
      expect(read(input, "h"), input).toBe("invalid_format");
    }
    for (const input of ["4° 30", "4° 75'", "4.5° 30'", "4° 30' W"]) {
      expect(read(input, "°"), input).toBe("invalid_format");
    }
    // 15° make an hour, but that is for the visitor to say.
    expect(read("5h 30min", "°")).toBe("unit_mismatch");
    expect(read("4° 30'", "h")).toBe("unit_mismatch");
    expect(read("4° 30'", "°/h")).toBe("unit_mismatch");
    expect(read("5h 30min", "$\\text{ sidereal days}$")).toBe("unit_mismatch");
    expect(read("4° 30'")).toBe("invalid_format");
    const box = { value: 4.25, unit: "h", tolerance: 0.01 };
    expect(checkNumericAnswer("4h 15min", box).result).toBe("correct");
    expect(checkNumericAnswer("4h 25min", box).result).toBe("incorrect");
  });

  it("reads number words before a unit, except the ambiguous bilion", () => {
    for (const [input, unit, value] of [
      ["27 milioane ani", "ani", 27e6],
      ["27 de milioane de ani", "ani", 27e6],
      ["1 milion de ani", "ani", 1e6],
      ["27 million years", "Myr", 27],
      ["13,8 miliarde de ani", "Gyr", 13.8],
      ["13.8 billion years", "Gyr", 13.8],
      ["80 mii de ani", "ani", 8e4],
      ["27 milioane", "ani", 27e6],
      ["27 milioane", null, 27e6],
      ["1/2 million km", "km", 5e5],
      ["30 de zile", "zile", 30],
    ] as const) {
      expect(read(input, unit), input).toBeCloseTo(value, 6);
    }
    expect(read("8,6 bilioane de ani", "ani")).toBe("unit_mismatch");
    expect(read("27 milioane km", "ani")).toBe("unit_mismatch");
    expect(read("2e7 million", "km")).toBe("unit_mismatch");
    expect(read("27 mil", "ani")).toBe("unit_mismatch");
    const box = { value: 27e6, unit: "ani", tolerance: 0.03 };
    expect(checkNumericAnswer("27 mii de ani", box).result).toBe("incorrect");
    expect(checkNumericAnswer("27 ani", box).result).toBe("incorrect");
  });

  it("reads square roots", () => {
    expectValues([
      ["1/sqrt(2)", Math.SQRT1_2],
      ["1/\\sqrt{2}", Math.SQRT1_2],
      ["1/√2", Math.SQRT1_2],
      ["-1/√(2)", -Math.SQRT1_2],
      ["sqrt(3)/2", Math.sqrt(3) / 2],
      ["√2", Math.SQRT2],
      ["2√3", 2 * Math.sqrt(3)],
      ["2*sqrt(3)", 2 * Math.sqrt(3)],
      ["sqrt(2,5)", Math.sqrt(2.5)],
    ]);
    expect(read("1/sqrt(2) km", "m")).toBeCloseTo(707.10678, 4);
    for (const input of ["sqrt(-2)", "sqrt(1+1)", "sqrt(2", "sqrt 2", "1/2√3", "sqrt(2)+1", "1/sqrt(0)", "√2π", "cbrt(2)"]) {
      expect(read(input), input).toBe("invalid_format");
    }
  });

  it("reads 36x and a year's CE on a box without a unit", () => {
    expectValues([
      ["36x", 36],
      ["36 ×", 36],
      ["36X", 36],
      ["36 times", 36],
      ["36 de ori", 36],
      ["1942 CE", 1942],
      ["331 AD", 331],
      ["331 e.n.", 331],
      ["331 d.Hr.", 331],
    ]);
    expect(read("36x", "m")).toBe("unit_mismatch");
    expect(read("36xy")).toBe("unexpected_text");
    // −331, −330 or 331? Not guessed, and never graded as the year 331 CE.
    for (const input of ["331 BCE", "331 BC", "331 î.Hr."]) {
      expect(checkNumericAnswer(input, { value: 331, unit: null }), input).toEqual({
        result: "invalid",
        reason: "unexpected_text",
      });
    }
  });

  it("reads a unit in brackets, and answers odd words with a hint", () => {
    expect(read("5 (km)", "km")).toBe(5);
    expect(read("5 [km/s]", "km/s")).toBe(5);
    expect(read("5 (m)", "km")).toBe(0.005);
    expect(read("5 J/(kg K)", "$\\text{J}/\\text{kg}/\\text{K}$")).toBe(5);
    expect(read("5 J/(kg·K)", "J kg^-1 K^-1")).toBe(5);
    expect(read("5 J/(kg K)", "J/kg")).toBe("unit_mismatch");
    for (const [input, unit, reason] of [
      ["120 stars", null, "unexpected_text"],
      ["120 (stars)", null, "unexpected_text"],
      ["120 stars (approx.)", null, "unexpected_text"],
      ["120 stele", null, "unexpected_text"],
      ["120 (km)", null, "unexpected_text"],
      ["6.4e14 neutrinos", "$\\text{m}^{-2}\\text{s}^{-1}$", "unit_mismatch"],
      ["5 (kg)", "km", "unit_mismatch"],
      ["5 km (approx.)", "km", "unit_mismatch"],
      ["5 (km", "km", "unit_mismatch"],
    ] as const) {
      // The right number, but the text after it is never graded as wrong.
      const value = Number.parseFloat(input);
      expect(checkNumericAnswer(input, { value, unit }), input).toEqual({ result: "invalid", reason });
    }
    for (const input of ["5 (3)", "2(π+1)", "12 sin(30)", "5 ()3"]) {
      expect(read(input, "km"), input).toBe("invalid_format");
    }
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
    expect(check("1.8 km", 1800, "m")).toBe("correct");
    expect(check("1.8 km", 18, "m")).toBe("incorrect");
    expect(check("1.8 kg", 1800, "m")).toBe("unit_mismatch");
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

describe("tolerance rules", () => {
  const check = (input: string, value: number, rules: NumericRules, unit: string | null = null) =>
    checkNumericAnswer(input, { value, unit, ...rules }).result;

  it("uses a relative tolerance", () => {
    expect(check("102", 100, { tolerance: 0.02 })).toBe("correct");
    expect(check("102.1", 100, { tolerance: 0.02 })).toBe("incorrect");
    expect(check("150", 100, { tolerance: 0.5 })).toBe("correct");
    expect(check("100", 100, { tolerance: 0 })).toBe("correct");
    expect(check("100.001", 100, { tolerance: 0 })).toBe("incorrect");
  });

  it("uses an absolute tolerance in the target's unit", () => {
    // Floating point: −1.5 + 0.1 is a hair off −1.4.
    expect(check("-1.4", -1.5, { toleranceAbs: 0.1 })).toBe("correct");
    expect(check("-1.6", -1.5, { toleranceAbs: 0.1 })).toBe("correct");
    expect(check("-1.39", -1.5, { toleranceAbs: 0.1 })).toBe("incorrect");
    expect(check("0.05", 0, { toleranceAbs: 0.1 })).toBe("correct");
    expect(check("12'", 0, { toleranceAbs: 0.2 }, "$^\\circ$")).toBe("correct");
    expect(check("13'", 0, { toleranceAbs: 0.2 }, "$^\\circ$")).toBe("incorrect");
  });

  it("uses a range, ends included", () => {
    const range: [number, number] = [1e14, 5e14];
    for (const input of ["1e14", "2e14", "5e14"]) {
      expect(check(input, 2e14, { range }), input).toBe("correct");
    }
    expect(check("0.99e14", 2e14, { range })).toBe("incorrect");
    expect(check("5.01e14", 2e14, { range })).toBe("incorrect");
    expect(check("3.9e44 kg", 2e14, { range }, "$M_\\odot$")).toBe("correct");
  });

  it("ignores the sign only when asked to", () => {
    expect(check("1.505", -1.505, {})).toBe("incorrect");
    expect(check("-1.505", 1.505, {})).toBe("incorrect");
    for (const input of ["1.505", "-1.505", "1,5"]) {
      expect(check(input, -1.505, { acceptAbs: true }), input).toBe("correct");
      expect(check(input, 1.505, { acceptAbs: true, toleranceAbs: 0.1 }), input).toBe("correct");
      expect(check(input, 1.505, { acceptAbs: true, range: [1, 2] }), input).toBe("correct");
    }
    expect(check("-3", 1.505, { acceptAbs: true })).toBe("incorrect");
  });

  it("asks about a thousands separator within these rules too", () => {
    expect(checkNumericAnswer("1.786", { value: 1786, unit: "m", range: [1300, 2600] })).toEqual({
      result: "invalid",
      reason: "ambiguous_separator",
    });
  });

  it("tells the page the tolerance, never the target or the range", () => {
    expect(numericCheckInfo({ value: 7.77, unit: "km" })).toEqual({
      unit: "km",
      tolerance: 0.1,
      toleranceAbs: null,
      acceptAbs: false,
    });
    const ranged: NumericAnswer = { value: 7.77, unit: null, range: [6.66, 8.88], acceptAbs: true };
    expect(numericCheckInfo(ranged)).toEqual({
      unit: null,
      tolerance: null,
      toleranceAbs: null,
      acceptAbs: true,
    });
  });
});

describe("numericParts", () => {
  const parts = resolveNumericParts(
    `[{"label":"a)","value":5,"unit":"km"},
      {"label":{"en":"speed","ro":"viteza"},"value":-1.5,"unit":"M_\\\\odot","toleranceAbs":0.1},
      {"label":"$T$","value":300,"range":[200,400]},
      {"label":"$A$","value":2,"tolerance":0.01,"acceptAbs":true}]`,
  )!;
  const grade = (...inputs: string[]) =>
    checkNumericParts(inputs, parts).map((r) => (r.result === "invalid" ? r.reason : r.result));

  it("reads labels, units and rules", () => {
    expect(parts).toEqual([
      { label: { en: "a)", ro: "a)" }, value: 5, unit: "km" },
      { label: { en: "speed", ro: "viteza" }, value: -1.5, unit: "$M_\\odot$", toleranceAbs: 0.1 },
      { label: { en: "$T$", ro: "$T$" }, value: 300, unit: null, range: [200, 400] },
      { label: { en: "$A$", ro: "$A$" }, value: 2, unit: null, tolerance: 0.01, acceptAbs: true },
    ]);
  });

  it("grades every part on its own", () => {
    expect(grade("5", "-1.5", "250", "-2")).toEqual(["correct", "correct", "correct", "correct"]);
    expect(grade("5", "1.5", "250", "2")).toEqual(["correct", "incorrect", "correct", "correct"]);
    expect(grade("5000 m", "-1.45", "401", "2.05")).toEqual([
      "correct",
      "correct",
      "incorrect",
      "incorrect",
    ]);
    expect(grade("5 kg", "5h 3m", "", "2 m")).toEqual([
      "unit_mismatch",
      "unit_mismatch",
      "empty",
      "unexpected_text",
    ]);
    expect(checkNumericParts(["12.400"], [{ ...parts[0], value: 12400 }])).toEqual([
      { result: "invalid", reason: "ambiguous_separator" },
    ]);
    expect(grade("5")).toEqual(["correct", "empty", "empty", "empty"]);
  });

  it("takes up to 20 parts", () => {
    const field = (n: number) =>
      JSON.stringify(Array.from({ length: n }, (_, i) => ({ label: `${i})`, value: i + 1 })));
    const warn = vi.fn();
    for (const n of [12, 13, 20]) {
      const list = resolveNumericParts(field(n), warn)!;
      expect(list).toHaveLength(n);
      const inputs = list.map((p) => String(p.value));
      expect(checkNumericParts(inputs, list).every((r) => r.result === "correct")).toBe(true);
    }
    expect(warn).not.toHaveBeenCalled();
    expect(resolveNumericParts(field(21), warn)).toBeNull();
    expect(warn.mock.lastCall?.[0]).toMatch(/more than 20 parts/);
  });

  it("rejects the whole field when any of it is wrong", () => {
    for (const [field, message] of [
      ["", /JSON/],
      ["[{label: 1}]", /JSON/],
      ["{}", /not a list/],
      ["[]", /at least one/],
      ["[5]", /entry 1 is not an object/],
      ['[{"value":5}]', /entry 1 needs a label/],
      ['[{"label":" ","value":5}]', /needs a label/],
      ['[{"label":{"en":"a"},"value":5}]', /needs a label/],
      ['[{"label":"a"}]', /needs a number/],
      ['[{"label":"a","value":"5"}]', /needs a number/],
      ['[{"label":"a","value":1e999}]', /needs a number/],
      ['[{"label":"a","value":5,"unit":3}]', /unit/],
      ['[{"label":"a","value":5,"tol":0.1}]', /unknown keys: tol/],
      ['[{"label":"a","value":5,"tolerance":-1}]', /tolerance -1/],
      ['[{"label":"a","value":5,"toleranceAbs":"0.1"}]', /toleranceAbs/],
      ['[{"label":"a","value":5,"range":[6,7]}]', /does not contain the answer 5/],
      ['[{"label":"a","value":5,"range":[7,1]}]', /not \[min, max\]/],
      ['[{"label":"a","value":5,"acceptAbs":"yes"}]', /acceptAbs/],
      ['[{"label":"a","value":5},{"label":"a","value":6}]', /entry 2 repeats the label "a"/],
      [
        '[{"label":{"en":"a","ro":"x"},"value":5},{"label":{"en":"b","ro":"x"},"value":6}]',
        /entry 2 repeats/,
      ],
    ] as const) {
      const warn = vi.fn();
      expect(resolveNumericParts(field, warn), field).toBeNull();
      expect(warn, field).toHaveBeenCalledTimes(1);
      expect(warn.mock.lastCall?.[0], field).toMatch(message);
    }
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

  /** Parses a problem with these fields; returns its checks and the warnings. */
  function parseFields(id: string, answer: string, ...fields: string[]) {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      const raw = `---\ntitle: T\nanswer: ${answer}\n${fields.join("\n")}\n---\n## Problem\nx\n`;
      const { numeric, numericParts } = parseProblem(raw, id);
      return { numeric, numericParts, warnings: warn.mock.calls.map(([text]) => String(text)) };
    } finally {
      warn.mockRestore();
    }
  }

  it("reads the tolerance fields next to an extracted or explicit answer", () => {
    const rules = (...fields: string[]) => {
      const { numeric, warnings } = parseFields("ioaa-19-80", "5 km", ...fields);
      expect(warnings, fields.join()).toEqual([]);
      return numeric;
    };
    const base = { value: 5, unit: "km" };
    expect(rules()).toEqual(base);
    expect(rules("numericTolerance: 0.02")).toEqual({ ...base, tolerance: 0.02 });
    expect(rules("numericToleranceAbs: 1e-1")).toEqual({ ...base, toleranceAbs: 0.1 });
    expect(rules("numericRange: [4, 6]")).toEqual({ ...base, range: [4, 6] });
    expect(rules('numericRange: "4..6.5"')).toEqual({ ...base, range: [4, 6.5] });
    expect(rules("numericAcceptAbs: true")).toEqual({ ...base, acceptAbs: true });
    expect(rules("numericAcceptAbs: false")).toEqual(base);
    expect(rules("numericAnswer: 7", "numericUnit: pc", "numericTolerance: 0")).toEqual({
      value: 7,
      unit: "pc",
      tolerance: 0,
    });
  });

  it("warns about a malformed rule and hides the box", () => {
    for (const [i, [field, message]] of (
      [
        ["numericTolerance: 2%", /tolerance "2%"/],
        ["numericTolerance: -0.1", /tolerance -0.1/],
        ["numericTolerance:", /tolerance ""/],
        ["numericToleranceAbs: 1e999", /toleranceAbs/],
        ["numericToleranceAbs: NaN", /toleranceAbs "NaN"/],
        ["numericRange: 5", /range "5"/],
        ["numericRange: [6, 4]", /range \[6,4\]/],
        ["numericRange: [1, 2, 9]", /range/],
        ["numericRange: 1..x", /range/],
        ["numericRange: [6, 7]", /does not contain the answer 5/],
        ["numericAcceptAbs: yes", /acceptAbs "yes"/],
        ["numericTolerance: 0.1\nnumericRange: [4, 6]", /only one of/],
        ["numericParts: [{]", /numericParts is not valid JSON/],
      ] as const
    ).entries()) {
      const id = `ioaa-19-6${i}`;
      const got = parseFields(id, "5 km", field);
      expect(got.numeric, field).toBeNull();
      expect(got.numericParts, field).toBeNull();
      expect(got.warnings, field).toHaveLength(1);
      expect(got.warnings[0], field).toMatch(message);
      expect(got.warnings[0], field).toContain(id);
    }
  });

  it("warns about a rule on a problem without a checker, unless it is turned off", () => {
    for (const [i, field] of [
      "numericTolerance: 0.1",
      "numericToleranceAbs: 0.1",
      "numericRange: [1, 2]",
      "numericAcceptAbs: true",
    ].entries()) {
      const { numeric, warnings } = parseFields(`ioaa-19-7${i}`, "a) 1, b) 2", field);
      expect(numeric).toBeNull();
      expect(warnings).toHaveLength(1);
      expect(warnings[0]).toMatch(/ignored: this problem has no numerical answer/);
      const off = parseFields(`ioaa-19-7${i}`, "5 km", "numericAnswer: none", field);
      expect(off).toEqual({ numeric: null, numericParts: null, warnings: [] });
    }
    const typo = parseFields("ioaa-19-75", "5 km", "numericTolerence: 0.02");
    expect(typo.warnings).toEqual([
      '[problems] ioaa-19-75: unknown field "numericTolerence" is ignored.',
    ]);
  });

  it("lets numericParts replace the single box", () => {
    const field = 'numericParts: [{"label":"a)","value":5,"unit":"km"},{"label":"b)","value":2}]';
    const { numeric, numericParts, warnings } = parseFields("ioaa-19-85", "5 km", field);
    expect(numeric).toBeNull();
    expect(numericParts?.map((p) => p.value)).toEqual([5, 2]);
    expect(warnings).toEqual([]);

    const both = parseFields("ioaa-19-86", "5 km", field, "numericTolerance: 0.2");
    expect(both.numericParts).toHaveLength(2);
    expect(both.warnings[0]).toMatch(/numericTolerance ignored: numericParts replaces it/);

    const off = parseFields("ioaa-19-87", "5 km", field, "numericAnswer: none");
    expect(off).toEqual({ numeric: null, numericParts: null, warnings: [] });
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

describe("reviewed checkers (audit bucket A)", () => {
  const files = import.meta.glob(
    [
      "../../content/problems/ioaa-{07,08,09,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26}/*.md",
      "../../content/problems/ioaajr-{22,23,24,25,26}/*.md",
      "../../content/problems/ojaa-{10,11,12,13,14,15,16,17,18,19,20,23,24,25,26}/*.md",
      "../../content/problems/onaa-{10,12,14,15,16,17,18,19,21,22,23,24,25,26}/*.md",
      "../../content/problems/usaaao-{14,15,16,17,18,19,20,21,22,23,24,25,26}/*.md",
    ],
    { query: "?raw", import: "default" },
  ) as Record<string, () => Promise<string>>;

  async function read(id: string) {
    const [path, load] = Object.entries(files).find(([file]) => file.endsWith(`/${id}.md`))!;
    return parseProblem(await load(), id, path);
  }

  /** The one box of a problem: a plain checker, or a single labelled part. */
  async function box(id: string): Promise<NumericAnswer | null> {
    const p = await read(id);
    return p.numericParts ? p.numericParts[0] : p.numeric;
  }

  it.each<[id: string, right: string[], wrong: string[]]>([
    ["ioaa-09-15", ["1.5", "-1.5", "1.505 mag", "1.5^m"], ["0.75", "3", "1.3"]],
    ["ojaa-19-j-p-02", ["1.505", "-1,505", "1,5 magnitudini"], ["0.75", "3.01", "6.02"]],
    ["ioaa-10-05", ["1.15e11", "1e11", "1.19e11", "115 Gyr", "3.62e18 s"], ["1e10", "1.4e11"]],
    ["ioaa-10-07", ["8.4e-5", "1e-4", "0.0084%"], ["9.16e-3", "1e-5", "0.0084"]],
    ["ioaa-10-09", ["26", "25.6", "30 photons/s"], ["266", "64", "3"]],
    ["ioaa-09-03", ["1786", "1800", "2000", "1.8 km", "2 km"], ["900", "6378 km", "1.8"]],
    ["ojaa-13-j-p-03", ["8147", "9057", "8150 ani"], ["7300", "10000"]],
    ["ioaajr-23-06", ["0.848", "84.8%", "84.8", "0.8493"], ["0.92", "92%", "0.823", "0.848%"]],
    ["ioaa-12-05", ["3.23", "3.92", "3.9"], ["0.31", "2.7", "25.8"]],
    ["ioaa-24-02", ["2e14", "1.18e14", "2.35e14", "3.9e44 kg"], ["3.9e14", "6.5e13", "2e13"]],
    ["usaaao-17-nao-p-01", ["5.4e33", "2.6e33", "1e33", "1e34", "5.4e24 GPa"], ["5e32", "5e34"]],
    ["usaaao-15-nao-p-12", ["63.0", "62.96", "63 days", "63.1"], ["60.8", "60.9", "62"]],
    ["ioaa-07-03", ["183.5", "183.50 sidereal days"], ["183", "184", "182.5"]],
    ["ioaa-11-03", ["-16.5", "-16.47", "-16.41 mag"], ["16.5", "-15", "-18", "-21.6"]],
    // Also from bucket A, with nothing left to decide.
    ["ioaa-10-12", ["0.57", "0.573"], ["1.74", "0.4"]],
    ["ioaa-10-13", ["5300", "5800", "6000 K", "5200"], ["4800", "6100"]],
    ["ioaa-11-05", ["1800", "2 km", "1.7 km", "1818 m"], ["1.8", "1e4"]],
    ["ioaa-11-08", ["1.15e-6", "1.2 μm", "1e-6"], ["5.8e-7", "1.2 mm"]],
    ["ioaa-12-04", ["-14.9", "-14.87"], ["14.9", "-12.74", "-14", "-16"]],
    ["ioaa-17-05", ["38.4", "38.39°", "0.67 rad"], ["45.2", "41.5", "36"]],
    ["onaa-15-s-p-01", ["24,5", "24.6^m"], ["22.5", "26"]],
    ["usaaao-18-nao-p-01", ["0.09", "0.1", "9 cm/s"], ["0.18", "0.03"]],
    // Deferred items. 61440 km (ioaa-19-09, Moon's radius forgotten) lies between
    // the two valid results, so it can't be rejected; the page has a note.
    ["ioaa-19-09", ["59703", "59787", "60000 km", "62780", "61440"], ["64515", "55000"]],
    ["ioaa-15-13", ["4.35e15", "4.3e15", "3.27e15", "8.7e15"], ["1.74e16", "2.17e15"]],
    ["ioaa-08-01", ["7.6", "7.60 min", "7.7", "456 s"], ["114", "3.8"]],
    ["ioaa-08-05", ["4.5e8", "4.8e8"], ["5.5e8", "2.2e-9", "4.1e5"]],
    ["ioaa-09-08", ["4.2e4", "2.1e4", "7e4", "1.05e5", "8.3e34 kg"], ["1e4", "2.1e5"]],
    ["ioaa-09-09", ["3143", "3e3", "3.1 kpc", "3339"], ["8000", "4000", "2000"]],
    ["ioaa-10-08", ["0.957", "0.9", "1 mm", "960 μm"], ["1.17", "0.48"]],
    ["ioaa-11-09", ["3.1e-12", "3e-12", "3.5e-12", "3.7e-12"], ["1.2e-11", "7.8e-13"]],
    ["ioaa-12-12", ["9.0", "12.3 cm", "0.09 m", "6.7"], ["18", "24.7", "4.5"]],
    ["ioaa-15-08", ["1.5e26", "6.0e26"], ["3.8e25", "1e27"]],
    ["ojaa-23-s1-p-01", ["280", "280,2 K", "270"], ["396", "255", "300"]],
    ["onaa-10-s-p-03", ["1,58", "1.57", "1.6^m"], ["1.24", "0.58", "1.75"]],
    ["usaaao-15-nao-p-11", ["38.7", "39 pc", "38.67"], ["49", "49.0 pc", "19.3"]],
    // Phase 4 batch B1. 2.0 is the brighter star alone.
    ["ioaajr-23-03", ["1.89", "1.9", "1.897 mag"], ["2.0", "3.25"]],
    ["ioaajr-24-04", ["29.92", "27.3", "2.99e7 pc"], ["84.4", "21.2"]],
    ["ioaajr-24-08", ["4.92", "4.9°", "0.0859 rad"], ["4.8", "5.5"]],
    ["ojaa-10-j-s-p-01", ["3", "-3", "3,01"], ["7", "1.5"]],
    ["ojaa-12-j-p-02", ["0,073", "0.0733 cal/cm²/min"], ["0.38", "0.014"]],
    ["ojaa-20-s1-p-02", ["1,153", "1.2"], ["1.41", "1.73", "0.867"]],
    ["ojaa-26-s-p-01", ["47.6", "47,5°", "48"], ["42.4", "62.6"]],
    ["onaa-12-s-p-03", ["24,8 zile", "2.15e6 s"], ["12.4", "49.7"]],
    ["onaa-12-s-p-05", ["138.7", "138,37°"], ["318.7", "41.3"]],
    ["onaa-14-s-p-04", ["8", "8.1", "8,07 mag"], ["6", "7"]],
    ["onaa-23-j2-p-02", ["3488", "3495 mile"], ["3759", "4014"]],
    ["onaa-23-s1-p-01", ["7904", "7902"], ["5881", "18543"]],
    ["onaa-24-s2-p-03", ["1500", "1470 K", "1523"], ["1646", "1836"]],
    // The official value comes from a slip in the arithmetic, so it is wrong here.
    ["ojaa-18-j-p-01", ["221.5", "220 km", "219.7"], ["231", "313"]],
    ["ojaa-24-j2-p-02", ["12500", "1.25e4 ani", "12,5 kyr"], ["125", "14836", "15374"]],
    ["onaa-12-s-p-06", ["5.07e4", "14.1 h"], ["6.23e4", "2.5e4"]],
    ["onaa-14-s-p-05", ["2,5", "2.498"], ["1", "1.5", "3.5"]],
    ["onaa-19-s1-p-03", ["32", "31.9'", "0.53°", "0.00928 rad"], ["33.7", "16"]],
    ["onaa-25-s-p-02", ["7.9e8", "5.3 UA"], ["4.62e8", "1.6e9"]],
    ["onaa-25-s-p-06", ["63", "63.4 s", "1.06 min"], ["45", "90"]],
    // Phase 4 batch B2. The wrong values are z for 1 + z, the umbra taken as
    // fixed or the orbit as circular, and the Earth's radius looked up.
    ["usaaao-15-nao-p-07", ["30", "30.03", "29.98 K"], ["27.3", "2.73"]],
    ["usaaao-19-nao-p-02", ["59", "59.4 min", "3564 s", "1 h"], ["55.5", "57.8", "62"]],
    ["usaaao-22-nao-p-04", ["6111", "6100 km", "6.11e6 m", "6129"], ["6371", "6400", "38400"]],
    ["usaaao-24-nao-p-05", ["1.2e10", "1.2e10 K"], ["1e10", "1.45e10", "1.5e10"]],
    ["usaaao-25-nao-p-02", ["7.6", "7.7", "7.62 mag"], ["6", "9.1", "10.9"]],
    ["usaaao-26-nao-p-02", ["65.9", "66", "1.151 rad"], ["70", "62"]],
    // Ranges: the edges of the L band, the official 1 to 5 Mbar and 18 to 24
    // degrees, light scattered into half the sky, gravity or absorption ignored.
    ["usaaao-16-nao-p-02", ["45", "52 pc", "39", "147 ly"], ["54.4", "63.5", "22"]],
    ["usaaao-20-nao-p-05", ["1.58", "1.6e11 Pa", "3.15 Mbar", "5"], ["0.8", "6"]],
    ["usaaao-24-nao-p-02", ["9.7e12", "4.86e12", "8.9e12"], ["2.4e12", "1.9e13"]],
    ["usaaao-25-nao-p-03", ["16", "16.6 days", "1.44e6 s", "17"], ["11", "15.2", "33"]],
    ["usaaao-26-nao-p-03", ["21", "18", "24°"], ["28", "55", "-21"]],
    // Signs, units and durations.
    ["usaaao-18-nao-p-07", ["45", "-45", "45°", "0.785 rad"], ["90", "23.5"]],
    ["usaaao-20-nao-p-08", ["44.6", "43", "46°"], ["40", "50", "26.5"]],
    ["usaaao-21-nao-p-05", ["118", "1.97 h", "2 h"], ["268", "4.47 h", "1.58 h"]],
    ["usaaao-16-nao-p-08", ["6.8e4", "6.8e4 muons/m²/min", "1136 muons/m^2/s"], ["3.8e4"]],
    ["usaaao-26-nao-p-01", ["1.2e29", "1.3e13 ly"], ["4.7e30", "1.3e13"]],
    // The label names what the data fix: H0, omega and the radii are not given.
    // Wrong: the exponent 3/2 linearised, the ratio inverted, the mean magnitude.
    ["usaaao-15-nao-p-05", ["0.121", "0.12", "12.1%"], ["0.110", "0.108", "0.079"]],
    ["usaaao-16-nao-p-03", ["0.551", "0.55"], ["0.289", "0.711", "0.6"]],
    ["usaaao-16-nao-p-11", ["13.17", "13.2", "13.166 mag"], ["13.95", "13.1", "13.7"]],
    // Phase 4 batch B3a. Values the paper leaves open: H0, the mass-luminosity
    // exponent, the Sun's magnitude, how the Moon's distance varies with time.
    ["ioaa-09-02", ["8000", "8895", "8.1e3 photons/s"], ["3.2e4", "2000"]],
    ["ioaa-09-11", ["3e8", "2.5e8", "290 cm^-3"], ["1.2e9", "5.2e8"]],
    ["ioaa-10-15", ["4/3", "1.34", "1.38", "1.49"], ["5/3", "0.75", "2.08"]],
    ["ioaa-11-02", ["8.4e4", "1e5", "84000"], ["1.67e5", "4e4"]],
    ["ioaa-13-03", ["8e7", "80 Myr", "1.79e8"], ["2e9", "4e8", "1.6e7"]],
    // The official value comes from a slip: twice the energy, R cut to 900 AU,
    // the diameter of Venus taken as its radius. 6 m is right when rounded.
    ["ioaa-11-10", ["90", "1.44e-8 J", "100 GeV"], ["187", "200", "45"]],
    ["ioaa-13-02", ["6.3", "6 m", "629 cm"], ["5.16", "12.6"]],
    ["ioaa-13-10", ["3.9e6", "4e6", "3.93e6 M_sun"], ["3e6", "3.24e6"]],
    ["ioaa-15-09", ["20", "20.3 Jy", "2.03e-25 W/m^2/Hz"], ["80.7", "81"]],
    // Wrong: no factor 1.22, 4 h 15 min read as 4.15 h, z for 1 + z, the
    // sidereal period, no cos g, and the distance from the observer.
    ["ioaa-07-13", ["2.9", "2.93 mm", "0.0029 m"], ["2.4", "5"]],
    ["ioaa-11-04", ["4.25", "15300 s", "255 min"], ["4.15", "2.93", "2.12"]],
    ["ioaa-11-15", ["30", "30.03 K"], ["27.3", "2.73"]],
    ["ioaa-12-03", ["2.14", "780 days", "2.19"], ["1.88", "1.524"]],
    ["ioaa-14-10", ["4.94", "4.942", "4.946°", "4.95"], ["4.952", "4.827", "27.5"]],
    ["ioaa-19-12", ["65.8", "66", "4.198e5 km"], ["64.9", "1.1"]],
    // Units, signs, and a result that is very sensitive to rounding.
    ["ioaa-07-07", ["3.1", "3.1 AU^2/year", "3.1 UA²/an", "3.1 A.U.^2/year"], ["0.99", "12.6"]],
    ["ioaa-14-09", ["1.5", "-1.54", "1.54 mag"], ["1.19", "1.77", "4.1"]],
    ["ioaa-22-09", ["8.2", "8.28 days", "8.57"], ["4.1", "7.3"]],
    // Phase 4 batch B3b. Wrong: the other root of the sine, no K-correction, no
    // albedo, no factor sqrt(2), e taken as a factor 10 in the decay, cos(latitude).
    ["ioaa-08-16", ["110.15", "110", "1.9225 rad"], ["69.85", "114"]],
    ["ioaa-11-17", ["-24", "-24.0 mag"], ["24", "-21.8", "-23.56"]],
    ["ioaa-13-01", ["255", "254 K", "247"], ["279", "303", "-18"]],
    ["ioaa-14-02", ["237.5", "238 years", "230"], ["168", "119"]],
    ["ioaa-14-15", ["3.9e31", "19.6 M_sun"], ["1.95e31", "19.6"]],
    ["ioaa-17-06", ["95.9", "95.5 days", "96"], ["88.3", "41.6"]],
    ["ioaa-18-03", ["3.04", "-3.04", "182 s"], ["2.33", "3.62"]],
    // Ranges and constants the page leaves open; the key's own accepted years.
    ["ioaa-19-06", ["229", "250 m", "266"], ["426", "125"]],
    ["ioaa-19-14", ["9.72", "9.6", "9.88 mag"], ["11.6", "8.2"]],
    ["ioaa-23-01", ["1941", "1942 CE", "1943"], ["1940", "1944", "1859"]],
    ["ioaa-25-02", ["331", "306", "331 CE"], ["1694", "290"]],
    ["ioaa-26-02", ["0.5", "1/2", "182.6 days", "6 months", "6 luni"], ["1", "0.577", "6", "12 months"]],
  ])("%s", async (id, right, wrong) => {
    const target = await box(id);
    expect(target).not.toBeNull();
    for (const input of right) {
      expect(checkNumericAnswer(input, target!), input).toEqual({ result: "correct" });
    }
    for (const input of wrong) {
      expect(checkNumericAnswer(input, target!).result, input).toBe("incorrect");
    }
  });

  /** One entry per box, in the order on the page. */
  type PartInputs = [right: string[], wrong: string[]];

  it.each<[id: string, ...parts: PartInputs[]]>([
    // Phase 4 batch C1. The key miscounted the days: 223, 886 and 1109.
    [
      "ioaajr-22-02",
      [["242", "243 days"], ["223"]],
      [["947"], ["886"]],
      [["1189", "3.26 years"], ["1109"]],
      [["4.66e16", "4.655e16 km²"], ["4.29e16"]],
      [["1.82e17"], ["1.704e17"]],
      [["2.29e17"], ["2.133e17"]],
      [["149563842", "149,563,841.9 km"], ["149597500", "149580670"]],
      [["0.0059", "0.006 m/s^2"], ["0.0118"]],
      [["29.7829", "29780 m/s"], ["28"]],
      [["0.4433", "0.447"], ["0.22"]],
    ],
    ["ioaajr-23-08", [["36", "36.0"], ["22.5"]], [["8.9", "8.86"], ["225", "3.5"]]],
    // No bolometric correction, twice the density, half the angle, tan for sin.
    [
      "ioaajr-23-11",
      [["1.37e28"], ["9.5e27"]],
      [["1.41e24"], ["9.7e23"]],
      [["1.39e9", "2 R_sun"], ["1.16e9"]],
      [["2.25e6", "2250 km"], ["1.87e6"]],
      [["3.00e12", "20 AU"], ["7"]],
      [["3.2", "6.4e30 kg"], ["1.07"]],
      [["4.4e10"], ["8.9e10", "1.3e11"]],
    ],
    [
      "ioaajr-23-12",
      [["81.3", "-81.3°"], ["8.7", "90"]],
      [["73179", "7.31e7 m"], ["36730", "72901", "66801"]],
      [["2.00e9", "2 GJ"], ["4e9", "-2e9"]],
      [["131.6"], ["11.5", "0.0076", "110"]],
    ],
    ["ioaajr-24-01", [["29", "28500 pc"], ["20.3"]], [["18.73", "18.6"], ["14.8", "28.5"]]],
    [
      "ioaajr-24-07",
      [["2217.6", "2.218 μm"], ["1561", "194"]],
      [["24.19"], ["16.81", "20.5"]],
      [["2.29e-5", "22.9 μJy"], ["7.64e-7"]],
      [["7.64e-7"], ["6.9e-4", "2.29e-5"]],
      [["23.3", "23.28 mag/arcsec^2"], ["17.7", "27"]],
      [["3", "2.97 kpc"], ["16.3", "5.3"]],
    ],
    // The key multiplies by cos(latitude), then sets Ravi's watch 15 min off local time.
    [
      "ioaajr-24-03",
      [["85.18", "85.185"], ["85.415", "87.32", "86.25"]],
      [["30.73", "30.5"], ["31.67", "39.3"]],
      [["10.73", "10min 44s"], ["11.67", "4.27", "15"]],
      [["20"], ["16.67", "15.7", "35"]],
    ],
    ["ioaajr-24-10", [["3.2", "3.24 M_sun"], ["4.86", "1.75"]], [["4.9"], ["3.24"]]],
    ["ioaajr-24-11", [["9.2e-27", "8.5e-27"], ["1.8e-26"]], [["90", "89"], ["11", "716"]]],
    // The key writes 120 solar radii for 120 pc.
    [
      "ioaajr-24-12",
      [["57.96", "5.8e-5 m"], ["0.5"]],
      [["120", "5.34e9 R_sun"], ["60", "240", "120 R_sun"]],
      [["0.58", "2.8e-6 rad"], ["1.16"]],
      [["25.4", "25.5 m"], ["20.8", "12.7"]],
    ],
    ["ioaajr-25-01", [["0.60", "0.61"], ["-0.6", "1.2"]], [["1.10"], ["0.49"]], [["0.49"], ["0.6"]]],
    [
      "ioaajr-25-02",
      [["0.15", "5/33"], ["0.357"]],
      [["16.31", "16310 m/s"], ["16.5"]],
      [["4.06"], ["3.62", "3.05"]],
    ],
    // One to three pixels count; the diffraction limit alone does not.
    [
      "ioaajr-25-04",
      [["29", "29.2''/pixel"], ["14.6"]],
      [["1.4", "0.0283 m", "4.25"], ["0.67", "0.7"]],
      [["2.16"], ["0.72", "0.5"]],
      [["43.2"], ["14.4", "10"]],
    ],
    [
      "ioaajr-25-05",
      [["14", "1.38 cm"], ["11.3"]],
      [["2.17"], ["2.27", "7.11"]],
      [["-3.04", "-3.01"], ["3.01", "-2.91"]],
    ],
    // Read off the eclipse figures.
    [
      "ioaajr-25-07",
      [["5.5", "5", "6"], ["28", "23"]],
      [["31.2", "0.54°"], ["16"]],
      [["373200", "382800"], ["186600", "746000"]],
      [["89"], ["44.5", "151"]],
      [["151", "2.52°"], ["75", "89"]],
      [["33.1", "33.6"], ["45.6", "14.5"]],
      [["22.15", "23%", "0.22"], ["122", "2.2"]],
      [["5.5", "332 min"], ["5.05", "1.69"]],
    ],
    [
      "ioaajr-25-08",
      [["1.08e6", "0.00724 AU"], ["1.56e6"]],
      [["0.009", "8.7e-3"], ["115"]],
      [["16"], ["23", "12.5"]],
      [["6386"], ["5069", "9380"]],
      [["1.67e8", "167 Myr"], ["5.2e8"]],
      [["2.64"], ["1.32", "3.05"]],
    ],
    [
      "ioaajr-25-09",
      [["4.81"], ["2.4", "5.1"]],
      [["0.09", "0.087"], ["0.0079", "0.87"]],
      [["2.42", "2.38"], ["1.2", "4.8"]],
      [["0.49", "0.5"], ["0.4", "0.24", "0.57"]],
    ],
    [
      "ioaajr-26-02",
      [["37.4", "37440 m"], ["26.5", "52.9"]],
      [["57.7"], ["481", "4.6"]],
      [["340", "0.35 t"], ["161"]],
      [["160"], ["347"]],
    ],
    [
      "ioaajr-26-03",
      [["0.964"], ["1.038", "0.929"]],
      [["3.6", "-3.6%", "0.036"], ["3.75", "8"]],
      [["70.3", "70.4 km/s/Mpc"], ["75.7", "73"]],
      [["1.0", "0.96"], ["2.7", "0.5"]],
    ],
    // Without the Earth's 30 km/s, without the observer's motion.
    [
      "ioaajr-26-04",
      [["620", "6.2e5 m/s"], ["590", "370"]],
      [["2.99", "2991 mK"], ["2.9975", "2.72"]],
    ],
    [
      "ioaajr-26-05",
      [["60.9", "60.7 rad/m^2"], ["3475", "11.4"]],
      [["9.4e-9", "9.3 nT"], ["1.9e-8"]],
      [["1.6e5", "3.2e35 kg"], ["4e4", "7.9e4"]],
    ],
    [
      "ioaajr-26-06",
      [["50.6"], ["360", "6832"]],
      [["1.12e26", "18.8 M_earth"], ["5.6e25"]],
      [["4.17"], ["1.04", "2.08"]],
    ],
    // Shadow of the head taken at one height only.
    ["ioaajr-26-07", [["0.49", "49.1 cm"], ["0.36", "0.5"]], [["1.01", "1.008"], ["1", "1.09"]]],
    [
      "ioaajr-26-08",
      [["0.646", "6.46e-3"], ["0.68"]],
      [["1.52", "1.52%"], ["1.56", "1.745", "1.1"]],
    ],
    // Wrong: the recession of the LMC left out.
    [
      "ioaajr-26-09",
      [["8577"], ["8292"]],
      [["5724"], ["5439"]],
      [["3644"], ["3359"]],
      [["2819"], ["2534"]],
      [["2444"], ["2159"]],
      [["48.0", "49", "156000 ly"], ["41.8", "51.4"]],
      [["1", "0.26", "1.5 days"], ["1.8", "-1"]],
    ],
    [
      "ojaa-10-s-p-02",
      [["14"], ["22", "-14"]],
      [["100"], ["50"]],
      [["0.267", "0,27"], ["0.73"]],
      [["39,75e6", "0.266 UA"], ["38.3e6"]],
      [["38.3e6"], ["39.75e6"]],
      [["0.25"], ["0.5"]],
    ],
    ["ojaa-11-j-p-02", [["780,64", "2.135 ani"], ["687"]], [["2,73", "2.81 h"], ["2.22", "3.26"]]],
    // The key puts the giant's luminosity in the main-sequence relation.
    [
      "ojaa-11-j-s-p-01",
      [["-1,26"], ["1.26"]],
      [["3,158e4", "1.22e31 W"], ["256"]],
      [["8,90", "8.92"], ["14.13"]],
      [["4,3", "4.9"], ["15.27"]],
    ],
    [
      "ojaa-11-s-p-01",
      [["21,356", "21.5"], ["22.08", "5.29"]],
      [["108553", "1.08e5 ani"], ["4.6e5", "1.12e5 zile"]],
      [["1,01"], ["1.08"]],
      [["145,88"], ["0.0069"]],
    ],
    ["ojaa-13-j-p-02", [["2078"], ["340", "4156"]], [["0,125"], ["0.76"]], [["81", "80"], ["9"]]],
    ["ojaa-14-j-p-01", [["125,3"], ["250"]], [["3,967e6", "3.97 Myr"], ["1.12e7", "2.5e4"]]],
    [
      "ojaa-14-s-p-01",
      [["0,056"], ["0.088", "0.034"]],
      [["-12"], ["12"]],
      [["6,5"], ["10.2"]],
      [["1,5e6"], ["1.4e6", "2.9e6"]],
      [["11,6"], ["24.3", "21.4"]],
      [["0,7^m"], ["2.31", "3.9"]],
    ],
    ["ojaa-14-s-p-03", [["3200"], ["3051", "2929"]], [["2,89"], ["2.22", "1.7"]]],
    ["ojaa-15-j-p-01", [["75"], ["45"]], [["45"], ["75"]], [["45°"], ["75"]], [["75°"], ["45"]]],
    // The key's 491 km does not follow from the coordinates.
    [
      "ojaa-15-j-p-02",
      [["26.6", "26,597", "26° 35'"], ["29.4", "28", "0.369"]],
      [["446", "448 km"], ["491", "165"]],
      [["33", "33,07"], ["30", "3.07", "36"]],
    ],
    // The key takes Venus as falling behind the Earth: 186 days, on 6 July.
    [
      "ojaa-13-s-p-02",
      [["247", "247.4", "248"], ["186", "256", "292"]],
      [["1.056e8", "1.038e8", "0.706 UA"], ["1.0739e8", "7.2e7", "1.496e8"]],
      [["23.4", "23", "24"], ["11.7", "46.9"]],
    ],
    [
      "ojaa-15-s-p-02",
      [["0,85", "84.9%"], ["0.92"]],
      [["0,15"], ["0.0755"]],
      [["2e-4", "1.76e-4"], ["8.8e-5"]],
      [["8,9e24", "8.9e24 J/s"], ["5.6e37", "2.2e24"]],
    ],
    [
      "ojaa-16-j-p-01",
      [["37923", "37676 km"], ["35786", "42164"]],
      [["2647", "2649"], ["2249"]],
      [["81", "81,3°"], ["8.7"]],
    ],
    ["ojaa-16-j-p-02", [["1386036"], ["1373340"]], [["12227,76"], ["734"]]],
    ["ojaa-16-s-p-02", [["5,2", "6.46"], ["10.4", "3.2"]]],
    ["ojaa-16-s-p-03", [["3,9", "3.98"], ["2.5", "15.8"]], [["2,5", "2.512"], ["1.58", "3.98"]]],
    [
      "ojaa-17-j-p-01",
      [["111,2"], ["83.7"]],
      [["83,7"], ["78.7"]],
      [["78,7"], ["83.7"]],
      [["14,45", "14.49°"], ["15", "0.55"]],
    ],
    [
      "ojaa-17-s-p-01",
      [["1,91e41", "9.6e10 M_sun"], ["9.6e41"]],
      [["2,37e8"], ["3.8e7"]],
      [["36.3", "36"], ["19", "19.4", "0.0276"]],
    ],
    // Swept area; the key takes R/r for its arc cosine in the visibility time.
    [
      "ojaa-17-s-p-02",
      [["2,32", "2.346"], ["3.35"]],
      [["94,98", "95.4"], ["35", "70"]],
      [["5,30", "5.42 h"], ["1.26", "3.4"]],
      [["2,53"], ["0.6", "5.3"]],
      [["8,61", "8.72 h"], ["8.5", "8.39"]],
    ],
    ["ojaa-18-j-p-02", [["0,726"], ["1.27"]], [["15386", "15468 km²"], ["61872"]]],
    // The key has 3 pi^2 for 3 pi.
    [
      "ojaa-18-s-p-01",
      [["2e12"], ["2e6"]],
      [["3,53e10"], ["1.1083e11"]],
      [["4,06"], ["8.1", "2.03"]],
    ],
    [
      "ojaa-18-s-p-02",
      [["222,65", "223"], ["263"]],
      [["667,95", "670.5"], ["547"]],
      [["43,94"], ["46.06"]],
      [["48,18"], ["41.8"]],
      [["69,64", "70 zile"], ["72.9"]],
      [["107.2", "107,7"], ["104.66", "93"]],
    ],
    [
      "ojaa-19-s2-p-03",
      [["13300", "13344 km"], ["9950"]],
      [["18600"], ["15200", "8000"]],
      [["8000", "8,0e3"], ["4600", "18600"]],
    ],
    // The key turns the ratio of the radii upside down: 18%.
    [
      "ojaa-20-s1-p-01",
      [["56,8", "0.568"], ["43.2"]],
      [["22,7%"], ["18", "18.9", "29"]],
      [["6,37", "2325 zile"], ["4.3"]],
      [["4,4"], ["2.2", "8.8"]],
    ],
    // The key's elongation uses the tangent: 28.
    [
      "ojaa-20-s2-p-01",
      [["12,5"], ["15", "25"]],
      [["23,5"], ["28", "47"]],
      [["32,1"], ["28", "57.8"]],
      [["18"], ["36"]],
      [["0,31", "0.302"], ["0.47"]],
      [["31,2"], ["76"]],
      [["132", "128.8"], ["312", "48"]],
      [["213", "0.213 μm"], ["1435"]],
    ],
    [
      "ojaa-20-s2-p-02",
      [["0,51"], ["20.6", "0.0206"]],
      [["2,37e12"], ["9.5e12", "3e12"]],
      [["11506", "11357"], ["13740", "6320"]],
    ],
    [
      "ojaa-23-j2-p-01",
      [["149116000"], ["149500000"]],
      [["149884000"], ["149500000"]],
      [["149500330", "149500493 km"], ["149500000"]],
      [["149228550"], ["149116000"]],
      [["149771610"], ["149884000"]],
      [["2519,5"], ["781.5"]],
      [["2490,44"], ["2519.5"]],
      [["0,151"], ["0.488"]],
      [["3,148", "189 min"], ["28.3"]],
    ],
    ["ojaa-23-j2-p-02", [["80"], ["70", "60"]], [["20", "20°"], ["-20", "23.4"]]],
    ["ojaa-23-s1-p-02", [["5,54"], ["4.54", "3.41"]], [["3,82", "3.77 UA"], ["4.71", "9.55"]]],
    [
      "ojaa-23-s2-p-02",
      [["36067,5", "35786"], ["42437", "42164"]],
      [["42,49", "42.5%"], ["85", "50"]],
      [["3"], ["2", "4"]],
      [["120", "2π/3 rad"], ["60", "90"]],
      [["1,87", "0.0188"], ["0.93", "15"]],
    ],
    [
      "ojaa-24-j2-p-01",
      [["11250"], ["5250", "22500"]],
      [["0,33", "1/3"], ["0.71"]],
      [["3,606", "12983 s"], ["3.3623", "1.15"]],
      [["1,99e30", "1 M_sun"], ["1.76e29"]],
    ],
    [
      "ojaa-24-s1-p-02",
      [["40", "4 cm"], ["20"]],
      [["316228", "1.03e6 ani-lumină"], ["1000", "3162"]],
      [["4,06"], ["3.41"]],
      [["11,9", "9.6 pc"], ["5.95", "23.8"]],
    ],
    [
      "ojaa-24-s2-p-02",
      [["-1,46"], ["1.46", "6.98"]],
      [["16,03^m"], ["11", "14.5"]],
      [["28,34", "28.343°"], ["28.2034", "61.8"]],
    ],
    // The Moon beyond the Earth, as in the key.
    [
      "ojaa-25-j-p-01",
      [["150384400", "1.50384e8"], ["150000000"]],
      [["501,28", "8.355 min"], ["500"]],
      [["150768800"], ["150384400"]],
      [["502,56"], ["501.28"]],
    ],
    [
      "ojaa-25-j-p-02",
      [["45"], ["71"]],
      [["19"], ["-19"]],
      [["71"], ["19"]],
      [["11,26", "36.7 ani lumină"], ["88.8"]],
      [["-0,31^m"], ["0.31", "0.21"]],
      [["2,45^m"], ["-2.55", "2.5"]],
    ],
    // The key gives 12 years for AA-25.
    [
      "ojaa-25-j-p-03",
      [["29821,70", "29.8 km/s"], ["14911"]],
      [["4,97e-8"], ["9.9e-8"]],
      [["4", "4.006 ani"], ["8"]],
      [["24"], ["48", "19"]],
      [["0,58", "7/12"], ["0.42"]],
      [["19,55", "19.49"], ["24"]],
      [["58,8", "59 ani"], ["12", "117.6"]],
      [["8,33"], ["0.12"]],
      [["2,90"], ["2.1", "2.5"]],
      [["55"], ["35"]],
      [["25"], ["35"]],
    ],
    ["ojaa-25-s-p-01", [["30", "30°"], ["45", "-30"]], [["0"], ["90"]], [["90"], ["66.5"]]],
    // No sin i, the Airy disc without pi: 17 pixels.
    [
      "ojaa-25-s-p-03",
      [["53,01"], ["26.5", "39.8"]],
      [["1,74e31", "1.77e31"], ["1.74e30", "2.2e30"]],
      [["5,28e31", "5.31e31"], ["1.74e31"]],
      [["3,56", "3.53"], ["3.9"]],
      [["0,609e-3"], ["2.77e-4"]],
      [["11,54"], ["133"]],
      [["53", "50"], ["17", "4"]],
      [["21", "6.9e4 al"], ["25.8"]],
      [["1,47e14"], ["5.9e14"]],
    ],
    [
      "ojaa-26-j-p-03",
      [["0.00163", "1.63 mas"], ["0.0005"]],
      [["45.28", "45,2803°"], ["45.1649", "44.7"]],
      [["3.07", "3,065"], ["3.2", "4.3"]],
    ],
    [
      "ojaa-26-s-p-02",
      [["1.26e44"], ["1.26e45", "4.2e35"]],
      [["10.5e9", "10.5 Gyr"], ["1.05e11"]],
      [["56.4", "0.564"], ["43.6", "95.4"]],
      [["43.6", "43,8%"], ["56.4"]],
    ],
    [
      "ojaa-26-s-p-03",
      [["235"], ["345", "125"]],
      [["4.25", "4250 pc"], ["7.36"]],
      [["1419.813", "1.419813 GHz"], ["1420.405", "1419.29"]],
    ],
    // Phase 4 batch C2.
    [
      "usaaao-14-nao-p-01",
      [["0.707", "258 days"], ["1.41", "0.63"]],
      [["95", "94.9°"], ["44", "136", "85"]],
    ],
    [
      "usaaao-15-nao-p-04",
      [["108", "353 ly", "120"], ["1000", "10", "92"]],
      [["10", "1e10 years"], ["4.6", "13.8", "1"]],
    ],
    // The official 2.55 and 24.9 km/s leave out the planets' gravity.
    [
      "usaaao-15-nao-p-10",
      [["7.3", "7290 m/s"], ["2.55", "10.3", "15"]],
      [["8.6"], ["24.9", "14.0", "5.44"]],
    ],
    [
      "usaaao-15-nao-p-13",
      [["18.6", "18.59°"], ["10.2", "15.6"]],
      [["213", "213.17"], ["33.12", "146.8", "212"]],
      [["110", "108", "11 cm"], ["55", "132"]],
    ],
    // Read off the plot; the official 5.94 pc does not follow from its own luminosity.
    [
      "usaaao-15-nao-p-14",
      [["13.67", "13.7"], ["6.33", "1.16"]],
      [["934", "930"], ["37.4", "187"]],
      [["0.045", "6.77e6 km"], ["0.0225", "0.077"]],
      [["0.0771"], ["0.0385", "0.045"]],
      [["1.2", "2.4e30 kg"], ["0.6", "0.7"]],
      [["0.70"], ["0.35", "1.2"]],
      [["1.35", "9.4e5 km"], ["2.7", "1.56"]],
      [["0.099", "0.0988", "0.1"], ["0.33", "0.0099"]],
      [["2.5", "9.7e26 W"], ["1.82", "0.51", "10.2"]],
      [["0.0027", "2.73e-3"], ["0.027", "0.0018"]],
      [["5.2", "16.8 ly"], ["5.94", "2.6"]],
      [["0.024", "24 mas"], ["0.047", "0.021", "0.017"]],
      [["0.09"], ["0.073", "0.122"]],
      [["16", "16.2"], ["1.9", "12.4"]],
      [["0.195", "0.19", "0.2 AU"], ["1.62", "1.63", "0.26"]],
    ],
    [
      "usaaao-16-nao-p-01",
      [["89.6", "89.57", "1.34e10 km"], ["44.8", "44.76"]],
      [["188", "188300 m/s"], ["133", "0.105"]],
    ],
    [
      "usaaao-16-nao-p-07",
      [["0.05", "0.047"], ["-0.27", "0.17", "-0.59"]],
      [["1.22", "1.28"], ["0.93", "0.72"]],
    ],
    [
      "usaaao-16-nao-p-12",
      [["0.055", "0.0546", "3.8e4 km"], ["0.0033", "0.17", "0.109"]],
      [["0.0055", "0.006"], ["0.091", "0.0003", "0.011"]],
    ],
    [
      "usaaao-16-nao-p-13",
      [["12.53", "12.5"], ["11.47", "0.53", "12.32"]],
      [["26.5", "26.47°"], ["14.1", "63.5"]],
      [["180", "180°"], ["0", "90"]],
      [["16.52", "16.5"], ["-16.5", "16.31"]],
      [["37.6", "37.57"], ["176.07", "102.2"]],
      [["11.75", "11.72"], ["12", "12.24", "5.88"]],
      [["86.4", "86.37"], ["93.6", "72.7"]],
      [["-12.6", "-12.57°"], ["12.6", "26.5"]],
    ],
    // The misprinted 0.3 is the matter density.
    [
      "usaaao-16-nao-p-14",
      [["4.2e-14", "4.20e-14 J/m^3"], ["1.05e-14", "1.26e-5"]],
      [["5.1e-5", "5.08e-5"], ["1.27e-5", "5.1e-2"]],
      [["6.4e-4", "1.0e-22 J", "7.06e-4"], ["2.35e-4", "1.17e-3"]],
      [["410", "371", "4.1e8 m^-3"], ["1117", "4.1e8"]],
      [["5900", "5910", "5880"], ["3500", "1100", "0.3"]],
      [["30500", "2.65e4", "3.0e4"], ["5e4", "1.38e10", "9400"]],
      [["0.035", "12.9 d", "0.031"], ["0.1", "0.35", "13"]],
      [["3.5", "3490 eV", "3.88"], ["1.29", "6.4"]],
    ],
    [
      "usaaao-17-nao-p-02",
      [["1.1e42", "1.12e42 kg m^2/s"], ["2.8e42", "5.6e41"]],
      [["1.9e43", "1.93e43"], ["1.0e44", "1.1e42"]],
    ],
    ["usaaao-17-nao-p-04", [["0", "0.0"], ["1", "0.2"]], [["1", "1.0"], ["0", "0.5", "2"]]],
    // The key prints 138.37 for the azimuth.
    [
      "usaaao-17-nao-p-06",
      [["22.08", "22.1°"], ["67.92", "23.5"]],
      [["138.72", "138.7", "2.421 rad"], ["138.37", "318.72", "41.28"]],
    ],
    [
      "usaaao-17-nao-p-07",
      [["344000", "3.4e5 yr", "0.343 Myr"], ["1.7e5", "6.9e5"]],
      [["3.4e7", "34 Myr"], ["3.4e6", "3.4e8"]],
    ],
    [
      "usaaao-18-nao-p-03",
      [["3.16e12", "3160 Gyr"], ["3.16e13", "1e11", "3.16e7"]],
      [["3.16e7", "31.6 Myr"], ["3.16e6", "1e9"]],
    ],
    // Skin at 32 °C to body at 38 °C.
    [
      "usaaao-18-nao-p-06",
      [["733", "696", "700 J/s"], ["524", "183", "107"]],
      [["9.4", "9348 nm"], ["10.6", "93.5"]],
    ],
    [
      "usaaao-18-nao-p-12",
      [["0.0357", "5.35e9 m"], ["0.0335", "0.0714"]],
      [["4800", "4844", "4.85 g/cm^3"], ["9700", "606", "2425"]],
      [["0.096", "0.0964"], ["0.025", "0.115"]],
    ],
    [
      "usaaao-18-nao-p-13",
      [["1.41", "84.6'"], ["1.32", "1.84"]],
      [["47.0", "153.3 ly"], ["84", "109"]],
      [["177.7", "177.66"], ["2.34", "178.6", "180"]],
      [["54", "49.5"], ["123", "0.0186", "283"]],
    ],
    [
      "usaaao-18-nao-p-14",
      [["4.4", "4.40 K"], ["2.73", "4.2"]],
      [["0.66", "6.59e-2 cm"], ["1.06"]],
      [["2300", "2250", "7.2e19 s"], ["13.7", "1910"]],
    ],
    // Wrong: the pole's motion without the sine of the tilt.
    [
      "usaaao-19-nao-p-05",
      [["25776", "25800 yr"], ["22451", "12000", "26200"]],
      [["8188"], ["4867", "25776"]],
      [["0.055", "0.0549''"], ["0.138", "0.0598"]],
      [["25", "30.6", "25000 m"], ["10", "752"]],
      [["2.8e12", "3.4e12", "2.8e15 N"], ["7.1e12", "1.4e12"]],
    ],
    // Read off the phase curve.
    [
      "usaaao-19-nao-p-06",
      [["1.28", "1.24", "9e4 km"], ["1.13", "2.5", "0.2"]],
      [["0.002", "0.2%", "1.9e-3"], ["0.025", "0.001"]],
      [["1.8", "2", "2.1"], ["1.001", "0.55", "3"]],
    ],
    [
      "usaaao-19-nao-p-07",
      [["4/3", "1.33"], ["5/3", "2", "1.2"]],
      [["3"], ["2", "-3"]],
      [["1e-8", "9.7e-9", "7.3e-9"], ["2.2e-8", "9.7e-6"]],
    ],
    [
      "usaaao-19-nao-p-08",
      [["15.0", "15.2", "14.6"], ["9.6", "14.0", "34"]],
      [["34.1", "34"], ["15", "68", "19.2"]],
    ],
    [
      "usaaao-19-nao-p-09",
      [["10840", "1.084e7 m"], ["14479", "9176"]],
      [["0.47", "47.3%"], ["0.527", "0.24"]],
    ],
    // The angular momenta come from Figure 3 or a uniform sphere.
    [
      "usaaao-19-nao-p-10",
      [["8.79e10", "8.8e10 C/kg", "-8.79e10"], ["1.76e11", "4.4e10"]],
      [["0"], ["4.8e7", "8.79e10"]],
      [["5e-18", "5.8e-18"], ["5e-14", "2e-18"]],
      [["3e-19", "2.7e-19"], ["3e-15", "5e-18"]],
      [["0.8", "0.88"], ["1", "1.2", "0.7"]],
      [["1"], ["0.8", "2"]],
    ],
    // Peak of SP2 between 1.3 and 1.6 keV; the paper prints r_last = eta r_peak reversed.
    [
      "usaaao-19-nao-p-11",
      [["0.0265"], ["0.053", "0.0258"]],
      [["9.23e9", "0.0617 AU"], ["8.98e9", "2.9e10"]],
      [["12.1", "2.40e31 kg"], ["30", "11.7"]],
      [["4.04e6", "3.84e6", "3.5 MK"], ["3.03e6", "7.1e6", "1.7e7"]],
      [["67.8", "68", "70"], ["171", "108", "30"]],
    ],
    [
      "usaaao-20-nao-p-02",
      [["547", "3.8e8 km"], ["337", "696", "1439"]],
      [["2.13e-8", "2.1e-8 rad/s"], ["8.1e-9", "1.31e-8"]],
    ],
    [
      "usaaao-20-nao-p-03",
      [["4.50", "4.5"], ["5.5", "5.04"]],
      [["5.58", "5.59"], ["6.58", "5.04"]],
      [["281000", "2.806e8 m/s"], ["286000", "1349000"]],
      [["286000", "286300"], ["281000", "300000"]],
      [["4010", "4.01 Gpc"], ["4090", "19300"]],
      [["4090"], ["4010", "23900"]],
    ],
    [
      "usaaao-20-nao-p-06",
      [["1.7", "1.73", "1.83", "104'"], ["1.6", "45"]],
      [["12.3", "12.34"], ["9.17", "12.6"]],
      [["5.16e-6", "1.06''"], ["4.23e-6", "5.9e-6"]],
      [["3.08e-9", "0.635 mas"], ["2.5e-9", "6.4e-9"]],
    ],
    [
      "usaaao-20-nao-p-07",
      [["3.34e8", "334 Myr"], ["2.46e8", "5.3e7"]],
      [["7.88e10", "1.57e41 kg"], ["1.45e11", "1.58e11"]],
      [["1.08e-15"], ["8.1e-16", "1.72e-16"]],
      [["85", "85.2%", "0.852"], ["14.8", "89", "69.5"]],
    ],
    // The classical ellipse gives 5.14e7 m/s at periapsis.
    [
      "usaaao-20-nao-p-09",
      [["0.21", "0.2133", "3.2e10 m"], ["0.071", "0.0355", "0.107"]],
      [["5.2e7", "5.19e7", "52300 km/s"], ["5.14e7", "3.87e7"]],
      [["7.0e6", "6.82e6"], ["5.2e7", "1.4e7"]],
    ],
    // Read off the H-R diagram.
    [
      "usaaao-20-nao-p-11",
      [["2.7", "3.3e9 years"], ["1.45", "10", "3.8", "13"]],
      [["20000", "20.6 kpc"], ["7800", "10000"]],
      [["2.02", "2.0"], ["2.45", "1.6"]],
      [["17000", "19700"], ["515", "1200"]],
      [["3.8e5", "379000"], ["1.9e5", "1.52e6", "9.5e4"]],
      [["0.1", "0.112"], ["0.08", "0.5"]],
    ],
    [
      "usaaao-20-nao-p-12",
      [["27", "-27", "26", "29"], ["22", "35", "61"]],
      [["61.1", "61.12°"], ["89.7", "29.2"]],
      [["89.67", "90"], ["61.1", "90.4"]],
      [["29.2"], ["61.1"]],
      [["1.94e6", "1.9e6", "1.95e6"], ["1.19e6", "5.16e-7", "3.9e6"]],
      [["1.0e10", "10 Gyr", "3.2e17 s"], ["1.01e11", "1.47e12"]],
    ],
    [
      "usaaao-21-nao-p-07",
      [["2.6", "2.598", "949 days"], ["5.2", "5.6"]],
      [["20.7", "20.68"], ["41.4", "8.3"]],
    ],
    [
      "usaaao-21-nao-p-09",
      [["1.16", "1.2"], ["1.08", "0.928"]],
      [["0.197", "0.2"], ["5.08", "0.157"]],
      [["0.151", "0.15"], ["0.157", "0.197", "0.162"]],
      [["0.089", "0.09"], ["0.0755", "0.178"]],
      [["26", "26.3%", "0.263"], ["35.6", "25", "8.2"]],
      [["6.5e52", "6.4e52 J/kpc^3"], ["2.6e53", "3.25e52"]],
      [["3.9e8", "3.85e8"], ["1.5e35", "1.56e9"]],
      [["5.4e-10", "5.38e-10"], ["1.35e-8", "1.8e9"]],
      [["7e8", "7.07e8"], ["5e7", "9.28e9"]],
      [["1.6e-9", "1.62e-9"], ["5.4e-10", "1.8e-10", "3.2e-9"]],
    ],
    [
      "usaaao-21-nao-p-10",
      [["3.8e-4", "0.378 mm"], ["3.09e-4", "1.8e-4"]],
      [["-1.99", "-2"], ["1.99", "-1.93", "-3.5", "-2.74"]],
      [["0.019", "0.0192", "-0.0192"], ["0.0176", "0.038"]],
    ],
    // Wrong: the Hill radius without the 3.
    [
      "usaaao-22-nao-p-08",
      [["1.5e6", "0.01 AU"], ["2.16e6", "1.0e6"]],
      [["1.34e4", "13450"], ["6371", "7050"]],
      [["0.28", "0.284 N"], ["0.446", "0.142", "0.164"]],
    ],
    // H0 from 67 to 74 km/s/Mpc.
    [
      "usaaao-23-nao-p-02",
      [["2.62e5", "262 km/s"], ["-2.62e5", "2.8e5"]],
      [["3.7", "3750 kpc", "3.9"], ["0.05", "3.4", "5.4"]],
    ],
    // The key prints 29.7 MeV for (d).
    [
      "usaaao-23-nao-p-05",
      [["5.6e9", "5.57e9"], ["1.11e10", "2.8e9", "8.4e9"]],
      [["650", "6.5e-13 m"], ["1126", "103", "459"]],
      [["28.3", "28", "4.53e-12 J"], ["29.7", "26.7", "7.07"]],
      [["1e-31", "1.35e-31"], ["1.4e-33", "7.1e-18"]],
      [["8e7", "8.2e7"], ["5.8e7", "1.23e8", "5.6e9"]],
    ],
    // Wrong in (e): the diameter for the radius.
    [
      "usaaao-23-nao-p-06",
      [["4.39e8", "4.25e8", "4.6e8 m^3/s^2"], ["1.58e12", "1.1e7"]],
      [["9.4e-6", "9.396e-6"], ["4.7e-6", "1.88e-5"]],
      [["4.7e13", "4.67e13"], ["9.3e13", "5.22e11"]],
      [["3e5", "2.8e5", "0.31 Myr"], ["7.9e4", "1.26e6"]],
    ],
    ["usaaao-23-nao-p-07", [["6", "6.0°"], ["84", "5", "3"]], [["240"], ["60", "120", "30"]]],
    [
      "usaaao-23-nao-p-08",
      [["1.41", "1.42", "1.4142"], ["0.71", "2", "1"]],
      [["-1", "1", "-1.495e11 m"], ["0.5", "1.41"]],
      [["9.98", "10"], ["8.85", "18.5"]],
      [["180"], ["0", "90"]],
      [["90"], ["135", "45"]],
      [["252", "252.4"], ["72", "197", "342"]],
      [["207", "207.04"], ["27", "13.8", "117.75"]],
      [["4.57", "4.6"], ["-4.57", "4.34"]],
      [["0.082", "0.0825", "4.00e-7 rad/s"], ["0.0578", "0.013", "0.0405"]],
      [["-0.015", "-0.0145", "-7.03e-8 rad/s"], ["0.0145", "-0.0102"]],
    ],
    [
      "usaaao-23-nao-p-09",
      [["17.96", "18"], ["18.03", "25"]],
      [["10"], ["80", "15"]],
      [["6.25"], ["3.75", "10", "6.06"]],
      [["31.4", "31.42"], ["58.6", "47"]],
      [["14", "14.04"], ["76", "14.5"]],
      [["6.06", "6.1"], ["6.25", "5.9"]],
      [["45", "48", "46"], ["-45", "3", "180"]],
    ],
    // The key takes the shadow's tip at the Earth's centre or at its surface.
    [
      "usaaao-24-nao-p-04",
      [["3.73e8", "3.80e8", "373000 km"], ["3.844e8", "3.63e8"]],
      [["3.63e8", "363000 km"], ["3.73e8", "3.844e8"]],
      [["4.06e8", "4.055e8"], ["3.844e8", "4.1e8"]],
      [["2.8e8", "4.6e8", "280 Myr"], ["2.8e7", "5.6e8", "1.4e8"]],
      [["1.08", "1076 m/s"], ["1.018", "1.0"]],
      [["1.00", "1004 m/s"], ["1.076", "1.15", "1.02"]],
      [["150", "153", "1.53e5 m"], ["76", "95"]],
      [["4.7", "283 s"], ["2.5", "4.1", "1.7"]],
    ],
    [
      "usaaao-24-nao-p-06",
      [["2.5", "5/2"], ["0.4", "1.67"]],
      [["151", "150.9"], ["140", "167", "198"]],
      [["9.46e4", "26.3 h"], ["92900", "47300"]],
      [["10.0", "10.01"], ["9.81", "12"]],
    ],
    // Times and depths of the dips read off the light curves.
    [
      "usaaao-24-nao-p-07",
      [["13.56", "13.6"], ["13.9", "13.27"]],
      [["447", "446.7"], ["200000", "355"]],
      [["355", "5.9 min"], ["9780", "447"]],
      [["0.033", "0.0332"], ["447", "0.33"]],
      [["0.026", "26.3 ms"], ["355", "0.033"]],
      [["1.31", "1.314"], ["0.985", "0.0219"]],
      [["3.8", "13.7 km/h"], ["4.5", "171", "3.6"]],
      [["50", "50.7"], ["43.4", "57", "13.2"]],
      [["6.8", "7.1"], ["1.8", "9.5"]],
      [["42%", "0.41", "42.4"], ["31", "58", "69"]],
    ],
    [
      "usaaao-25-nao-p-04",
      [["1.50", "2.99e30 kg"], ["0.188", "0.75", "3"]],
      [["-1.1e-18", "1.11e-18"], ["-2.8e-19", "-1.4e-19"]],
      [["7.6e24", "7.55e24"], ["3.0e25", "2.4e17"]],
      [["2.4e17", "2.39e17"], ["9.6e17", "7.6e24"]],
    ],
    [
      "usaaao-25-nao-p-05",
      [["0.988", "98.8%"], ["0.981", "1"]],
      [["0.012", "1.18%"], ["0.0185", "0.988"]],
      [["2.15", "2.154 m/s"], ["2.6", "2.19", "1.52"]],
    ],
    // Sun-like stars; the collision time (c) has no box.
    [
      "usaaao-25-nao-p-06",
      [["7100", "7.29 kpc"], ["8600", "710"]],
      [["3", "3.1", "1.5e-5 rad"], ["1.75", "6.2"]],
      [["0.04", "4.1 cm", "45 mm"], ["0.02", "0.08"]],
      [["13.4", "13.8"], ["26.8", "6.7"]],
      [["0.6", "0.598"], ["1.24", "0.5", "1.67"]],
      [["0.003", "2.95e-3"], ["0.08", "339"]],
      [["13", "14", "13.5 Gyr"], ["10", "4.6"]],
    ],
    [
      "usaaao-25-nao-p-07",
      [["8.8", "8820 m/s"], ["6.7", "29.8", "36.5"]],
      [["1.03e4", "1.61 R_earth"], ["6371", "8100"]],
      [["6.5e16"], ["2.5e16", "4.0e16"]],
      [["12.5", "0.125 m/s"], ["3.1"]],
      [["4100", "4.1e6 m"], ["12300", "2050", "1025"]],
      [["7.6", "459 s"], ["15.3", "3.8"]],
      [["1.37e4", "13700"], ["27300", "4100"]],
      [["46", "45.9°"], ["10", "36", "44"]],
      [["1.06e4", "10635"], ["9860", "14300", "13700"]],
    ],
    [
      "usaaao-26-nao-p-05",
      [["8.3e7", "82.75 MPa"], ["8.0e7", "1.6e8", "7.7e7"]],
      [["2.5e6", "2.53 MPa"], ["2.75e6", "2.5e7"]],
    ],
    // Compared with the isochrones.
    [
      "usaaao-26-nao-p-06",
      [["-2", "-2.0"], ["2", "-1", "0"]],
      [["12", "13", "14 Gyr"], ["10", "8"]],
      [["5", "5000 pc", "4"], ["2", "10", "50"]],
    ],
    // The key takes 4.4 degrees between the stars and gets -4.89.
    [
      "usaaao-26-nao-p-07",
      [["8.22e5", "822 t"], ["9.42e5", "2.47e5"]],
      [["15.2", "15211 m/s"], ["14.4", "19.2", "21.8"]],
      [["68", "67.9", "2.83 days"], ["48", "33.9", "96"]],
      [["-5.0", "-4.99"], ["-4.89", "-3.48", "4.99"]],
    ],
    [
      "usaaao-26-nao-p-08",
      [["1070", "1.07 μm"], ["980", "458", "700"]],
      [["460", "458"], ["1069", "500", "420"]],
      [["2.89", "2.887"], ["2.5", "5.77"]],
      [["6.77", "6.774"], ["6", "5.77"]],
      [["6.13", "6.128"], ["6", "6.77"]],
      [["0.426", "0.43"], ["0.417", "0.5"]],
      [["6.13"], ["6", "6.77"]],
      [["0.032", "-0.0316"], ["0.026", "0.706", "0.018"]],
    ],
    // Phase 4 batch C3.
    ["onaa-10-s-p-01", [["1.28", "2.55e30 kg"], ["5.12", "0.64"]], [["5.12"], ["1.28", "6.4"]]],
    // The paper's TNT energy per tonne was that of a megatonne.
    [
      "onaa-10-s-p-04",
      [["3.54e18", "3.5e18"], ["3.54e15", "7.1e18"]],
      [["56.4", "57", "56,5"], ["5.64e7", "0.0177", "28"]],
    ],
    [
      "onaa-10-s-p-05",
      [["1.86e30", "1.9e30"], ["3.8e26", "4.6e29"]],
      [["1.27e7", "12.7 MK"], ["6.3e6", "1.5e7"]],
    ],
    [
      "onaa-12-s-p-02",
      [["3.83", "3.8"], ["0.032", "0.75", "-3.83"]],
      [["0.032", "0,0322"], ["3.83", "0.064"]],
    ],
    [
      "onaa-12-s-p-04",
      [["-1.7", "-1.698^m"], ["1.7", "-2.25"]],
      [["-2.25", "-2,247"], ["2.25", "-1.7"]],
      [["-0.034", "-0.03"], ["0.034", "-0.1"]],
    ],
    ["onaa-12-s-p-07", [["76", "75,9°"], ["84.3", "160"]], [["5"], ["5.8", "6"]]],
    // The key gives 2 min 32.4 s at the solstices, which is not the minimum.
    [
      "onaa-14-s-p-07",
      [["128", "2.13 min"], ["139.5", "64"]],
      [["139.5", "139,5 s"], ["152.4", "128"]],
      [["16.7", "16700 m/s"], ["11.2", "42.1", "12.3"]],
      [["32", "30"], ["42.1", "11.2"]],
    ],
    [
      "onaa-15-s-p-06",
      [["9.68", "9,63"], ["7.9", "11.2"]],
      [["1.27e8", "127000 km"], ["1.33e8", "3.6e7"]],
      [["14500", "14523.6 km"], ["6370", "11000"]],
    ],
    // The key has 0.99999379, a rounding slip that still passes.
    [
      "onaa-16-s-p-01",
      [["2.26e7", "22.6 Myr"], ["1.6e7", "4.5e7"]],
      [["0.99999375", "0,99999379"], ["0.999993", "0.9999", "1"]],
      [["80000", "80000,25 UA"], ["160000", "40000"]],
      [["283", "282,85 UA"], ["565", "141"]],
    ],
    ["onaa-16-s-p-02", [["0.505", "0,5"], ["0.87", "0.25"]]],
    // The key turns 66.48 degrees into 1.15 rad and gets 1.86 h.
    [
      "onaa-17-s-p-01",
      [["5e7", "4.61e7", "50 Myr"], ["5e9", "1e8"]],
      [["52.4", "-52,1°"], ["37.8", "66.5"]],
      [["48.7", "-48.2"], ["131.3", "52.4"]],
      [["23.5", "23,52°"], ["66.5", "47"]],
      [["1.9", "114 min"], ["2.55", "3.8"]],
      [["34.0", "34,1 km/s"], ["24.1", "26.3"]],
      [["26.3", "26270 m/s"], ["21.9", "25.5", "24.1"]],
      [["25.5", "25,49"], ["26.3", "22.8"]],
    ],
    [
      "onaa-18-s-p-01",
      [["17.94", "17,9^m"], ["16.4", "19"]],
      [["280", "280 ani"], ["560", "140"]],
      [["13.8", "13,80"], ["15.06", "15.1", "17.94"]],
    ],
    [
      "onaa-18-s-p-02",
      [["6083", "6100 K"], ["5778", "4500"]],
      [["3.2", "3203 nm"], ["2.4", "0.64"]],
      [["2.4", "2,4 μm"], ["3.2", "0.48"]],
    ],
    [
      "onaa-18-s-p-03",
      [["261.5", "261 K"], ["311", "185"]],
      [["11.1", "11080 nm"], ["9.3", "8.8"]],
      [["329", "328,9 K"], ["261.5", "370"]],
    ],
    [
      "onaa-19-s1-p-01",
      [["94.7", "94,8 zile"], ["115.9", "58"]],
      [["448", "450 zile"], ["583.8", "292"]],
      [["554.7", "532.5"], ["780", "390"]],
      [["115.9", "115,87 zile"], ["88", "94.7"]],
      [["584", "1.598 ani"], ["225", "448"]],
      [["780", "780,1 zile"], ["687", "545"]],
    ],
    [
      "onaa-19-s2-p-03",
      [["4.46e-3", "0,00446"], ["4.46e-6", "8.9e-3"]],
      [["8055", "8060 rad/s"], ["1282", "5696"]],
      [["1.9e-27", "1.9e-18 nm"], ["1e-21", "3.8e-27"]],
    ],
    // The printed key has 0.78, corrected by hand.
    ["onaa-21-j-p-03", [["0.44", "0,443"], ["0.78", "0.32", "2.26"]]],
    [
      "onaa-21-s-p-02",
      [["225.5", "3.76 min"], ["187.4", "229"]],
      [["187.4", "191"], ["225", "128"]],
      [["230.6", "229"], ["187.4", "225.5"]],
    ],
    [
      "onaa-22-j-p-01",
      [["2.7e7", "27 Myr"], ["1.35e7", "5.4e7"]],
      [["9e4", "1.35e13 km"], ["1.8e5", "4.5e4"]],
    ],
    ["onaa-22-s1-p-01", [["40", "40,0"], ["1600", "20"]], [["494", "4.94e8 pc"], ["988", "50"]]],
    ["onaa-22-s1-p-02", [["0.74", "0.7"], ["1", "1.7"]], [["1.7", "1,8 UA"], ["1", "0.74"]]],
    [
      "onaa-22-s2-p-02",
      [["35850", "3.585e7 m"], ["42220", "42164"]],
      [["3.07", "3070 m/s"], ["7.9", "0.46"]],
      [["7.27e-5", "7,29e-5"], ["7.27e-6", "1.46e-4"]],
      [["3"], ["2", "4"]],
      [["120", "2π/3 rad"], ["90", "60"]],
      [["73130", "73100 km"], ["42220", "88400"]],
    ],
    [
      "onaa-23-j1-p-02",
      [["8.31", "499 s"], ["16.6", "5.47"]],
      [["5.47", "328 min"], ["8.31", "5.28"]],
      [["39.5", "39,5"], ["0.025", "8.31"]],
    ],
    [
      "onaa-23-j1-p-03",
      [["30"], ["15", "60"]],
      [["5"], ["10", "2"]],
      [["10"], ["5", "30"]],
      [["2"], ["5", "3"]],
      [["5"], ["10", "30"]],
    ],
    [
      "onaa-23-j2-p-01",
      [["1305", "400 pc"], ["652", "2610"]],
      [["0.026", "26 mas"], ["0.013", "0.005"]],
    ],
    // The key's deviation is 0.5 AU, though 77.2 - 67.7 = 9.5.
    [
      "onaa-23-j2-p-03",
      [["5.2", "5,2 UA"], ["2.8", "7.8"]],
      [["77.2", "77,2 UA"], ["38.8", "76.8"]],
      [["9.5", "9,5 UA"], ["0.5", "-9.5"]],
      [["302", "301,9 ani"], ["2025", "45"]],
      [["0.167", "0,17"], ["0.4", "0.2"]],
      [["52.5", "52,65 UA"], ["63", "45"]],
      [["37.5", "37,35 UA"], ["45", "27"]],
      [["8.125", "8,13"], ["0.123", "66"]],
    ],
    [
      "onaa-23-j2-p-04",
      [["1.99", "1,98"], ["2", "7.1", "1.97"]],
      [["10", "9,95 mm"], ["6", "16"]],
      [["2"], ["0.5", "4"]],
      [["7.45", "745 cm"], ["14.9", "4.5"]],
    ],
    // The key's 21.91 does not follow from its own formula.
    [
      "onaa-23-s1-p-02",
      [["0.0154", "5.89e24 W"], ["0.333", "0.037"]],
      [["9.37", "9,36^m"], ["21.91", "4.83"]],
      [["3519", "3524 K"], ["5777", "2030"]],
      [["0.00463", "0,463%"], ["0.068", "0.0093"]],
      [["217", "216"], ["0.0046", "108"]],
    ],
    [
      "onaa-23-s2-p-02",
      [["0.0153", "0,0154"], ["0.333", "0.037"]],
      [["9.37", "9,36^m"], ["21.91", "4.83"]],
      [["3519", "3524 K"], ["5777", "2030"]],
      [["0.00463", "4.63e-3"], ["0.068", "0.0093"]],
      [["217", "216"], ["0.0046", "108"]],
    ],
    [
      "onaa-23-s1-p-03",
      [["66.55", "66,5°"], ["23.45", "47"]],
      [["0", "0°"], ["180", "90"]],
      [["366"], ["365", "1"]],
      [["66.55", "66,6°"], ["113.45", "90"]],
      [["2", "2.18", "131 s"], ["1", "4"]],
    ],
    [
      "onaa-23-s1-p-04",
      [["5.86e8", "5,9e8"], ["5.86e5", "1.4e8"]],
      [["3.98", "4"], ["2.51", "1.58"]],
      [["7.94", "7.9"], ["2", "3.98"]],
      [["17.65", "17,6 pc"], ["17.86", "31.6"]],
      [["1.38e-3", "0,0014"], ["3e-4", "1.5e-3"]],
      [["2.06e52", "702 pc^3"], ["5.16e45", "1.76e-4 pc^3", "2.06e43"]],
    ],
    // The key gets 63.1 s, 6.4, 0.16 mag and 36 s.
    [
      "onaa-23-s1-p-05",
      [["10.6", "10,6^m"], ["10", "9.4", "10.3"]],
      [["2", "2.15"], ["1", "4"]],
      [["650", "10.8 min"], ["63.1", "605"]],
      [["5.59", "5590 m/s"], ["11.2", "1.02"]],
      [["9.69", "9.7"], ["6.4", "7.8"]],
      [["0.107", "0,11^m"], ["0.16", "0.05"]],
      [["82", "80"], ["36", "40"]],
    ],
    [
      "onaa-23-s2-p-03",
      [["1.0955e7", "1,1e7"], ["1.0955e6", "2.2e7"]],
      [["2"], ["1", "-2"]],
      [["2"], ["1", "4"]],
      [["-3"], ["3", "-2"]],
      [["-1"], ["1", "-2"]],
      [["9e-9", "9.0 ns"], ["1.6e-9", "1.8e-8"]],
    ],
    [
      "onaa-23-s2-p-05",
      [["5.05e10", "5.05e7 km"], ["5.3e10", "3.5e10"]],
      [["0.0513", "51.3 pm"], ["0.0257", "0.103"]],
      [["0.00837", "8.4e-3"], ["0.0068", "0.0167"]],
    ],
    [
      "onaa-24-j1-p-01",
      [["110"], ["109", "10", "11"]],
      [["6"], ["5", "1.5"]],
      [["8"], ["0.125", "18"]],
      [["63"], ["64", "504"]],
      [["6"], ["9", "3"]],
      [["2016", "2016"], ["504", "126"]],
    ],
    [
      "onaa-24-j1-p-03",
      [["6.07e24", "6.074e21 t"], ["6.07e27", "3e24"]],
      [["5610", "5.61 g/cm^3"], ["5.61", "2800"]],
      [["3.92", "3,92 m/s^2"], ["2.08", "9.8", "0.39"]],
    ],
    [
      "onaa-24-j2-p-03",
      [["-4.2", "-4,2°"], ["4.2", "-1.5"]],
      [["99.87", "0.9987"], ["50", "99.73"]],
      [["11.6", "11,6 s"], ["5.8", "23"]],
    ],
    [
      "onaa-24-j2-p-04",
      [["0.938", "0,938^m"], ["0.96", "5.16"]],
      [["17.51", "17,54^m"], ["11.5", "23"]],
      [["69.27", "-69.27", "69,27°"], ["16.4", "20.7"]],
    ],
    [
      "onaa-24-s1-p-01",
      [["33.7", "33", "9.36 m/s"], ["25.3", "67"]],
      [["6406", "6400 km"], ["12800", "5600"]],
    ],
    ["onaa-24-s2-p-01", [["33.7", "33"], ["25.3", "67"]], [["6406", "6.4e6 m"], ["12800", "5600"]]],
    [
      "onaa-24-s1-p-02",
      [["0.42", "0,425^m"], ["0.8", "1.22", "-0.42"]],
      [["0.1", "0,098"], ["0.42", "0.15", "0.13"]],
    ],
    [
      "onaa-24-s2-p-02",
      [["0.42", "0,425^m"], ["0.8", "1.22", "-0.42"]],
      [["0.1", "0,098"], ["0.42", "0.15", "0.13"]],
    ],
    [
      "onaa-24-s1-p-03",
      [["-6.4", "-6,40°"], ["6.4", "-16.3"]],
      [["83.81", "-83,81°"], ["82.9", "96.2"]],
      [["81.12", "-81.11"], ["80.5", "98.9"]],
    ],
    // The key has -6.31e11 J and takes the square out of Kepler's third law.
    [
      "onaa-24-s1-p-04",
      [["30", "30,0"], ["60", "45", "15"]],
      [["-6.31e8", "-631 MJ"], ["6.31e8", "-6.31e11", "-1.26e9"]],
      [["5877", "5870", "5869,89"], ["7106", "3393", "6786"]],
      [["0.5"], ["0.25", "0.75"]],
      [["1.914", "1,92 ani"], ["1", "0.5"]],
      [["1.6e6", "1.595e9 m"], ["193862", "3.2e6"]],
      [["1.06e6", "1.055e6"], ["172537", "1.2e6"]],
      [["0.166", "166 m/s"], ["0.2", "0.02"]],
      [["18.64", "18,62 h"], ["13.3", "24.6"]],
      [["16622", "1.6622e7 m"], ["13572", "16965"]],
      [["33.4", "33,1 h"], ["4.62", "16.7"]],
      [["4.62", "4,59 h"], ["33.4", "8.1"]],
    ],
    // The key puts the comet at 1 AU instead of 4: 13.6 h and 0.4 arcsec.
    [
      "onaa-24-s2-p-05",
      [["217", "9.06 zile"], ["13.6", "435"]],
      [["7.04", "7''"], ["0.4", "14.1", "34.7"]],
    ],
    [
      "onaa-25-j-p-01",
      [["13.33", "13,327 h"], ["6.7", "11.9"]],
      [["12"], ["4", "20"]],
      [["8.94", "8,944"], ["12", "8"]],
      [["8"], ["4", "12"]],
      [["0.667", "2/3"], ["0.33", "0.75"]],
      [["65.5", "64,9 h"], ["24", "53"]],
      [["1.045", "1045 m/s"], ["1.45", "3.07"]],
    ],
    [
      "onaa-25-j-p-02",
      [["118.3", "118300 m"], ["59", "153"]],
      [["167.3", "167,3 km"], ["136.6", "118.3"]],
      [["136.6", "136,6 km"], ["167.3", "118.3"]],
    ],
    [
      "onaa-25-j-p-03",
      [["194.75", "1.95e5 pc"], ["97", "0.195"]],
      [["3.86", "3,86"], ["14.9", "1.97"]],
      [["3.2e14", "10.36 pc"], ["1.6e14", "3.2e13"]],
    ],
    // The key slips to a mass of 3.28e20 kg: 338 days and 1.46e-6 m.
    [
      "onaa-25-j-p-04",
      [["15.32", "1.53 cm"], ["6", "30.6"]],
      [["69.1", "225.4 ani lumină"], ["173", "27.6"]],
      [["1.62", "1,64"], ["2.24", "4.9"]],
      [["6.45e7", "6,49e7"], ["1.12e8", "1.3e13"]],
      [["291", "4.86 min"], ["338", "582"]],
      [["292.6", "29260 cm"], ["240", "585"]],
      [["47.41", "47,41°"], ["49.7", "45.1"]],
      [["82.29", "82° 17' 28''", "82.3"], ["81.72", "82.86", "7.71"]],
      [["14.4", "14590 m"], ["1.46e-6", "4.8", "9.7"]],
    ],
    [
      "onaa-25-j-p-05",
      [["75", "75,02 UA"], ["150", "114"]],
      [["64.1", "64,08 UA"], ["75", "128"]],
      [["0.52", "0,52"], ["0.48", "0.32"]],
    ],
    [
      "onaa-25-s-p-03",
      [["10", "0.01 mm"], ["5", "14.1"]],
      [["103", "1.72'"], ["51.6", "206"]],
      [["239", "240"], ["18", "305"]],
      [["87.5", "88"], ["61.9", "124"]],
    ],
    [
      "onaa-25-s-p-04",
      [["5640", "5634 K"], ["5778", "5500"]],
      [["1.1", "1,2"], ["0.1", "0.9", "1.5"]],
      [["2.8e-7", "2,9e-7"], ["84", "5.6e-7"]],
    ],
    [
      "onaa-25-s-p-05",
      [["8"], ["2", "4"]],
      [["5.83", "5,8 ani"], ["46.6", "11.7"]],
      [["3.7e11", "370 Gyr"], ["1.2e19", "1e10"]],
    ],
    // The key's 0.0409 AU for star A should be 0.0405.
    [
      "onaa-25-s-p-07",
      [["-82.28", "-82,2 km/s"], ["82.3", "-100.6"]],
      [["100.57", "100,5 km/s"], ["-100.6", "82.3"]],
      [["4.7", "4,80", "9.33e30 kg"], ["2.35", "5.4", "4.4"]],
      [["2.38", "2,43"], ["4.7", "1.19"]],
      [["2.32", "2,37"], ["2.03", "4.6"]],
      [["27", "29.19"], ["24", "13"]],
      [["24.4", "26,54"], ["29.2", "12"]],
      [["1.25", "1,17^m"], ["4.83", "1.4"]],
      [["1.36", "1.37"], ["1.17", "4.83"]],
      [["3.23", "3,15"], ["1.25", "3.36"]],
      [["3.34", "3,36"], ["3.15", "1.36"]],
      [["2.53", "2,42"], ["3.3", "3.23"]],
      [["3.3", "3,18"], ["2.53", "3.5"]],
    ],
    [
      "onaa-25-s-p-09",
      [["14", "13,7", "287 K"], ["287", "-18", "24", "302 K"]],
      [["-32", "-32"], ["32", "241"]],
      [["29", "28,7"], ["302", "14"]],
    ],
    [
      "onaa-26-j-p-01",
      [["0.2988", "109 zile"], ["0.354", "0.42"]],
      [["1.111", "1,11 ani"], ["1.31", "1"]],
      [["3.341", "3,34 ani"], ["3.95", "2.8"]],
      [["0.2355", "0.235"], ["0.409", "0.5"]],
      [["1.664", "1,66 ani"], ["0.834", "2"]],
      [["15.6", "15,6 zile"], ["27", "5.9"]],
      [["103.5", "0,283 ani"], ["152", "52"]],
      [["24.1", "24,1°"], ["24.62", "25.15"]],
      [["25.15", "25,1°"], ["24.62", "24.1"]],
      [["83.05", "83,02 km/s"], ["18.7", "82"]],
      [["81.05", "81,02 km/s"], ["16.7", "82"]],
    ],
    [
      "onaa-26-j-p-02",
      [["55.17", "55,2°"], ["34.8", "27.6"]],
      [["0.423", "0,42"], ["0.40", "0.378"]],
      [["2.646", "2,65"], ["2.5", "1.73"]],
      [["7.67", "7.66"], ["7.40", "16"]],
    ],
    [
      "onaa-26-j-p-03",
      [["15", "14.8"], ["10", "7.5"]],
      [["26.73", "26,75^m"], ["27.1", "26.36"]],
      [["10"], ["15", "5"]],
      [["24.23", "24,23^m"], ["24.63", "24"]],
      [["-4.78", "-4.775"], ["4.78", "-4.26"]],
      [["-4.26", "-4,265"], ["4.26", "-4.78"]],
      [["-2.9", "-2,8979"], ["2.9", "-1.37"]],
      [["-1.36", "-1,3644"], ["1.36", "-2.9"]],
    ],
    [
      "onaa-26-s-p-01",
      [["0.0476", "0,05"], ["0.152", "0.1716"]],
      [["0.1526", "0,15"], ["0.0476", "0.1716"]],
    ],
    [
      "onaa-26-s-p-04",
      [["5.05", "5,05''"], ["10.1", "57.8"]],
      [["-3.04", "3,04''"], ["6.07", "1.5"]],
      [["-4.04", "-4"], ["4.04", "-8"]],
    ],
    [
      "onaa-26-s-p-05",
      [["2.86", "2,863°"], ["0.05", "5.7"]],
      [["-2.86", "-2,86°"], ["2.86", "0"]],
      [["0.0292", "4.36e6 km"], ["0.0275", "0.29"]],
      [["9", "9°/h"], ["18", "27"]],
      [["3.59e-5", "3,6e-5"], ["3.3e-5", "8.4e-5"]],
      [["20.64", "20,63 h"], ["20", "10.3"]],
    ],
    // The key uses h instead of the reduced constant: 2.87e23 N/m^2.
    [
      "onaa-26-s-p-06",
      [["1.13e23", "1.13e23 Pa"], ["2.7e14", "2.3e23"]],
      [["4.22e8", "4,2e8"], ["2.4e-9", "8.4e8"]],
      [["1.62e22", "1,6e22"], ["1.1e23", "6.4e23"]],
      [["4.57e22", "4,6e22"], ["2.87e23", "1.62e22"]],
    ],
    // Phase 4 batch C4.
    // Fast rotator only; the slow one is warmer.
    ["ioaa-07-16", [["210", "209 K"], ["249", "177"]]],
    ["ioaa-07-17", [["2.89e-7"], ["5.8e-7", "1.45e-7"]], [["6.2e-7"], ["3.1e-7", "-6.2e-7"]]],
    // The key slips to 0.956e-9 rad.
    [
      "ioaa-07-18",
      [["9.78e-10", "2.02e-4''"], ["1.97e-3''", "4.9e-10"]],
      [["2.54e-7", "0.0524''"], ["2.08e-7", "3.1e-7"]],
    ],
    [
      "ioaa-08-06",
      [["173", "-173 km/s"], ["86.5", "3e5"]],
      [["1.4e6", "1.41e6 M_sun"], ["7e5", "2.8e6"]],
    ],
    [
      "ioaa-08-10",
      [["0.84", "5.84e5 km"], ["1.68", "0.61"]],
      [["0.61"], ["1.22", "0.84"]],
      [["0.61", "1.21e30 kg"], ["0.46"]],
      [["0.46"], ["0.61"]],
    ],
    [
      "ioaa-08-11",
      [["1.511e8", "1.01 AU"], ["1.496e8"]],
      [["3.94e5"], ["3.84e5", "4.03e5"]],
      [["91.75", "91.7%"], ["95.8", "93.4"]],
    ],
    // Vega's 130 L_sun and 7.76 pc come from the official solution.
    [
      "ioaa-08-12",
      [["1.296e8", "1.3e8", "130 Mpc"], ["2.3e8", "7.76", "1.2e8"]],
      [["1.41e10", "1.41e10 yr", "14.1 Gyr"], ["1.33e10", "7.05e9"]],
    ],
    ["ioaa-08-13", [["1.097"], ["1.0", "0.57"]], [["0.57"], ["0.51", "1.097"]]],
    ["ioaa-08-14", [["5e4", "5.0e4 kg"], ["1e5"]], [["-1e12", "-1.0e12 J"], ["1e12", "-2e12"]]],
    ["ioaa-08-15", [["6.6e11"], ["1.3e12", "3.3e11"]], [["8.24e10"], ["1.6e11", "5.2e10"]]],
    [
      "ioaa-08-17",
      [["7.46"], ["8.22", "7.91"]],
      [["7.91"], ["8.52", "7.46"]],
      [["7.69"], ["8.14", "7.91"]],
      [["12090", "1.2e4 K"], ["9500", "14000"]],
    ],
    [
      "ioaa-08-18",
      [["1.146", "1.15°", "0.02 rad"], ["2.3", "0.57"]],
      [["3", "3.4", "4.7 m"], ["1.5", "10"]],
    ],
    ["ioaa-09-04", [["0.6", "58 cm"], ["0.55", "0.3"]], [["2.7", "2.6 m"], ["2.4", "3"]]],
    // The chord is sqrt(3) R; the range is along the surface.
    [
      "ioaa-09-16",
      [["0.5", "3185 km"], ["1.5", "1"]],
      [["2.094", "13340 km"], ["1.732", "1.047"]],
      [["0.5"], ["0.52", "0.866"]],
      [["55.7", "3340 s"], ["84.5", "42.2"]],
    ],
    ["ioaa-09-17", [["43.7", "43700 pc"], ["6.1", "21.9"]], [["6.1", "6.1 kpc"], ["43.7", "5.4"]]],
    ["ioaa-10-04", [["1.6"], ["4.8", "3.2"]], [["4.8"], ["1.6", "6.4"]]],
    ["ioaa-10-10", [["0.189", "18.9%"], ["0.37", "0.435"]], [["0.0067"], ["0.082", "0.05"]]],
    [
      "ioaa-10-16",
      [["35.26", "35.3°", "0.615 rad"], ["54.7", "45"]],
      [["20.21", "20.2 km/s"], ["24.1", "14.3"]],
      [["10.73", "10.7°"], ["79.3", "35.3"]],
    ],
    [
      "ioaa-10-17",
      [["11"], ["10", "12"]],
      [["4"], ["3", "8"]],
      [["27"], ["9", "26"]],
      [["8"], ["9", "10"]],
      [["2.56"], ["5.12", "1.28"]],
    ],
    // Two star ages.
    ["ioaa-11-11", [["17.3", "17.2"], ["18.3", "16.3"]], [["20.8", "21"], ["21.8", "19.8"]]],
    [
      "ioaa-11-16",
      [["7.2e5", "7.5e5 km"], ["1.44e6", "3.6e5"]],
      [["1.73e30", "1.8e30 kg"], ["8.7e29", "2.3e30"]],
      [["6.45e6", "0.043 AU"], ["3.2e6", "1.3e7"]],
    ],
    // The key writes 12.66 for 12.86 MeV.
    [
      "ioaa-12-06",
      [["12.86", "2.06e-12 J"], ["12.66", "5.49"]],
      [["2.29e-3", "0.229%"], ["2.254e-3", "4.58e-3"]],
    ],
    ["ioaa-12-08", [["3.5", "3.5%"], ["7", "1.75"]], [["-3.24", "-3.2"], ["3.24", "-2.5"]]],
    [
      "ioaa-12-09",
      [["0.3655", "0.366"], ["0.36", "0.37"]],
      [["0.0595", "0.06"], ["0.057", "0.065"]],
      [["0.425"], ["0.42", "0.306"]],
    ],
    // The statue's 39.6 m comes from the official solution.
    [
      "ioaa-12-15",
      [["0.00548", "-0.00548", "5.477e-3"], ["0.00274", "0.011"]],
      [["37.06", "37.1"], ["39.6", "42.3", "36"]],
    ],
    // Constants from the official solution; 2.5 is read at 3e4 ly, not the printed 3e3.
    [
      "ioaa-12-17",
      [["8.15e7", "8.2e7", "81.5 Myr"], ["4.1e7", "1.6e8"]],
      [["6.55", "6.5", "6550 kpc"], ["8.2", "3.3"]],
      [["657.79", "657.8"], ["656.78", "656.28", "657.28"]],
      [["656.78", "656.8"], ["657.79", "656.28", "655.3"]],
      [["1.08e11", "1.1e11"], ["3.8e8", "1.08e10", "1.3e11"]],
      [["5.55e9", "5.3e9", "5.8e9"], ["3.6e10", "1.08e11", "6.3e9"]],
    ],
    [
      "ioaa-12-11",
      [["0.00271", "2.71 mas"], ["0.0054", "0.00136"]],
      [["11.87", "11.86 years"], ["12", "5.9"]],
    ],
    ["ioaa-12-13", [["189", "0.189 km/s"], ["378", "463"]], [["11.72", "11.7°"], ["78.3", "5.9"]]],
    // The key leaves out cos(declination): 2.044 days.
    [
      "ioaa-12-14",
      [["0"], ["7.4", "90"]],
      [["270"], ["90", "180"]],
      [["2.06", "2.061 days"], ["2.044", "2"]],
    ],
    // The key adds the extinction.
    [
      "ioaa-13-04",
      [["57.5", "53.7 kpc"], ["64.5", "45"]],
      [["51", "51.3", "47.9 kpc"], ["64.5", "60.3", "57.5"]],
    ],
    ["ioaa-13-05", [["72", "72.4"], ["75", "67.8"]], [["13.6", "13.5 Gyr"], ["13.9", "13.8"]]],
    [
      "ioaa-13-06",
      [["132", "132 pc"], ["264", "13.2"]],
      [["7.4e27", "19.3 L_sun"], ["3.7e27", "7.4e34"]],
      [["1.35e11", "1.94 R_sun"], ["2.7e11", "6.9e10"]],
    ],
    ["ioaa-13-08", [["5.44"], ["5.75", "6.19"]], [["6.19"], ["5.44", "6.5"]]],
    // Classical Doppler gives 160800 km/s and more than c.
    [
      "ioaa-13-15",
      [["121390", "1.21e5"], ["160800"]],
      [["40.5", "40.5%"], ["53.6"]],
      [["1660", "1.66 Gpc"], ["2200"]],
      [["182740"], ["308700"]],
      [["60.9"], ["103"]],
      [["2500"], ["4230"]],
      [["275040"], ["1.14e6"]],
      [["91.7"], ["380"]],
      [["3770"], ["15600"]],
    ],
    // The key prints the critical density, 8.6e-27.
    [
      "ioaa-13-16",
      [["2.8e-27", "2.75e-27"], ["8.6e-27", "1.4e-27"]],
      [["3835", "3840 km/s", "4130"], ["6780", "2712"]],
      [["1.8e-13"], ["8.8e-19", "3.6e-13"]],
    ],
    [
      "ioaa-13-17",
      [["2.46", "3.68e8 km"], ["1.23", "2.76"]],
      [["0.495"], ["0.52", "0.46"]],
      [["3.86", "3.85 years"], ["2.46", "1.9"]],
      [["1.35"], ["0.79", "3.86"]],
    ],
    ["ioaa-13-18", [["3.6e15"], ["1.2e15", "7.2e15"]], [["1.4e-3", "0.14%"], ["2.8e-3", "714"]]],
    // The key prints 11.7 km/s.
    [
      "ioaa-13-20",
      [["11.2", "11200 m/s"], ["11.7", "7.9"]],
      [["42.1", "42.3 km/s"], ["29.8", "44"]],
      [["12.3", "12.4 km/s"], ["16.6", "29.8"]],
    ],
    // The key tilts the lowered horizon: 2.935 and 2.931 min, 3.354 s.
    [
      "ioaa-14-13",
      [["3", "3.01 min", "181 s"], ["2.13", "2"]],
      [["3.01"], ["2.935", "2.931"]],
      [["4.4", "4.5 s"], ["3.354", "527"]],
      [["55.58", "55.6 m"], ["39.3", "27.8"]],
      [["7"], ["14", "3.5"]],
      [["42.9"], ["47.1", "45"]],
      [["87.9"], ["92.1", "85.8"]],
    ],
    [
      "ioaa-14-14",
      [["44"], ["43", "-44", "46"]],
      [["150"], ["30", "-150", "155"]],
      [["9.13", "9130 m/s"], ["7.9", "11.2", "9.3"]],
      [["30"], ["60", "45"]],
      [["9.13"], ["7.9", "3.34"]],
      [["3.34", "3.35"], ["9.13", "5.6"]],
      [["131", "131.1", "2.185 h"], ["84.5", "155", "262"]],
      [["10.7", "10.72"], ["9.95", "11.5", "-10.7"]],
    ],
    [
      "ioaa-15-16",
      [["5"], ["25", "10"]],
      [["3"], ["9", "6"]],
      [["150", "2.618 rad"], ["30", "60"]],
    ],
    ["ioaa-15-17", [["53.13", "53", "0.927 rad"], ["36.9", "127"]]],
    [
      "ioaa-15-18",
      [["1.16e45", "1.2e45"], ["2.3e45", "1.16e44"]],
      [["7.66e23", "7.7e23 J/K"], ["3.8e26", "7.0e22"]],
    ],
    [
      "ioaa-16-03",
      [["3000", "2999"], ["3010", "2990"]],
      [["8196", "8200", "8193 K"], ["8000", "2.732"]],
      [["3.5", "3.51 eV"], ["1.06", "7"]],
    ],
    ["ioaa-16-04", [["80", "79.9°"], ["70", "10"]], [["20"], ["-20", "10"]]],
    [
      "ioaa-16-06",
      [["0.89", "0.8904"], ["1.123", "0.752"]],
      [["4.41e10", "63.4 R_sun"], ["8.8e10", "4.95e10"]],
      [["4.95e10"], ["4.41e10", "9.9e10"]],
      [["6.51e-10", "5.9e-10"], ["1.15e-9", "3.2e-10"]],
      [["298", "314 pc"], ["335", "149"]],
    ],
    [
      "ioaa-16-07",
      [["100", "-100"], ["20", "101"]],
      [["101", "1.01 m"], ["100", "99"]],
      [["0.5", "5 mm"], ["1", "2"]],
      [["0.5"], ["1", "0.25"]],
      [["9.7", "10"], ["97", "5"]],
    ],
    [
      "ioaa-16-08",
      [["12180", "12330"], ["9.7e3", "6090"]],
      [["100", "100.4"], ["201", "50"]],
      [["3813", "3870"], ["1913", "7650"]],
    ],
    // With the dry mass instead of the full one the apogee is 41555 km.
    [
      "ioaa-16-09",
      [["28860", "2.89e7 m", "29009"], ["41555", "35230"]],
      [["0.683"], ["0.757", "0.645"]],
      [["8.37", "502 min"], ["6.9", "16.7"]],
    ],
    ["ioaa-16-10", [["547.3", "8.19e10 km"], ["1095", "274"]]],
    [
      "ioaa-16-11",
      [["0.007", "7 ms"], ["0.014", "0.42"]],
      [["143", "142.86", "166.7 Hz"], ["71", "6.9"]],
      [["1"], ["0.8", "2"]],
      [["2.5", "0.0025 Hz"], ["1.25", "0.2"]],
      [["0.359"], ["0.18", "0.299"]],
      [["1996", "2 kHz"], ["998", "3667"]],
      [["6352", "6.35 kHz"], ["3176", "3667"]],
      [["31", "26.4 M_sun"], ["62", "9"]],
    ],
    [
      "ioaa-16-12",
      [["0.266", "3.97e10 m"], ["0.24", "1.0"]],
      [["0.852"], ["0.92", "0.987"]],
      [["2.3"], ["2.0", "4.6"]],
      [["1.21", "7700 km"], ["1.31", "8.7"]],
    ],
    // 0.533 forgets the size of the Earth; half-widths are refused.
    [
      "ioaa-17-02",
      [["0.527", "0.528°"], ["0.533", "0.264", "0.537"]],
      [["0.537", "0.538°"], ["0.533", "0.268", "0.527"]],
    ],
    // The wrong sign of the velocity gives 6.0 kpc.
    ["ioaa-17-03", [["14.5", "14500 pc"], ["6", "15.3"]], [["22.6", "22.7 kpc"], ["14", "6"]]],
    [
      "ioaa-17-08",
      [["19.86", "19.9 years"], ["20.655", "8.45"]],
      [["242.7", "243°"], ["117.3", "602.7"]],
    ],
    [
      "ioaa-17-09",
      [["1055", "1050 km/s"], ["412", "448"]],
      [["1492", "1487 km/s"], ["1055", "2110"]],
    ],
    // The key rounds the plate scale to 3.4 for part d).
    [
      "ioaa-17-10",
      [["3.44", "3.4377"], ["206", "0.0573"]],
      [["8.68", "521 s"], ["8.33", "11.1"]],
      [["11.1", "667 s"], ["8.68", "4.2"]],
      [["6505", "6589"], ["13010", "6259", "14545"]],
    ],
    [
      "ioaa-17-11",
      [["245", "245.1", "4.28 rad"], ["115", "243"]],
      [["998", "999 kpc"], ["710", "1420"]],
      [["3.95e12", "3.97e12"], ["1.98e12", "7.9e12"]],
    ],
    // The key slips in the sidereal time: 21h 58min and 73.75 E.
    [
      "ioaa-17-12",
      [["21.63", "21.64 h"], ["2.37", "14.4"]],
      [["21.99", "21.967"], ["0.717", "18"]],
      [["73.3", "73.75"], ["-73.3", "144.4", "75"]],
      [["4", "4.017"], ["-24.05", "4.3"]],
    ],
    // tau from the star's radius alone is 0.115 days.
    [
      "ioaa-17-13",
      [["0.128", "3.07 h"], ["0.115", "0.256"]],
      [["0.933", "0.931 days"], ["0.839", "1.87"]],
      [["31.2", "1.99e8 m"], ["29.1", "62.4"]],
      [["1.18"], ["1.27", "0.59"]],
      [["3"], ["2", "1"]],
      [["52.2", "3.33e8 m"], ["75.3", "104"]],
      [["6.21"], ["1.05", "15.1"]],
    ],
    // Without cos(latitude) the hill is 1021 m high.
    ["ioaa-18-04", [["602", "0.6 km"], ["1021", "422"]], [["87.6", "87.7 km"], ["114", "175"]]],
    [
      "ioaa-18-06",
      [["8.2e-5", "8.5e-5 J"], ["1.6e-4", "3.3e-4"]],
      [["5e-3", "7.3 mJ"], ["5e-2", "8.2e-5"]],
    ],
    // Half of the light is 16.9 mag.
    [
      "ioaa-18-08",
      [["16.1", "16.11"], ["16.9", "17.6"]],
      [["2.4e8", "2.27e8"], ["1.2e8", "4.8e8"]],
      [["2.1e8", "2.08e8"], ["6.2e8", "1.25e8"]],
    ],
    [
      "ioaa-18-09",
      [["42", "41.8", "0.7 min"], ["1.39", "84"]],
      [["1.34", "1340 MHz"], ["1.42", "1.5056"]],
      [["1.96e-3", "1.96 mJy"], ["2.5e-3", "3.2e-3"]],
      [["0.402", "4.02e5 Hz"], ["0.134", "0.426"]],
      [["6.8", "6.9", "24700 s"], ["2.27", "20.4"]],
    ],
    // The key prints 3617 BCE for Altair.
    [
      "ioaa-18-10",
      [["34.2", "34.196", "0.597 rad"], ["30", "33.8"]],
      [["4.485", "4.49 pc"], ["2.55", "12.8"]],
      [["35.07"], ["54.93", "19.3"]],
      [["54.3"], ["35.7", "39.6"]],
      [["2"], ["1", "4"]],
      [["240.09", "240.087°"], ["60.09", "119.9"]],
      [["-27.95", "-27.9°"], ["27.95", "-28.5"]],
      [["783200", "7.83e5"], ["781200e3", "363700"]],
      [["363700", "0.364 Myr"], ["361.7", "783200"]],
      [["40.75"], ["35.3", "76.1"]],
    ],
    [
      "ioaa-18-11",
      [["14.42", "14.46 Gyr"], ["13.8", "9.6"]],
      [["8.64e-27", "8.59e-27"], ["2.9e-27", "1.7e-26"]],
      [["-1"], ["1", "0"]],
      [["5.4e-44", "5.39e-44 s"], ["1.35e-43", "1.6e-35"]],
      [["1.22e19"], ["2.44e19", "3.06e19"]],
      [["1.3", "1 s"], ["0.66", "2.6"]],
    ],
    // Phase 4 batch C5.
    [
      "ioaa-19-02",
      [["17", "16.6", "0.0166''"], ["1660", "8.3", "0.17"]],
      [["0.026", "26 μas"], ["0.26", "0.013"]],
    ],
    // The shadow's radius instead of its diameter doubles the size.
    [
      "ioaa-19-03",
      [["1.1", "1.12", "7200 km"], ["2.25", "0.92", "1"]],
      [["1", "6400 km"], ["2", "0.82", "1.12"]],
    ],
    [
      "ioaa-19-04",
      [["0.16", "0.161 mag"], ["0.08", "-0.16", "0.07"]],
      [["0.25", "0.252"], ["0.161", "0.08", "0.24"]],
    ],
    // Photon energy 3kT or 2.7kT.
    [
      "ioaa-19-05",
      [["2.3e-6", "2.33 μW"], ["5.8e-7", "9.3e-6"]],
      [["2.1e16", "2.06e16", "2.29e16"], ["6.2e16", "5.2e15"]],
      [["3430", "3400 ani", "1.08e11 s"], ["13700", "1715"]],
    ],
    // The key prints the inverse ratios in c) and d).
    [
      "ioaa-19-07",
      [["1365.9", "1361", "1.367 kW/m^2"], ["1412.7", "5464", "683"]],
      [["1413", "1408"], ["1321", "1366", "1389"]],
      [["1321", "1317"], ["1413", "1366", "1343"]],
      [["1.069", "1.07"], ["1.034", "0.935", "1"]],
      [["1.0009", "1.00094"], ["0.9991", "1.0037", "1.00105", "1"]],
      [["1.0037", "1.0038"], ["0.9963", "1.0009", "1.0042", "1"]],
    ],
    [
      "ioaa-19-08",
      [["4"], ["0.25", "16", "2"]],
      [["1", "0.986", "0.99 mag"], ["0.49", "0.908", "0.246"]],
      [["0.33", "0.335"], ["0.167", "0.308", "0.67"]],
      [["0.4", "0.39"], ["0.594", "0.196", "0.098"]],
      [["0.1", "0.098"], ["0.149", "0.392", "0.049"]],
    ],
    // The paper accepts 5%; half the period of the W UMa star is the usual slip.
    [
      "ioaa-19-11",
      [["0.29", "0.2855"], ["0.145", "0.58"]],
      [["2.2", "2.19", "52.8 h"], ["1.1", "4.4"]],
      [["2.21", "2.2"], ["1.1", "4.4"]],
      [["0.49", "0.486"], ["0.98", "0.245"]],
      [["1.1", "1.09"], ["0.55", "2.2"]],
      [["1.49", "1.48"], ["0.74", "2.98"]],
      [["0.55", "0.56"], ["0.28", "1.1"]],
      [["8.1", "8.15"], ["4.06", "16.2"]],
    ],
    [
      "ioaa-19-13",
      [["96", "96.15", "9.62e7 pc"], ["48", "192"]],
      [["2.8", "2.79 Mpc"], ["1.4", "5.6", "160"]],
      [["2.4e15", "2.28e15", "4.77e45 kg"], ["4.8e15", "7.2e15", "1.2e15"]],
      [["480", "460", "455"], ["960", "240"]],
    ],
    [
      "ioaa-20-01",
      [["8.58", "8.6", "0.1497 rad"], ["4.29", "31.3", "8.53"]],
      [["0.3", "0.295"], ["0.59", "0.15"]],
      [["98.5", "0.985", "98.14"], ["97.1", "1.46", "99.3"]],
    ],
    // Ratios read off the light curve; 16/10 compares X with the whole system.
    [
      "ioaa-20-04",
      [["1.5", "1.45", "3/2"], ["0.67", "2.25", "5", "1.67"]],
      [["1.67", "5/3", "1.7"], ["0.6", "1.5", "1.6", "0.625"]],
    ],
    // The key takes kT in d); the mean is 3kT/2.
    [
      "ioaa-20-05",
      [["4", "4.3", "1.34e17 m"], ["8.7", "3.24", "5.46"]],
      [["1e13", "66.8 AU"], ["1e29", "1e12"]],
      [["3000", "3200 ani", "1e11 s"], ["6340", "4500"]],
      [["0.9", "1.3", "0.86", "1.4e-19 J"], ["0.43", "2.6", "8.6"]],
      [["-0.1"], ["0.1", "-4.1", "-2.1", "1.9"]],
    ],
    // The antipode of the radiant lies on the path of the first meteor.
    [
      "ioaa-20-07",
      [["21.347", "21.35 h"], ["5.3", "13.32", "21.31", "4.7"]],
      [["202", "201.94"], ["21.9", "158", "22"]],
      [["-14", "-13.96"], ["14", "76"]],
      [["16.734", "16.75"], ["1.96", "4.61", "25.96"]],
      [["-67.2", "-67"], ["67.2", "-22.8"]],
    ],
    // Spans and wind speed are read off the velocity map.
    [
      "ioaa-20-08",
      [["6.77e7", "67700 km"], ["6.72e7", "6.4e7", "7.15e7"]],
      [["6.4e7", "64000 km"], ["6.77e7", "6.26e7", "7.3e7"]],
      [["0.87", "0.85"], ["0.5", "0.75"]],
      [["3.7e-5", "3.9e-5"], ["1.9e-5", "7.5e-5", "5e-5"]],
      [["-8.3e-5"], ["8.3e-5", "-1.2e-4", "1.58e-4", "-2.3e-5"]],
      [["-6", "-6.2", "-0.1085 rad"], ["6.2", "-12.5", "-3.1"]],
    ],
    [
      "ioaa-21-02",
      [["5.43", "5.2", "5.5 °C"], ["278.6", "120.8", "-18.3", "58"]],
      [["-18.34", "-18", "-18.5 °C"], ["18.3", "254.8", "5.4", "-67"]],
      [["12.53", "12.3", "13 °C"], ["43.4", "285.7", "5.4", "39"]],
    ],
    // The official solution stops before 3.3.
    [
      "ioaa-21-03",
      [["3.55", "3.54", "3544 m/s"], ["2.51", "5.02", "2.04"]],
      [["-2.1e11", "-2.095e11 J"], ["2.1e11", "-1.05e11", "-3.14e11", "-4.2e11"]],
      [["4.1", "4100 m/s"], ["5.02", "3.55", "2.04"]],
    ],
    [
      "ioaa-21-04",
      [["1820", "1.82e3"], ["7290", "48900", "1930"]],
      [["48900", "4.9e4"], ["1820", "1.96e5"]],
      [["83.9", "84", "4.07e-4 rad"], ["68.8", "168", "41.9"]],
      [["0.0516", "51.6 mas"], ["0.0258", "0.063", "0.103"]],
      [["290.5", "291 Jy"], ["145", "255.7", "313"]],
    ],
    // The key rounds the star's 0.018 km/s to 0.02 and prints 40 km/s.
    [
      "ioaa-21-06",
      [["580", "580.2 nm", "0.58 μm"], ["1.45", "504"]],
      [["28.55", "28.5", "93.1 ly"], ["35.03", "57.1"]],
      [["6.02", "6"], ["10.58", "8.3", "5.6"]],
      [["43.644", "43.645", "43.643"], ["43.65", "43.64", "43.662"]],
      [["35.8", "36", "37.8"], ["40", "71.6", "18"]],
      [["0.48", "0.485", "7.25e10 m"], ["0.39", "0.97", "0.12"]],
      [["147", "0.4 yr"], ["105", "73.6", "294"]],
    ],
    // The wavelengths of the two minima are read off the spectrum.
    [
      "ioaa-21-07",
      [["-82.2", "-91", "-105"], ["82.2", "-110", "100.5"]],
      [["100.5", "110", "123"], ["-100.5", "82.2", "200"]],
      [["37.868", "37.9", "7.53e31 kg"], ["39.3", "4.92", "40.9", "4.74"]],
      [["19.177", "19.2"], ["18.69", "9.6", "19.9"]],
      [["18.691", "18.7"], ["19.18", "9.3", "19.4"]],
      [["30880", "3.085e4"], ["2.82e4", "3.53e4"]],
      [["28230", "2.82e4"], ["3.09e4", "3.22e4"]],
    ],
    // The key's Moon, 0h 50m 52s and 1°33'43'', does not follow from its own formulas.
    [
      "ioaa-21-08",
      [["1.502", "1.49", "1500 m"], ["0.74", "3"]],
      [["32.87", "32.78", "0.5737 rad"], ["33.54", "3.66", "57.1"]],
      [["0.871", "0.8709"], ["0.848", "13.06", "0.756"]],
      [["0.82", "0.819"], ["1.562", "-0.82", "4.88", "8.85"]],
    ],
    [
      "ioaa-21-10",
      [["12.97", "13", "778 min"], ["6.49", "25.9", "4.13"]],
      [["2.3", "2.31", "55.4 h"], ["18.5", "0.29", "0.73"]],
    ],
    [
      "ioaa-21-11",
      [["7195", "7.2 km/s"], ["7905", "11180", "7.2", "8450"]],
      [["0.414", "0.41"], ["0.707", "0.586", "0.293"]],
    ],
    [
      "ioaa-21-13",
      [["716", "717", "716.8"], ["179000", "1434", "25424"]],
      [["2.08", "2.1", "0.0208"], ["1.23", "4.16", "0.068"]],
    ],
    [
      "ioaa-21-14",
      [["7.824", "7.8"], ["8.82", "5.24", "77.8"]],
      [["25.9", "26", "0.259"], ["-25.9", "125.9", "12.6"]],
      [["84.84", "85", "1.48 rad"], ["5.16", "82.7"]],
    ],
    // The key also prints 2T/Tpl for B.5, the square root of the ratio.
    [
      "ioaa-21-15",
      [["1"], ["1.5", "0.667", "0.5"]],
      [["1"], ["2", "-1", "3"]],
      [["1"], ["2", "-1", "5"]],
      [["2.1e-34", "2.06e-34"], ["1.4e-17", "1.03e-34", "1.29e-33"]],
      [["2.1e-6", "2.06e-6"], ["1.4e-3", "1.03e-6", "1.29e-5"]],
      [["0.05", "5 cm", "3.75 cm", "7.51 cm"], ["0.025", "0.1", "3.2e-4"]],
    ],
    [
      "ioaa-22-02",
      [["4.4", "4.39 ani"], ["3.67", "4", "2.2", "44.7"]],
      [["0.53", "0.532", "53.2%"], ["0.563", "0.516", "0.5", "0.55"]],
    ],
    // The diameters instead of the radii double the speeds.
    [
      "ioaa-22-03",
      [["50", "49.8", "5e4 m/s"], ["99.6", "56.9", "25"]],
      [["57", "56.9"], ["49.8", "113.8", "53.3"]],
    ],
    // The key prints 70 km/s and 5.3e16 s.
    [
      "ioaa-22-04",
      [["700", "7e5 m/s"], ["70", "1903", "1000"]],
      [["17", "16.8", "5.3e17 s"], ["1.68", "9.78", "46.6"]],
    ],
    // The key's 5978 K does not follow from Wien's law.
    [
      "ioaa-22-06",
      [["5796", "5800 K", "5.8 kK"], ["5978", "4830"]],
      [["4830", "4833 K"], ["5796", "4980"]],
      [["1.45", "2.17e11 m"], ["0.815", "1.19", "0.985", "2.9"]],
      [["40.7", "8.09e31 kg"], ["20.35", "27.8", "44.9"]],
      [["29.1", "29.3", "29"], ["11.5", "20.35", "24.6"]],
      [["11.6", "11.4", "11.7"], ["29.1", "20.35", "16.1"]],
    ],
    [
      "ioaa-22-10",
      [["3.04e-5", "3e-5", "6.05e25 kg"], ["5.5e-2", "1.52e-5", "1.66e-8"]],
      [["0.018", "0.0181", "1.14e21 kg/s"], ["0.036", "0.0045", "9.8e-6"]],
    ],
    // The holes turn with the sphere during the 37 days.
    [
      "ioaa-22-11",
      [["0.665", "1e11 m", "9.95e10 m"], ["0.47", "1.21", "0.595", "8.7"]],
      [["7.65e25", "7.7e25 W"], ["1.15e26", "3.8e26", "2.3e25"]],
      [["1.43e5", "143000 ani", "4.5e12 s"], ["7.1e5", "2.1e5"]],
      [["82", "-82", "82.2"], ["72.6", "206", "74.9", "100"]],
      [["198", "198.2 zile", "0.542 yr"], ["243", "118", "175"]],
      [["7.65e-4", "0.000765"], ["1.53e-3", "1.9e-4", "3.06e-3"]],
      [["52.3", "52.4", "0.91 rad"], ["119.5", "67.2", "186.7", "173.3"]],
    ],
    [
      "ioaa-22-12",
      [["5.3e17", "5.35e17 kg"], ["1.93e18", "2.14e18", "1.24e18"]],
      [["1.9e18", "1.94e18"], ["5.35e17", "7.7e18", "1.24e18", "2.47e18"]],
    ],
    // The key puts 1/γ² = 0.0975 where γ belongs and prints 1.8e9 and 770.
    [
      "ioaa-22-13",
      [["1521", "1500"], ["1.8e9", "39", "59319", "770"]],
      [["6.6e-4", "1/1521"], ["770", "0.0256", "1521"]],
    ],
    [
      "ioaa-23-02",
      [["1.8e4", "17.9 kT", "2e4"], ["2841", "3.28e7", "3.57e4"]],
      [["1.1", "1.102 mm", "1.2"], ["0.326", "0.6", "25.7", "2.2"]],
    ],
    [
      "ioaa-23-05",
      [["5.75e-10", "5.8e-10"], ["6.4e-27", "8.27e-10", "2.5e-10"]],
      [["0.32", "0.317"], ["1.317", "2.286", "0.512", "0.23"]],
    ],
    [
      "ioaa-23-07",
      [["7.34", "7.3", "7.33", "0.128 rad"], ["3.67", "5.05", "7.2", "6.19"]],
      [["56", "58", "0.56"], ["50", "54", "65.6"]],
      [["37", "37.1", "36"], ["74", "18.5", "80"]],
    ],
    // An order-of-magnitude answer.
    [
      "ioaa-23-08",
      [["6.4e14", "6.36e14"], ["3.2e14", "1.6e14", "2.57e15"]],
      [["86", "100", "76.6"], ["172", "43", "0.86", "1000"]],
    ],
    // The lower limit in d) is the result of c).
    [
      "ioaa-23-10",
      [["64.19", "64.2", "64"], ["48.8", "2.35", "44.44", "65.1"]],
      [["1.18", "1.17", "70.6 min"], ["0.943", "0.787", "0.588"]],
      [["27", "26.7", "26.4"], ["33.3", "39.9", "13.4"]],
      [["40", "39.9", "39.5"], ["26.7", "33.3"]],
    ],
    // The free path uses the electron density.
    [
      "ioaa-23-11",
      [["1.5e13", "1.53e13", "3.05e43 kg"], ["1.1e13", "1.66e13", "3.1e13"]],
      [["480", "500", "1.48e25 m"], ["574", "240", "339"]],
      [["1.87e-22", "1.9e-22", "1.17 meV"], ["1.13e-22", "1.06e-22", "3.77e-23"]],
      [["2.8e-22", "2.7e-22", "1.75 meV"], ["1.7e-22", "1.87e-22", "2.24e-22"]],
    ],
    // Minus signs: the orbit shrinks and Dimorphos slows down.
    [
      "ioaa-23-12",
      [["-10", "-9.9", "-594 s"], ["10", "-3.3", "-33", "-5"]],
      [["0.011", "0.0107", "0.0115", "1.1%"], ["0.0154", "0.0201", "0.0047"]],
      [["-2.7", "-2.8", "-2.71e-3 m/s"], ["2.7", "-0.82", "-1.9", "-3.5"]],
    ],
    [
      "ioaa-23-13",
      [["0.319", "0.32", "6.34e29 kg"], ["0.55", "0.638", "0.25"]],
      [["0.55", "0.551", "0.56"], ["0.25", "0.53", "0.58", "0.319"]],
      [["0.25", "0.251", "0.26"], ["0.55", "0.319", "0.28"]],
    ],
    // With μ_e = 1 the radius would be 4560 km.
    [
      "ioaa-24-04",
      [["-1/3", "-0.333", "-0.33"], ["1/3", "0.333", "-3", "-0.667"]],
      [["1.44e6", "1436 km", "1.436e6 m"], ["4.56e6", "2.87e6", "1.28e6"]],
    ],
    // Wien's law with exactly 3 K gives z = 8.66.
    [
      "ioaa-24-05",
      [["9", "8.66", "8.7"], ["10", "9.66", "29"]],
      [["0.3", "0.295", "0.31", "9.3e15 s"], ["0.44", "0.255", "1.4", "0.931"]],
    ],
    // The paper accepts 21.7 to 22.1.
    [
      "ioaa-24-06",
      [["2.25", "2.254", "135 arcsec/mm"], ["0.444", "1.127", "4.51"]],
      [["15400", "1.54e4", "15000", "16000"], ["19600", "61600", "7700"]],
      [["21.9", "21.86", "21.7", "22.07"], ["21.49", "19.84", "20.6", "12.84"]],
    ],
    [
      "ioaa-24-07",
      [["-37.1", "-37.3", "-37", "-0.6475 rad"], ["37.1", "-52.9", "-66.5", "-23.5"]],
      [["-50.4", "-50.5", "-50", "-0.88 rad"], ["50.4", "-39.6", "-37.1", "-53.1"]],
    ],
    // The ring radiates from both faces.
    [
      "ioaa-24-09",
      [["4.7e29", "5e29", "1230 L_\\odot"], ["9.4e29", "1.42e30", "2.4e29"]],
      [["5.3e-10", "5e-10", "0.52 nm"], ["4.4e-10", "6.2e-10", "2.3e-10"]],
      [["1.3e9", "1.25e9", "2.5e39 kg"], ["1.76e9", "8.8e8", "2.5e9"]],
    ],
    // The table's Cartesian values, rounded, move the point by half a degree.
    [
      "ioaa-24-10",
      [["21.504", "21.5044", "21.50"], ["21.205", "-21.504", "23.44"]],
      [["21.205", "21.21"], ["21.504", "-21.205"]],
      [["4.3520", "4.35203", "4h 21m 07.3s"], ["4.3535", "4.35", "65.28"]],
      [["4.3535", "4h 21m 12.6s"], ["4.3520", "4.36", "65.3"]],
      [["-0.8855", "-0.885"], ["0.8855", "0.2855"]],
      [["0.2855", "0.285"], ["-0.2855", "-0.8855", "0.3666"]],
      [["-0.3666", "-0.367", "-0.36667"], ["0.3666", "-0.3617", "-0.2855"]],
      [["4.36", "4.367", "3.95"], ["-4.36", "21.2", "85.6"]],
      [["-16.7", "-16.2", "-0.2915 rad"], ["16.7", "-17.85", "-1.11"]],
      [["1.2e5", "119.6 km", "120 km"], ["9.07e4", "2.4e5", "1.737e6"]],
      [["463.7", "464", "0.4637 km/s"], ["465.1", "462.5", "35.3"]],
      [["1088", "1090", "1.09 km/s"], ["1054", "1018"]],
      [["1085", "1084", "1.085 km/s"], ["-1085", "1088", "81.2"]],
      [["81.2", "81", "81.24"], ["-81.2", "77.8", "394"]],
      [["77.76", "77.6", "78"], ["81.2", "23.5", "85"]],
      [["-23.5", "-24.1", "-23.54"], ["23.5", "-77.8", "-81.2"]],
      [["626", "626.3", "0.63 km/s"], ["1088", "1551", "621.4 km/s", "703"]],
      [["6.4", "6.38", "383 s", "382 s"], ["3.2", "3.67", "12.8"]],
    ],
    [
      "ioaa-24-11",
      [["1.991e-7", "1.99e-7", "1.992e-7"], ["-1.99e-7", "7.27e-5", "7.29e-5"]],
      [["125", "124", "126"], ["55", "35", "145"]],
      [["180", "179.5", "3 h", "10800 s"], ["90", "108", "225", "72"]],
      [["1.06e4", "10560", "1.056e7 m"], ["4190", "6650", "42164"]],
      [["8"], ["5", "7", "16"]],
      [["7.33", "7.3", "7.35"], ["3.68", "10.33", "0.04", "8.32"]],
      [["63", "62", "63.4"], ["27", "60", "117"]],
      [["1436", "1436.07", "86164 s"], ["1440", "718", "180"]],
      [["42164", "42200", "4.216e7 m"], ["42241", "26600", "35786"]],
      [["0.3", "0.295", "0.299"], ["0.15", "0.59", "0.25"]],
      [["54", "53.9", "53.5", "0.94 rad"], ["164", "90", "36", "60"]],
      [["306", "306.1", "306.5"], ["196", "270", "324", "54"]],
      [["0.4", "0.42", "0.4155"], ["0.3", "0.37", "0.206", "0.547"]],
    ],
    // The delay band is 0.2 ms wide.
    [
      "ioaa-25-01",
      [["25.1", "25", "0.438 rad"], ["-25.1", "8.87", "64.9", "28"]],
      [["2.14e-3", "2.13e-3", "0.214%"], ["1.07e-3", "4.28e-3", "0.21"]],
    ],
    [
      "ioaa-25-03",
      [["138", "140", "137"], ["22", "276", "390"]],
      [["5"], ["-5", "3", "11"]],
      [["-5"], ["5", "-3"]],
      [["11"], ["3.667", "5", "-11"]],
      [["0.10", "0.104", "104 ms"], ["0.0163", "0.0256", "0.208"]],
    ],
    // The key divides by a ratio rounded to 1.2.
    [
      "ioaa-25-04",
      [["2.4", "2.38"], ["-0.724", "2.3", "3.65"]],
      [["3.6", "3.65", "3.7"], ["0.548", "3.85", "2.4"]],
      [["1.27", "1.2", "1.3"], ["1", "0.786", "1.54"]],
      [["1.6", "1.64", "1.8"], ["0.88", "2.5", "1.12"]],
      [["2.5", "2.52", "2.6"], ["0.88", "1.8", "3.2"]],
      [["2.1", "2.14", "2.3"], ["0.69", "2.72", "1.64"]],
      [["9.2", "9.18", "9"], ["13.45", "8.6", "10.6", "11.3"]],
    ],
    // The distances need the angular-diameter distance, D_L/(1 + z)².
    [
      "ioaa-25-05",
      [["1.6", "1.65", "1.5"], ["2.1", "0.8", "33"]],
      [["2.1", "2.05"], ["1.6", "2.3"]],
      [["2.3", "2.25"], ["2.1", "2.8"]],
      [["2.8", "2800 μas"], ["2.3", "3.1"]],
      [["3.1", "3.2", "3.05"], ["2.8", "1.5", "64"]],
      [["33", "34", "35"], ["77.6", "44", "21.7", "50.7"]],
      [["44", "43.5", "42"], ["102", "33", "48", "66.5"]],
      [["48", "47.6", "46"], ["112", "43.5", "58", "72.9"]],
      [["58", "57", "59.5"], ["136", "48", "64", "88.7"]],
      [["64", "63", "66"], ["150", "58", "98"]],
      [["6.6", "6.25"], ["2.5", "1.2"]],
      [["2.5", "2.6"], ["6.6", "0.5"]],
      [["6.1", "6.3"], ["4", "1.2"]],
      [["4.0", "4.11"], ["6.1", "0.8"]],
      [["4.8", "4.85", "5.2", "4.3"], ["11.4", "7.4", "2.5"]],
      [["0.707", "0.71", "0.7071"], ["0.5", "1", "0.732"]],
      [["45", "0.785 rad"], ["30", "90"]],
      [["7.3e7", "7e7", "1.45e38 kg"], ["3.65e8", "1.46e8", "7.3e8", "3.65e7"]],
    ],
    [
      "ioaa-25-06",
      [["224", "220", "2.24e8 yr"], ["35.6", "410", "112", "236"]],
      [["-1"], ["1", "0", "-3"]],
      [["-3"], ["3", "-1/3", "-1"]],
    ],
    // The wind presses with ρv², not with half of it.
    [
      "ioaa-25-07",
      [["5.9e4", "58900", "5.9e7 m"], ["2.95e4", "1.18e5"]],
      [["1.6e-11", "1.55e-11", "9.8e11 kg/s"], ["6.2e-11", "3.9e-12", "3.1e-11"]],
      [["4.0e9", "4e9", "4 GT"], ["2.8e9", "5.66e9", "2e9"]],
    ],
    // The inner edge is set by the photon sphere, not by the edge of the disc.
    [
      "ioaa-25-08",
      [["6.0e5", "6.03e5", "167.6 h"], ["4.02e5", "1.05e6", "3e5"]],
      [["1.3e3", "1345", "1350", "2.01e14 m"], ["1283", "2690", "673"]],
      [["330", "333", "3.3e2"], ["831", "770", "192", "128"]],
    ],
    [
      "ioaa-25-09",
      [["8.95e-6", "8.95 μm", "8.9e-6"], ["1.79e-5", "7.33e-6"]],
      [["1.40e-7", "0.14 μm", "1.396e-7"], ["-1.4e-7", "1.15e-7", "7e-8"]],
      [["-1.15e-6", "-1.16 μm"], ["1.15e-6", "-1.15e-4", "-5.77e-7"]],
      [["0.35", "0.353", "3.5 mm"], ["0.176", "1.15", "0.705"]],
      [["10", "0.1 m"], ["9.65", "9.3", "20", "10.35"]],
      [["0.024", "0.0238"], ["0.048", "0.0195"]],
    ],
    // The half-life has to be turned into a mean life.
    [
      "ioaa-25-10",
      [["0.166", "0.1655", "16.6%"], ["0.199", "0.1986", "0.834"]],
      [["-1"], ["1", "-0.5", "-4"]],
      [["66", "66.0", "0.066 MeV"], ["64", "68", "70"]],
      [["250", "249.8", "255"], ["20.6", "210", "500"]],
      [["0.125", "0.1252", "1/8"], ["0.110", "0.166", "0.142"]],
      [["0.25", "0.2505", "25%"], ["0.125", "0.244", "0.332"]],
      [["0.248", "0.2485", "0.2475"], ["0.244", "0.25", "0.246"]],
      [["23", "20", "26"], ["1420", "2.3e-5", "44"]],
      [["0.244", "0.2443", "0.2435"], ["0.248", "0.25", "0.2425"]],
    ],
    // P and Q can also be found from L and T_eff: 1.68 and 37.4 solar radii.
    [
      "ioaa-25-11",
      [["0.59", "0.6", "0.61", "60%"], ["0.38", "0.28", "0.54", "0.62"]],
      [["8.5", "8", "9", "8.5e9 yr"], ["11", "12", "10", "7"]],
      [["64", "6.4e7 yr", "0.066 Gyr"], ["140", "40", "3400"]],
      [["0.46", "0.45", "46%"], ["0.54", "0.6", "0.38", "0.32"]],
      [["1", "1.02", "6.96e8 m"], ["0", "1.12", "0.9"]],
      [["1.78", "1.7", "1.8"], ["0.25", "1", "2.3"]],
      [["39.8", "40", "37.4"], ["1.6", "10.7", "100"]],
      [["-256", "-255", "-258"], ["256", "-192", "-320"]],
    ],
    // The last value depends on the age read off the plot, 10^4 to 10^4.4 s.
    [
      "ioaa-25-12",
      [["1/3", "0.333", "0.33"], ["3", "0.5", "1"]],
      [["29.52", "29.5", "30", "29520 m"], ["2.952", "14.8", "59"]],
      [["6.1e-9", "6.14 nK", "6.2e-9"], ["6.1e-8", "9.8e-8", "1.2e-8"]],
      [["6.8e77", "6.77e77", "2.15e70 yr"], ["2.03e78", "6.8e74", "1.7e77"]],
      [["1.7e11", "1.72e11"], ["1.2e11", "1.72e14", "5.1e33"]],
      [["2.6e-16", "2.56e-16", "2.5e-16"], ["1.28e-16", "2.6e-19", "4.1e-15"]],
      [["7.1e11", "7.07e11", "7.2e11"], ["1.0e12", "1.1e13", "3.5e11"]],
      [["1e-15", "1 fs"], ["1e-19", "1e-7", "1e-31"]],
      [["7.1e-14", "7.06e-14", "7e-14"], ["1.7e-14", "2.4e-16", "1.2e-12"]],
      [["1.7e11", "1.72e11"], ["1.2e11", "4.9e6"]],
      [["4.9e6", "5e6", "6.2e6"], ["3e5", "1.16e20", "1e8"]],
    ],
    [
      "ioaa-26-01",
      [["5.05e10", "5.1e10", "0.338 au"], ["5.7e10", "4.43e11", "1.496e11"]],
      [["479", "480", "4.8e2"], ["677", "403", "278"]],
      [["6.3", "6.31"], ["2.51", "2", "39.8", "0.158"]],
    ],
    // The clump covers 80% of the disc only.
    [
      "ioaa-26-04",
      [["0.5", "0.48", "0.525", "50%"], ["0.75", "0.3", "2"]],
      [["0.38", "0.376", "0.35"], ["0.3", "0.5", "0.63"]],
      [["0.97", "0.98", "0.9", "1.05"], ["0.69", "0.42", "1.2"]],
      [["1.2e-7", "1.19e-7", "2.39e23 kg"], ["6e-10", "1.5e-7", "4.8e-7"]],
    ],
    [
      "ioaa-26-05",
      [["1.1e-19", "1.11e-19", "2.2e11 kg"], ["1.4e-57", "2.4e-19", "1.1e-16"]],
      [["3.3e-24", "3.17e-24"], ["5.5e-25", "2e-23", "1.1e-24"]],
    ],
    // Water has ten electrons in each molecule.
    [
      "ioaa-26-06",
      [["33", "32.8", "33.3"], ["3.28", "73.7", "26"]],
      [["0.423", "0.42", "423 keV"], ["0.264", "0.775", "0.528"]],
      [["0.083", "0.0833%", "0.08"], ["0.028", "2", "0.48"]],
    ],
    [
      "ioaa-26-07",
      [["513", "8.55 arcmin"], ["8.55", "21", "802"]],
      [["802", "801.6", "804"], ["859", "513", "401"]],
      [["88", "88.05", "87.8"], ["82.1", "44", "114.6"]],
      [["0"], ["90", "23.4", "21"]],
      [["90", "-90"], ["0", "66.6", "45"]],
    ],
    [
      "ioaa-26-08",
      [["364", "364.5", "365"], ["2290", "729", "1145"]],
      [["775", "776", "780 ani"], ["123", "388", "4870"]],
      [["158", "158.3", "2.37e13 m"], ["84.4", "297", "126"]],
      [["24.6", "24.62", "0.43 rad"], ["65.4", "47.7", "42.3"]],
    ],
    // With 70 km/s/Mpc the distances would be 1740 and 180 Mpc.
    [
      "ioaa-26-09",
      [["1800", "1798", "1.8 Gpc"], ["1740", "1279", "186"]],
      [["190", "186"], ["180", "178", "1800"]],
      [["2300", "2254", "2.3 kpc"], ["4510", "1130", "21800"]],
      [["1.6e11", "1.59e11", "1.63e11", "3.2e41 kg"], ["1.43e11", "3.2e11", "8e10"]],
      [["1.75", "1.78", "8.49e-6 rad"], ["0.875", "3.5"]],
      [["1.06e-4", "106 μs", "0.105 ms"], ["5.3e-5", "1.97e-5", "2.12e-4", "4.6e-5"]],
    ],
    [
      "ioaa-26-11",
      [["1.43e4", "14300", "14.3 g/cm^3"], ["10110", "20200", "7150"]],
      [["9.46e10", "9.5e10"], ["-9.46e10", "4.55e10", "5.2e10"]],
      [["-1.54", "-1.536", "-88 °"], ["1.605", "1.54", "-3.107"]],
      [["6.93e25", "6.9e25", "11.6 M_\\oplus"], ["2.1e25", "2.3e25", "1.66e25"]],
      [["1.83e27", "1.831e27", "1.827e27"], ["1.9e27", "1.97e27", "6.93e25"]],
      [["6.67e26", "6.7e26", "6.65e26"], ["7.0e26", "6.3e26", "5.3e25"]],
      [["3.83e26", "3.84e26", "3.8e26"], ["8.5e26", "6.67e26", "3.35e26"]],
      [["8.5e26", "8.49e26", "8.48e26"], ["3.83e26", "1.23e27", "8.98e26"]],
    ],
    // The luminosity has to be corrected for dust and for all wavelengths.
    [
      "ioaa-26-12",
      [["5.46e13", "5.45e13", "5.4e13", "5.5e13"], ["4.2e12", "5.9e12", "1.36e13", "4.3e12"]],
      [["1000", "1001", "990"], ["2002", "500", "37500", "1e13"]],
      [["5.46", "5.45", "5.5"], ["0.183", "0.145", "2.7"]],
      [["4.84e8", "4.8e8", "9.62e38 kg"], ["2.42e8", "1.45e9", "4.84e2"]],
    ],
  ])("%s, box by box", async (id, ...parts) => {
    const targets = (await read(id)).numericParts ?? [];
    expect(targets).toHaveLength(parts.length);
    parts.forEach(([right, wrong], i) => {
      const about = (input: string) => `${targets[i].label.en}: ${input}`;
      for (const input of right) {
        expect(checkNumericAnswer(input, targets[i]), about(input)).toEqual({ result: "correct" });
      }
      for (const input of wrong) {
        expect(checkNumericAnswer(input, targets[i]).result, about(input)).toBe("incorrect");
      }
    });
  });

  it("has no checker where the statement and the key disagree on the date", async () => {
    expect(await box("ojaa-19-j-p-01")).toBeNull();
  });

  it("has no checker where one box can't grade fairly", async () => {
    // Two accepted sign conventions (0.023 and 0.040); several DMS results.
    expect(await box("ioaa-13-19")).toBeNull();
    expect(await box("ioaajr-26-10")).toBeNull();
  });

  it("has no checker where data are missing or the key is wrong", async () => {
    // The key keeps the Sun at rest; the phase function is not given.
    for (const id of ["ioaa-14-01", "ioaa-14-11"]) expect(await box(id), id).toBeNull();
  });

  it("has no checker where the answer is in words", async () => {
    for (const id of ["ioaa-14-04", "ioaa-15-01"]) expect(await box(id), id).toBeNull();
  });

  it("has no checker where the statement already lists the values to match", async () => {
    expect(await box("usaaao-17-nao-p-05")).toBeNull();
  });

  it("does not take millibars for megabars", async () => {
    const target = (await box("usaaao-20-nao-p-05"))!;
    for (const input of ["1.6 mbar", "1.6 MBAR"]) {
      expect(checkNumericAnswer(input, target), input).toEqual({
        result: "invalid",
        reason: "unit_mismatch",
      });
    }
  });

  it("has no checker where the options are graded instead", async () => {
    for (const id of ["ioaajr-22-01-2", "ioaajr-22-01-5", "ioaajr-22-01-9"]) {
      expect(await box(id), id).toBeNull();
    }
  });

  it("does not take arcminutes for minutes of time", async () => {
    for (const input of ["114'", "7.6 arcmin", "1.9°"]) {
      expect(checkNumericAnswer(input, (await box("ioaa-08-01"))!), input).toEqual({
        result: "invalid",
        reason: "unit_mismatch",
      });
    }
  });

  it("does not take solar days for sidereal ones", async () => {
    expect(checkNumericAnswer("183.5 days", (await box("ioaa-07-03"))!)).toEqual({
      result: "invalid",
      reason: "unit_mismatch",
    });
  });

  it("shifts °C to K only for temperatures, not for changes", async () => {
    const root = "content/problems";
    const { readdirSync, readFileSync } = await import("node:fs");
    const celsius: string[] = [];
    for (const dir of readdirSync(root, { withFileTypes: true })) {
      if (!dir.isDirectory()) continue;
      for (const file of readdirSync(`${root}/${dir.name}`)) {
        const raw = readFileSync(`${root}/${dir.name}/${file}`, "utf8");
        const line = /^numericParts: (.*)$/m.exec(raw)?.[1];
        for (const part of (line && resolveNumericParts(line.trim())) || []) {
          if (part.unit !== "K" && part.unit !== "°C") continue;
          const name = `${file}: ${part.label.en}`;
          if (/change|difference|increase|decrease|rise|drop|delta/i.test(part.label.en)) {
            expect(part.acceptAbs, name).toBe(true);
          }
          // A percentage of a value in °C means nothing.
          if (part.unit === "°C") {
            expect(part.range ?? part.toleranceAbs, name).toBeDefined();
            celsius.push(name);
          }
        }
      }
    }
    expect(celsius).toHaveLength(6);
  });
});
