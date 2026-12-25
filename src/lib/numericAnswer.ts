/**
 * Numerical answer checking for problem pages.
 *
 * Pure functions only (no Node or browser APIs): used by the problem parser on
 * the server and by the answer box in the browser.
 *
 * - `extractNumericAnswer` finds the single target value in a problem's
 *   `answer` text; `resolveNumericCheck` adds the frontmatter fields below.
 * - `parseNumericInput` reads what a visitor typed (`1.234e9`, `3,64`,
 *   `1.2 × 10^9 km`, `2π/3`, …), converted to the expected unit
 *   (`numericUnits.ts`), or says why it can't.
 * - `checkNumericAnswer` grades it.
 *
 * A temperature in °C typed for K (or the other way round) is shifted by
 * 273.15. A temperature *change* must not be, so its box needs acceptAbs.
 *
 * Frontmatter fields, one line each, all optional:
 *
 *   numericAnswer: 1.234e9        target; `none` turns the checker off
 *   numericUnit: km               unit of the target
 *   numericTolerance: 0.02        relative, here ±2%; default 0.1
 *   numericToleranceAbs: 0.1      absolute, in the target's unit
 *   numericRange: [1e14, 5e14]    accepted interval, also `1e14..5e14`
 *   numericAcceptAbs: true        the sign is not graded; default false
 *   numericParts: [{"label": "a)", "value": 5, "unit": "km"}, …]
 *
 * At most one of the two tolerances and the range, and a range has to contain
 * the target. `numericParts` is a JSON array with one box per entry, and
 * replaces all the other fields. Each entry has a `label` (text that may hold
 * `$…$`, or {"en": …, "ro": …}) and a `value`, and may have `unit`,
 * `tolerance`, `toleranceAbs`, `range` ([min, max]) and `acceptAbs`. In JSON
 * a LaTeX backslash is doubled: "M_\\odot".
 *
 * A field that is not valid hides the box and warns in dev: a wrong verdict
 * would be worse than none.
 */

import {
  convertUnit,
  isPercent,
  normaliseInput,
  normaliseMinus,
  UNIT_GROUP_RE,
} from "./numericUnits";

/** How far from the target still counts; without any of these, ±10%. */
export type NumericRules = {
  tolerance?: number;
  toleranceAbs?: number;
  range?: [min: number, max: number];
  /** Compare absolute values: an amplitude given as −1.5 or 1.5. */
  acceptAbs?: boolean;
};

export type NumericAnswer = NumericRules & {
  value: number;
  /** Unit as MathText-ready text (`$…$` when it is LaTeX), or null. */
  unit: string | null;
};

/** One labelled box of a problem with several numerical results. */
export type NumericPart = NumericAnswer & { label: { en: string; ro: string } };

/** Relative tolerance accepted as correct by default: 10%. */
export const NUMERIC_TOLERANCE = 0.1;

/** Absorbs floating-point error at the edge of a tolerance or range. */
const SLACK = 1e-12;

/**
 * True when `actual` is within `tolerance` (relative) of `expected`:
 * |actual − expected| / |expected| ≤ tolerance. The boundary counts as inside
 * (a hair of slack absorbs floating-point error). An expected value of 0 has
 * no relative scale, so only (practically) 0 itself is accepted.
 */
export function withinTolerance(
  actual: number,
  expected: number,
  tolerance = NUMERIC_TOLERANCE,
): boolean {
  if (!Number.isFinite(actual) || !Number.isFinite(expected)) return false;
  if (expected === 0) return Math.abs(actual) <= SLACK;
  const scale = Math.abs(expected);
  return Math.abs(actual - expected) <= tolerance * scale + SLACK * scale;
}

/** True when a value in the target's unit is right by the target's own rules. */
function accepts(expected: NumericAnswer, value: number) {
  if (!Number.isFinite(value)) return false;
  const size = (n: number) => (expected.acceptAbs ? Math.abs(n) : n);
  const actual = size(value);
  const target = size(expected.value);
  if (expected.range) {
    const [min, max] = expected.range;
    return actual >= min - SLACK * Math.abs(min) && actual <= max + SLACK * Math.abs(max);
  }
  if (expected.toleranceAbs !== undefined) {
    const slack = SLACK * Math.max(Math.abs(target), expected.toleranceAbs);
    return Math.abs(actual - target) <= expected.toleranceAbs + slack;
  }
  return withinTolerance(actual, target, expected.tolerance);
}

/** Exponent after a mantissa: `e9`, `E-3`, `× 10^9`, `x10^{-3}`, `*10**9`, `·10^9`. */
const EXPONENT_RE =
  /^(?:[eE]\s*([+-]?\d+)|\s*(?:[x×*·]|\\times|\\cdot)\s*10\s*(?:\^|\*\*)\s*\{?\s*([+-]?\d+)\s*\}?)/;
/** `10^9` written alone (mantissa is exactly 10). */
const POWER_RE = /^\s*(?:\^|\*\*)\s*\{?\s*([+-]?\d+)\s*\}?/;

/** Why a typed answer could not be read; each has its own hint on the page. */
export type NumericInputProblem =
  | "empty"
  /** Not one number: "2+3", "1/0", "1.2.3", "NaN", or "5h 30min" where no unit is shown. */
  | "invalid_format"
  /** Text after the number, on a problem that shows no unit ("%" is read). */
  | "unexpected_text"
  /** A unit that does not convert to the one the problem asks for. */
  | "unit_mismatch"
  /** "12.400" typed where 12400 is expected (only found when grading). */
  | "ambiguous_separator";

export type NumericInput =
  | {
      ok: true;
      /** In the expected unit. */
      value: number;
      /** The value if a lone "." or "," before exactly 3 digits groups thousands. */
      thousandsValue: number | null;
      /** The value if a bare number is a fraction where a percentage is asked: 0.848 for 84.8%. */
      fractionValue: number | null;
      /** The value if the unit is the expected one typed in the wrong case: "750 mpc" for Mpc. */
      caseSlipValue: number | null;
      /** The unit as typed, or null. */
      unit: string | null;
    }
  | { ok: false; reason: NumericInputProblem };

const MAX_INPUT_LENGTH = 100;

/** `$3.2$` or `$3.2$ km` without the dollars. */
function stripDollars(text: string) {
  return text.replace(/^(\$\$?)([^$]*)\1/, "$2 ").trim();
}

/** "m =", "R_p ≈", "\Delta m =", "T_{int} \approx", or a bare "≈". */
const ASSIGNMENT_RE =
  /^(?:(?:\\?Delta |\\Delta\s*)?(?:\\[A-Za-z]+|\p{L}{1,4})\d?(?:_(?:\{[^{}=]{1,20}\}|\\?[\p{L}\d]{1,10}))?'?)?\s*(?:=|≈|≃|~|\\approx|\\simeq|\\sim)\s*/u;

const EXPONENT_VALUE = String.raw`(?:\{\s*([+-]?\d+)\s*\}|\(\s*([+-]?\d+)\s*\)|([+-]?\d+))`;
/** After a mantissa: `e9`, `E-3`, `*10^9`, `x10^{-3}`, `* 10^(-4)`, and `x10-4`. */
const TYPED_EXPONENT_RE = new RegExp(
  String.raw`^\s*(?:[eE]\s*([+-]?\d+)|[xX*]\s*10\s*(?:\^\s*${EXPONENT_VALUE}|([+-]\d+)))`,
);
/** After a lone 10: `10^5`. */
const TYPED_POWER_RE = new RegExp(String.raw`^\s*\^\s*${EXPONENT_VALUE}`);
/** A sign-less decimal, separators and all; `readDigits` checks the grouping. */
const DIGITS_RE = /^(?:\d[\d.,' ]*|[.,]\d+)/;
const PI_RE = /^(?:π|pi(?!\p{L}))/iu;
/** `sqrt(2)`, `\sqrt{2}`, `√(2)` or `√2`, of a plain decimal. */
const ROOT_RE =
  /^(?:(?:\\?sqrt|√)\s*(?:\(\s*(\d+(?:[.,]\d+)?)\s*\)|\{\s*(\d+(?:[.,]\d+)?)\s*\})|√\s*(\d+(?:[.,]\d+)?))/i;

/** π or a square root at the start of `text`, or null. */
function takeConstant(text: string) {
  const pi = PI_RE.exec(text);
  if (pi) return { value: Math.PI, rest: text.slice(pi[0].length) };
  const root = ROOT_RE.exec(text);
  if (!root) return null;
  const arg = (root[1] ?? root[2] ?? root[3]).replace(",", ".");
  return { value: Math.sqrt(Number(arg)), rest: text.slice(root[0].length) };
}

/**
 * "million", "de milioane", … between a number and its unit. Not "bilion",
 * which is 10^12 in Romanian and easily taken for the English billion.
 */
const SCALE_RE =
  /^\s*(?:de\s+)?(?:(thousand|mii)|(millions?|milion|milioane)|(billions?|miliard|miliarde))(?!\p{L})/iu;
/** After a pure number: "36x", "36 de ori", or a year's "CE" (BCE is not read: its sign is open). */
const NO_UNIT_RE = /^(?:[xX*]|times|ori|CE|AD|e\.\s?n\.|d\.\s?Hr\.)$/;

const DECIMAL = String.raw`(\d+(?:[.,]\d+)?)\s*`;
/** Each unit's name, its size in the last one, and its limit after a larger one. */
const COMPOUNDS = [
  {
    base: "s",
    sizes: [86400, 3600, 60, 1],
    limits: [Infinity, 24, 60, 60],
    pattern: new RegExp(
      String.raw`^(?:${DECIMAL}(?:days?|zile|zi|d)\s*)?(?:${DECIMAL}(?:hours?|hrs?|or[aăe]|h)\s*)?` +
        String.raw`(?:${DECIMAL}(?:minutes?|minut|mins?|m)\s*)?(?:${DECIMAL}(?:seconds?|secund[aăe]|sec|s))?$`,
      "iu",
    ),
  },
  {
    base: "arcsec",
    sizes: [3600, 60, 1],
    limits: [Infinity, 60, 60],
    pattern: new RegExp(
      String.raw`^(?:${DECIMAL}(?:[°º˚∘]|degrees?|deg|grade?)\s*)?(?:${DECIMAL}(?:['′](?!')|arcminutes?|arcmin)\s*)?` +
        String.raw`(?:${DECIMAL}(?:''|["″]|arcseconds?|arcsec))?$`,
      "iu",
    ),
  },
];

/**
 * "5h 30min 12s" or "4° 22' 10''" as one value in seconds or arcseconds. At
 * least two parts, each with its unit; only the last may have decimals, and
 * the later ones stay below 60 (24 hours). Anything else is null.
 */
function readCompound(text: string) {
  const plain = text
    .replace(/\\circ/g, "°")
    .replace(/\\prime/g, "'")
    .replace(/\^\s*\{?\s*((?:[a-z]+|[°'′″"]+))\s*\}?/gi, "$1 ")
    .replace(/'\s+'/g, "''")
    .trim();
  for (const { base, sizes, limits, pattern } of COMPOUNDS) {
    const parts = pattern.exec(plain)?.slice(1);
    const given = parts?.flatMap((part, i) => (part === undefined ? [] : [i])) ?? [];
    if (!parts || given.length < 2) continue;
    const last = given[given.length - 1];
    let value = 0;
    for (const i of given) {
      const n = Number(parts[i].replace(",", "."));
      if (i !== last && /[.,]/.test(parts[i])) return null;
      // Not "1'000''", which is 1000 with its thousands grouped.
      if (i !== given[0] && (n >= limits[i] || /^\d{3}/.test(parts[i]))) return null;
      value += n * sizes[i];
    }
    return { value, base };
  }
  return null;
}

/** Takes the digits at the start of `text`; null when they are not one number. */
function takeDigits(text: string) {
  const token = DIGITS_RE.exec(text)?.[0].replace(/[' ]+$/, "");
  if (!token) return null;
  // A final separator belongs to the sentence, not the number ("3, km").
  const digits = readDigits(token.replace(/[.,]$/, ""));
  return digits && { ...digits, rest: text.slice(token.length) };
}

/**
 * Plain digits ("1234.5") for a decimal typed with either separator.
 *
 * - Spaces and apostrophes only group thousands: "59 703", "1'000".
 * - Both separators: the last one is the decimal ("1,234.5", "1.234,5").
 * - One separator repeated: thousands ("1.234.567").
 * - One separator once: always a decimal ("3,14", "12.400" = 12.4). When exactly
 *   3 digits follow 1–3 leading ones it could also group thousands, so
 *   `grouped` is set and `checkNumericAnswer` looks at that reading as well.
 *   "0.500" can't be thousands and is never ambiguous.
 *
 * Groups must have three digits, so "1.2.3" and "5 6" are rejected.
 */
function readDigits(raw: string): { digits: string; grouped: boolean } | null {
  const spaced = /^([1-9]\d{0,2}([' ])\d{3}(?:\2\d{3})*)(?:[.,](\d+))?$/.exec(raw);
  if (spaced) {
    return { digits: `${spaced[1].replace(/[' ]/g, "")}.${spaced[3] ?? ""}`, grouped: false };
  }
  const both =
    /^([1-9]\d{0,2}(?:,\d{3})+)\.(\d+)$/.exec(raw) ?? /^([1-9]\d{0,2}(?:\.\d{3})+),(\d+)$/.exec(raw);
  if (both) return { digits: `${both[1].replace(/[.,]/g, "")}.${both[2]}`, grouped: false };
  if (/^[1-9]\d{0,2}([.,])\d{3}(?:\1\d{3})+$/.test(raw)) {
    return { digits: raw.replace(/[.,]/g, ""), grouped: false };
  }
  if (!/^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(raw)) return null;
  return { digits: raw.replace(",", "."), grouped: /^[1-9]\d{0,2}[.,]\d{3}$/.test(raw) };
}

/**
 * Reads a number typed by a visitor, without evaluating anything: a decimal,
 * scientific notation, a power of 10, a fraction of two decimals, or a simple
 * multiple/fraction of π or a square root, optionally after "m =" and before
 * the expected unit. "27 million" and "36x" are read, and "5h 30min" or
 * "4° 22'" on a box that asks for a time or an angle.
 *
 * The whole text must be understood. Leftovers are reported, never cut off:
 * "5h 30min" is not 5.
 *
 * `expectedUnit` is the unit the page shows beside the box (`NumericAnswer.unit`).
 * A typed unit of the same kind is converted to it; any other is rejected. A
 * box without a unit takes only "%": 84.8% is 0.848, and a bare 84.8 stays 84.8.
 * `difference`: a change is asked, so 82 °C is 82 K (no offset between scales).
 */
export function parseNumericInput(
  input: string,
  expectedUnit: string | null = null,
  { difference = false }: { difference?: boolean } = {},
): NumericInput {
  const fail = (reason: NumericInputProblem): NumericInput => ({ ok: false, reason });
  const typed = String(input ?? "");
  if (!typed.trim()) return fail("empty");
  if (typed.length > MAX_INPUT_LENGTH) return fail("invalid_format");

  let text = stripDollars(normaliseInput(typed));
  text = stripDollars(text.replace(ASSIGNMENT_RE, ""));

  const sign = /^[+-]/.exec(text)?.[0];
  if (sign) text = text.slice(1).trimStart();
  const signed = (n: number) => (sign === "-" ? -n : n);

  const compound = readCompound(text);
  if (compound) {
    if (!expectedUnit) return fail("invalid_format");
    const conversion = convertUnit(compound.base, expectedUnit);
    if (!conversion) return fail("unit_mismatch");
    return {
      ok: true,
      value: signed(compound.value) * conversion.factor,
      thousandsValue: null,
      fractionValue: null,
      caseSlipValue: null,
      unit: text.replace(/[\d.,\s]+/g, " ").trim(),
    };
  }

  let value: number;
  let thousandsValue: number | null = null;
  let rest: string;
  let scalable = true;

  const first = takeDigits(text);
  if (first) {
    rest = first.rest;
    value = Number(first.digits);
    const exp = TYPED_EXPONENT_RE.exec(rest);
    const power = first.digits === "10" ? TYPED_POWER_RE.exec(rest) : null;
    if (exp || power) {
      scalable = false;
      const match = (exp ?? power)!;
      const n = match.slice(1).find((g) => g !== undefined)!;
      const mantissa = exp ? first.digits : "1";
      value = Number(`${mantissa}e${n}`);
      // Too small for a double: not a real 0.
      if (value === 0 && Number(mantissa) !== 0) return fail("invalid_format");
      rest = rest.slice(match[0].length);
    } else {
      let grouped = first.grouped ? value * 1000 : null;
      const constant = takeConstant(rest.replace(/^\s*\*?\s*/, ""));
      if (constant) {
        value *= constant.value;
        if (grouped !== null) grouped *= constant.value;
        rest = constant.rest;
      }
      const over = divisor(rest);
      if (over) {
        value /= over.value;
        if (grouped !== null) grouped /= over.value;
        rest = over.rest;
      }
      thousandsValue = grouped;
    }
  } else {
    const constant = takeConstant(text);
    if (!constant) return fail("invalid_format");
    ({ value, rest } = constant);
    const over = divisor(rest);
    if (over) {
      value /= over.value;
      rest = over.rest;
    }
  }
  const scale = scalable ? SCALE_RE.exec(rest) : null;
  if (scale) {
    const size = scale[1] ? 1e3 : scale[2] ? 1e6 : 1e9;
    value *= size;
    if (thousandsValue !== null) thousandsValue *= size;
    rest = rest.slice(scale[0].length);
  }
  if (!Number.isFinite(value)) return fail("invalid_format");

  let unit = rest
    .trim()
    .replace(/^\$([^$]*)\$$/, "$1")
    // Romanian counts "30 de zile"; a unit may stand in brackets: "5 (km/s)".
    .replace(/^\s*de\s+(?=\p{L})/iu, "")
    .replace(/^\(([^()]*)\)$|^\[([^[\]]*)\]$/, (_, round?: string, square?: string) => round ?? square ?? "")
    .trim();
  if (!expectedUnit && NO_UNIT_RE.test(unit)) unit = "";
  let factor = 1;
  let offset = 0;
  let caseSlip = false;
  if (unit) {
    const notThisUnit = expectedUnit ? "unit_mismatch" : "unexpected_text";
    if (!isUnitText(unit.replace(UNIT_GROUP_RE, " $1"))) {
      // Words with brackets, "5 stars (approx.)", are text after a number.
      const words = /^[([]?\s*\p{L}/u.test(unit) && isUnitText(unit.replace(/[()[\]]/g, " ").trim());
      return fail(words ? notThisUnit : "invalid_format");
    }
    if (!expectedUnit && !isPercent(unit)) return fail("unexpected_text");
    const conversion = convertUnit(unit, expectedUnit ?? "");
    if (!conversion) return fail("unit_mismatch");
    ({ factor, caseSlip } = conversion);
    if (!difference) offset = conversion.offset;
  }
  value = signed(value);
  const converted = value * factor + offset;
  if (!Number.isFinite(converted)) return fail("invalid_format");
  return {
    ok: true,
    value: converted,
    thousandsValue: thousandsValue === null ? null : signed(thousandsValue) * factor + offset,
    fractionValue: !unit && expectedUnit && isPercent(expectedUnit) ? value * 100 : null,
    caseSlipValue: caseSlip ? value : null,
    unit: unit || null,
  };
}

/** "/ 4" or "/ sqrt(2)" after a numerator. Dividing by 0 gives Infinity, which is rejected. */
function divisor(text: string) {
  const slash = /^\s*\/\s*/.exec(text);
  if (!slash) return null;
  const below = text.slice(slash[0].length);
  if (ROOT_RE.test(below)) return takeConstant(below);
  const number = takeDigits(below);
  return number && { value: Number(number.digits), rest: number.rest };
}

/** Could be a unit ("km", "M_\odot", "m/s^2", "°"), not more maths or another number. */
function isUnitText(text: string) {
  const withoutPowers = text.replace(/(\p{L}(?:\}|\.(?=\^))?)\^?(\{?)-?[1-9](\}?)(?![\d\p{L}.,])/gu, "$1");
  return (
    !/^[*/]/.test(text) && !/[πΠ]/.test(text) && /^[\p{L}\s\\_{}^/°º˚∘⊙☉⊕′″"'%.*-]+$/u.test(withoutPowers)
    && !/(?:^|[^\p{L}])-|-(?!\p{L})/u.test(withoutPowers)
  );
}

// ---------------------------------------------------------------------------
// Extraction from a problem's answer text
// ---------------------------------------------------------------------------

/** A prefix like "w \approx" or "R_p / R_\star =" may name the quantity. */
const PREFIX_END_RE = /(?:=|\\approx|\\simeq|\\sim|≈|~)\s*$/;

/** LaTeX commands allowed in a unit. */
const UNIT_COMMANDS = new Set([
  "text",
  "mathrm",
  "rm",
  "odot",
  "circ",
  "prime",
  "mu",
  "AA",
  "oplus",
  "star",
  "%",
  ",",
  ";",
  "!",
  " ",
]);

/** Strips "\text{…}" wrappers and checks that what is left looks like a unit. */
function isUnitLike(raw: string) {
  const s = raw.trim();
  if (!s) return true;
  if (s.length > 40) return false;
  const inner = s.replace(/\\(?:text|mathrm|rm)\s*\{([^{}]*)\}/g, (_, t: string) => t);
  // No more maths, lists, sentences or brackets.
  if (/[=,;()[\]+<>|]/.test(inner)) return false;
  for (const cmd of inner.matchAll(/\\([A-Za-z]+|.)/g)) {
    if (!UNIT_COMMANDS.has(cmd[1])) return false;
  }
  const words = inner.replace(/\\([A-Za-z]+|.)/g, " ").trim().split(/\s+/).filter(Boolean);
  if (words.length > 3) return false;
  return /^[\p{L}\s\\_{}^/°'".%\-·]*$/u.test(inner);
}

function cleanUnit(raw: string, math: boolean): string | null {
  const s = raw.trim().replace(/[.\s]+$/, "");
  if (!s) return null;
  if (!math || !/[\\^_{}]/.test(s)) return s.replace(/[{}]/g, "");
  return `$${s}$`;
}

/**
 * The single numerical value in an answer such as `$750 \text{ Mpc}$`,
 * `$w \approx 37.44 \text{ km}$`, `$4.2 \times 10^4 M_{\odot}$` or `3,64`.
 * Returns null when the answer is not one plain number: a grilă letter,
 * several parts or values, a formula, or text without a number.
 */
export function extractNumericAnswer(
  answer: string | null | undefined,
  { decimalComma = false }: { decimalComma?: boolean } = {},
): NumericAnswer | null {
  if (!answer) return null;
  const raw = answer.trim();
  if (!raw || /^[a-eA-E]$/.test(raw)) return null;
  if (raw.includes("\n")) return null;

  const math = raw.includes("$") || /[\\^_{}]/.test(raw);
  let text = normaliseMinus(raw).replace(/\$/g, " ").replace(/\{,\}/g, ".");
  // Romanian papers write "15,625" for 15.625; English ones "100,000" for 1e5.
  if (!decimalComma) {
    text = text.replace(/\b\d{1,3}(?:,\d{3})+(?![\d,])/g, (g) => g.replace(/,/g, ""));
  }
  text = text
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/\\[,;! ]/g, " ")
    .trim();

  const m = /(-\s*)?(\d+(?:\.\d+)?)/.exec(text);
  if (!m) return null;
  const prefix = text.slice(0, m.index).trim();
  let rest = text.slice(m.index + m[0].length);

  let value = Number(m[2]);
  const exp = EXPONENT_RE.exec(rest);
  if (exp) {
    value *= 10 ** Number(exp[1] ?? exp[2]);
    rest = rest.slice(exp[0].length);
  } else if (m[2] === "10") {
    const pow = POWER_RE.exec(rest);
    if (pow) {
      value = 10 ** Number(pow[1]);
      rest = rest.slice(pow[0].length);
    }
  }
  if (m[1]) value = -value;

  // Exactly one number: no other digit anywhere.
  if (/\d/.test(prefix) || /\d/.test(rest)) return null;
  if (prefix && !PREFIX_END_RE.test(prefix)) return null;
  if (prefix.includes("=") && (prefix.match(/=/g) ?? []).length > 1) return null;
  if (!isUnitLike(rest)) return null;
  // "2nd February" is a date, not a quantity.
  if (/^(?:st|nd|rd|th)\b/i.test(rest)) return null;
  if (!Number.isFinite(value)) return null;

  return { value, unit: cleanUnit(rest, math) };
}

// ---------------------------------------------------------------------------
// Frontmatter fields
// ---------------------------------------------------------------------------

/** The rule fields as written in the frontmatter; absent ones are undefined. */
export type NumericRuleFields = {
  numericTolerance?: string;
  numericToleranceAbs?: string;
  numericRange?: string;
  numericAcceptAbs?: string;
};

export type NumericFields = NumericRuleFields & {
  numericAnswer?: string;
  numericUnit?: string;
  numericParts?: string;
};

const RULE_FIELDS = [
  "numericTolerance",
  "numericToleranceAbs",
  "numericRange",
  "numericAcceptAbs",
] as const;

export const NUMERIC_FIELDS: readonly (keyof NumericFields)[] = [
  "numericAnswer",
  "numericUnit",
  "numericParts",
  ...RULE_FIELDS,
];

type Warn = (message: string) => void;
type Options = { decimalComma?: boolean; warn?: Warn };

const isNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

/** A plain decimal ("0.02", "1e14") as a number; anything else stays as written. */
function readPlain(text: string): number | string {
  return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(text) ? Number(text) : text;
}

/** `[1e14, 5e14]` or `1e14..5e14` as a pair; anything else stays as written. */
function readRange(text: string): unknown {
  const pair = /^\[([^,[\]]+),([^,[\]]+)\]$/.exec(text) ?? /^(.+?)\.\.(.+)$/.exec(text);
  return pair ? [readPlain(pair[1].trim()), readPlain(pair[2].trim())] : text;
}

type RawRules = { [K in keyof NumericRules]: unknown };

/**
 * Checks the rules for a target (null: not known), or says what is wrong.
 * Shared by the frontmatter fields and the entries of `numericParts`.
 */
function readRules(raw: RawRules, target: number | null): NumericRules | string {
  const rules: NumericRules = {};
  for (const key of ["tolerance", "toleranceAbs"] as const) {
    const value = raw[key];
    if (value === undefined) continue;
    if (!isNumber(value) || value < 0) {
      return `${key} ${JSON.stringify(value)} is not a number of at least 0`;
    }
    rules[key] = value;
  }
  if (raw.acceptAbs !== undefined) {
    if (typeof raw.acceptAbs !== "boolean") {
      return `acceptAbs ${JSON.stringify(raw.acceptAbs)} is not true or false`;
    }
    if (raw.acceptAbs) rules.acceptAbs = true;
  }
  if (raw.range !== undefined) {
    const pair: unknown[] = Array.isArray(raw.range) ? raw.range : [];
    const [min, max] = pair;
    if (pair.length !== 2 || !isNumber(min) || !isNumber(max) || min > max) {
      return `range ${JSON.stringify(raw.range)} is not [min, max]`;
    }
    rules.range = [min, max];
  }
  const limits = [rules.tolerance, rules.toleranceAbs, rules.range];
  if (limits.filter((limit) => limit !== undefined).length > 1) {
    return "only one of tolerance, toleranceAbs and range can be set";
  }
  if (rules.range && target !== null && !accepts({ ...rules, value: target, unit: null }, target)) {
    return `range ${JSON.stringify(rules.range)} does not contain the answer ${target}`;
  }
  return rules;
}

/** LaTeX units are shown as math: `M_\odot` → `$M_\odot$`. */
function unitForDisplay(text: string) {
  return text.includes("$") || !/[\\^_{}]/.test(text) ? text : `$${text}$`;
}

function isOff(field: string | undefined) {
  return /^(none|false|no|off)$/i.test(field?.trim() ?? "");
}

/**
 * The checker's target for a problem: the `numericAnswer` frontmatter field
 * when present (`none` turns the checker off), otherwise the value found in
 * the answer text. `warn` hears about fields that are wrong or have no effect.
 */
export function resolveNumericAnswer(
  field: string | undefined,
  unitField: string | undefined,
  answer: string | null,
  options: Options & { rules?: NumericRuleFields } = {},
): NumericAnswer | null {
  const { warn, rules: ruleFields = {} } = options;
  const explicit = field?.trim();
  const unitText = unitField?.trim();
  const off = isOff(explicit);

  let target: NumericAnswer | null = null;
  if (explicit && !off) {
    const unit = unitText
      ? unitForDisplay(unitText)
      : (extractNumericAnswer(answer, options)?.unit ?? null);
    const parsed = parseNumericInput(explicit, unit);
    if (!parsed.ok) {
      warn?.(
        `numericAnswer "${explicit}" is not a number (${parsed.reason}): the answer box is hidden.`,
      );
      return null;
    }
    target = { value: parsed.value, unit };
  } else {
    if (unitText) {
      warn?.(`numericUnit "${unitText}" is ignored: it needs a number in numericAnswer.`);
    }
    if (!off) target = extractNumericAnswer(answer, options);
  }

  const used = RULE_FIELDS.filter((name) => ruleFields[name] !== undefined);
  if (!used.length) return target;
  const text = (name: keyof NumericRuleFields) => ruleFields[name]?.trim();
  const raw: RawRules = {};
  const tolerance = text("numericTolerance");
  if (tolerance !== undefined) raw.tolerance = readPlain(tolerance);
  const toleranceAbs = text("numericToleranceAbs");
  if (toleranceAbs !== undefined) raw.toleranceAbs = readPlain(toleranceAbs);
  const range = text("numericRange");
  if (range !== undefined) raw.range = readRange(range);
  const abs = text("numericAcceptAbs");
  if (abs !== undefined) raw.acceptAbs = abs === "true" ? true : abs === "false" ? false : abs;

  const rules = readRules(raw, target?.value ?? null);
  if (typeof rules === "string") {
    warn?.(`${used.join(", ")}: ${rules}. The answer box is hidden.`);
    return null;
  }
  if (!target && !off) {
    warn?.(`${used.join(", ")} ignored: this problem has no numerical answer to check.`);
  }
  return target && { ...target, ...rules };
}

/** The longest list in the bank needs 18; the page shows one box per row. */
const MAX_PARTS = 20;
const PART_KEYS = ["label", "value", "unit", "tolerance", "toleranceAbs", "range", "acceptAbs"];

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const isText = (value: unknown): value is string => typeof value === "string" && !!value.trim();

/** One entry of `numericParts`, or what is wrong with it. */
function readPart(raw: unknown): NumericPart | string {
  if (!isObject(raw)) return "is not an object";
  const unknown = Object.keys(raw).filter((key) => !PART_KEYS.includes(key));
  if (unknown.length) return `has unknown keys: ${unknown.join(", ")}`;

  const { label, value, unit, tolerance, toleranceAbs, range, acceptAbs } = raw;
  const names = isText(label) ? { en: label, ro: label } : label;
  if (!isObject(names) || !isText(names.en) || !isText(names.ro) || Object.keys(names).length > 2) {
    return 'needs a label: text, or {"en": …, "ro": …}';
  }
  if (!isNumber(value)) return "needs a number as its value";
  if (unit !== undefined && !isText(unit)) return "has a unit that is not text";
  const rules = readRules({ tolerance, toleranceAbs, range, acceptAbs }, value);
  if (typeof rules === "string") return `has a wrong rule: ${rules}`;
  return {
    label: { en: names.en.trim(), ro: names.ro.trim() },
    value,
    unit: unit === undefined ? null : unitForDisplay(unit.trim()),
    ...rules,
  };
}

/** The boxes of a `numericParts` field, or null when any of it is not valid. */
export function resolveNumericParts(field: string, warn?: Warn): NumericPart[] | null {
  const fail = (message: string) => {
    warn?.(`numericParts ${message}. The answer boxes are hidden.`);
    return null;
  };
  let raw: unknown;
  try {
    raw = JSON.parse(field);
  } catch {
    return fail("is not valid JSON on one line");
  }
  if (!Array.isArray(raw) || !raw.length) return fail("is not a list with at least one part");
  if (raw.length > MAX_PARTS) return fail(`has more than ${MAX_PARTS} parts`);

  const parts: NumericPart[] = [];
  for (const [i, entry] of raw.entries()) {
    const part = readPart(entry);
    if (typeof part === "string") return fail(`entry ${i + 1} ${part}`);
    if (parts.some((p) => p.label.en === part.label.en || p.label.ro === part.label.ro)) {
      return fail(`entry ${i + 1} repeats the label "${part.label.en}"`);
    }
    parts.push(part);
  }
  return parts;
}

/** What a problem's page checks: one number, several labelled ones, or neither. */
export function resolveNumericCheck(
  fields: NumericFields,
  answer: string | null,
  options: Options = {},
): { numeric: NumericAnswer | null; numericParts: NumericPart[] | null } {
  const { numericAnswer, numericUnit, numericParts, ...rules } = fields;
  if (numericParts === undefined || isOff(numericAnswer)) {
    if (numericParts !== undefined) resolveNumericParts(numericParts, options.warn);
    const numeric = resolveNumericAnswer(numericAnswer, numericUnit, answer, { ...options, rules });
    return { numeric, numericParts: null };
  }
  const unused = NUMERIC_FIELDS.filter((f) => f !== "numericParts" && fields[f] !== undefined);
  if (unused.length) {
    options.warn?.(`${unused.join(", ")} ignored: numericParts replaces it.`);
  }
  return { numeric: null, numericParts: resolveNumericParts(numericParts, options.warn) };
}

// ---------------------------------------------------------------------------
// Grading
// ---------------------------------------------------------------------------

/**
 * What the page may know about a check before it is graded: never the target
 * or the accepted range. Both tolerances are null when a range is used.
 */
export type NumericCheckInfo = {
  unit: string | null;
  tolerance: number | null;
  toleranceAbs: number | null;
  acceptAbs: boolean;
};

export function numericCheckInfo(answer: NumericAnswer): NumericCheckInfo {
  const { unit, range, toleranceAbs = null, tolerance = NUMERIC_TOLERANCE, acceptAbs } = answer;
  return {
    unit,
    tolerance: range || toleranceAbs !== null ? null : tolerance,
    toleranceAbs,
    acceptAbs: Boolean(acceptAbs),
  };
}

export type NumericCheck =
  | { result: "correct" | "incorrect" }
  | { result: "invalid"; reason: NumericInputProblem };

/**
 * Grades a typed answer against the target, within its tolerance or range.
 *
 * "12.400" and "12,400" are read as 12.4, so "1.500" is right when the target
 * is 1.5. If that reading is wrong but 12400 would be right, the separator was
 * probably meant for thousands: ask for "12400" instead of marking it wrong.
 * In the same way "750 mpc" (milliparsecs) for 750 Mpc is a question of units.
 */
export function checkNumericAnswer(input: string, expected: NumericAnswer): NumericCheck {
  const parsed = parseNumericInput(input, expected.unit, { difference: expected.acceptAbs });
  if (!parsed.ok) return { result: "invalid", reason: parsed.reason };
  const right = (value: number | null) => value !== null && accepts(expected, value);
  if (right(parsed.value) || right(parsed.fractionValue)) return { result: "correct" };
  if (right(parsed.thousandsValue)) return { result: "invalid", reason: "ambiguous_separator" };
  if (right(parsed.caseSlipValue)) return { result: "invalid", reason: "unit_mismatch" };
  return { result: "incorrect" };
}

/** Grades each part on its own; `inputs` are in the order of `parts`. */
export function checkNumericParts(
  inputs: readonly string[],
  parts: readonly NumericPart[],
): NumericCheck[] {
  return parts.map((part, i) => checkNumericAnswer(inputs[i] ?? "", part));
}
