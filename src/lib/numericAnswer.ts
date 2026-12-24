/**
 * Numerical answer checking for problem pages.
 *
 * Pure functions only (no Node or browser APIs): used by the problem parser on
 * the server and by the answer box in the browser.
 *
 * - `extractNumericAnswer` finds the single target value in a problem's
 *   `answer` text, or reads the explicit `numericAnswer` frontmatter field.
 * - `parseNumericInput` reads what a visitor typed (`1.234e9`, `3,64`,
 *   `1.2 × 10^9 km`, `2π/3`, …) or says why it can't.
 * - `withinTolerance` is the 10% relative check.
 */

export type NumericAnswer = {
  value: number;
  /** Unit as MathText-ready text (`$…$` when it is LaTeX), or null. */
  unit: string | null;
};

/** Relative tolerance accepted as correct: 10%. */
export const NUMERIC_TOLERANCE = 0.1;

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
  if (expected === 0) return Math.abs(actual) <= 1e-12;
  const scale = Math.abs(expected);
  return Math.abs(actual - expected) <= tolerance * scale + 1e-12 * scale;
}

/** Exponent after a mantissa: `e9`, `E-3`, `× 10^9`, `x10^{-3}`, `*10**9`, `·10^9`. */
const EXPONENT_RE =
  /^(?:[eE]\s*([+-]?\d+)|\s*(?:[x×*·]|\\times|\\cdot)\s*10\s*(?:\^|\*\*)\s*\{?\s*([+-]?\d+)\s*\}?)/;
/** `10^9` written alone (mantissa is exactly 10). */
const POWER_RE = /^\s*(?:\^|\*\*)\s*\{?\s*([+-]?\d+)\s*\}?/;

function normaliseMinus(text: string) {
  return text.replace(/[−–‒]/g, "-");
}

/** Why a typed answer could not be read; each has its own hint on the page. */
export type NumericInputProblem =
  | "empty"
  /** Not one number: "5h 30min", "2+3", "1/0", "1.2.3", "NaN". */
  | "invalid_format"
  /** Text after the number, on a problem that shows no unit. */
  | "unexpected_text"
  /** A unit other than the one the problem asks for. */
  | "unit_mismatch"
  /** "12.400" typed where 12400 is expected (only found when grading). */
  | "ambiguous_separator";

export type NumericInput =
  | {
      ok: true;
      value: number;
      /** The value if a lone "." or "," before exactly 3 digits groups thousands. */
      thousandsValue: number | null;
      /** The unit as typed (it matched the expected one), or null. */
      unit: string | null;
    }
  | { ok: false; reason: NumericInputProblem };

const MAX_INPUT_LENGTH = 100;

const SUPERSCRIPTS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const SUPERSCRIPT_RE = /[⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g;

function readSuperscript(run: string) {
  return run.replace(/./g, (c) => (c === "⁻" ? "-" : c === "⁺" ? "+" : SUPERSCRIPTS.indexOf(c)) + "");
}

/** One spelling for the glyphs and LaTeX that students type for the same thing. */
function normaliseInput(input: string) {
  return normaliseMinus(input)
    .replace(/[\u200b\u2060\ufeff]/g, "")
    .replace(SUPERSCRIPT_RE, (run) => `^{${readSuperscript(run)}}`)
    .replace(/\{,\}/g, ",")
    .replace(/\\[,;:! ]/g, " ")
    .replace(/\\times(?![a-z])|\\cdot(?![a-z])|[×·⋅∙•]/g, "*")
    .replace(/\*\*/g, "^")
    .replace(/\\pi(?![a-z])/g, "π")
    .replace(/’/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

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
 * multiple/fraction of π, optionally after "m =" and before the expected unit.
 *
 * The whole text must be understood. Leftovers are reported, never cut off:
 * "5h 30min" is not 5.
 *
 * `expectedUnit` is the unit the page shows beside the box (`NumericAnswer.unit`).
 * A typed unit is accepted only if it is that one; nothing is converted.
 */
export function parseNumericInput(input: string, expectedUnit: string | null = null): NumericInput {
  const fail = (reason: NumericInputProblem): NumericInput => ({ ok: false, reason });
  const typed = String(input ?? "");
  if (!typed.trim()) return fail("empty");
  if (typed.length > MAX_INPUT_LENGTH) return fail("invalid_format");

  let text = stripDollars(normaliseInput(typed));
  text = stripDollars(text.replace(ASSIGNMENT_RE, ""));

  const sign = /^[+-]/.exec(text)?.[0];
  if (sign) text = text.slice(1).trimStart();
  const signed = (n: number) => (sign === "-" ? -n : n);

  let value: number;
  let thousandsValue: number | null = null;
  let rest: string;

  const first = takeDigits(text);
  if (first) {
    rest = first.rest;
    value = Number(first.digits);
    const exp = TYPED_EXPONENT_RE.exec(rest);
    const power = first.digits === "10" ? TYPED_POWER_RE.exec(rest) : null;
    const pi = /^\s*\*?\s*/.exec(rest)![0].length;
    if (exp || power) {
      const match = (exp ?? power)!;
      const n = match.slice(1).find((g) => g !== undefined)!;
      const mantissa = exp ? first.digits : "1";
      value = Number(`${mantissa}e${n}`);
      // Too small for a double: not a real 0.
      if (value === 0 && Number(mantissa) !== 0) return fail("invalid_format");
      rest = rest.slice(match[0].length);
    } else {
      let grouped = first.grouped ? value * 1000 : null;
      const piMatch = PI_RE.exec(rest.slice(pi));
      if (piMatch) {
        value *= Math.PI;
        if (grouped !== null) grouped *= Math.PI;
        rest = rest.slice(pi + piMatch[0].length);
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
    const pi = PI_RE.exec(text);
    if (!pi) return fail("invalid_format");
    value = Math.PI;
    rest = text.slice(pi[0].length);
    const over = divisor(rest);
    if (over) {
      value /= over.value;
      rest = over.rest;
    }
  }
  if (!Number.isFinite(value)) return fail("invalid_format");

  const unit = rest.trim().replace(/^\$([^$]*)\$$/, "$1").trim();
  if (unit) {
    if (!isUnitText(unit)) return fail("invalid_format");
    if (!expectedUnit) return fail("unexpected_text");
    if (!sameUnit(unit, expectedUnit)) return fail("unit_mismatch");
  }
  return {
    ok: true,
    value: signed(value),
    thousandsValue: thousandsValue === null ? null : signed(thousandsValue),
    unit: unit || null,
  };
}

/** "/ 4" after a numerator. Dividing by 0 gives Infinity, which is rejected. */
function divisor(text: string) {
  const slash = /^\s*\/\s*(?=[\d.,])/.exec(text);
  const number = slash && takeDigits(text.slice(slash[0].length));
  return number && { value: Number(number.digits), rest: number.rest };
}

// ---------------------------------------------------------------------------
// Units: recognised, not converted
// ---------------------------------------------------------------------------

/** Could be a unit ("km", "M_\odot", "m/s^2", "°"), not more maths or another number. */
function isUnitText(text: string) {
  const withoutPowers = text.replace(/(\p{L}\}?)\^?(\{?)-?[1-9](\}?)(?![\d\p{L}.,])/gu, "$1");
  return (
    !/^[*/]/.test(text) && !/[πΠ]/.test(text) && /^[\p{L}\s\\_{}^/°º˚∘⊙☉⊕′″"'%.*-]+$/u.test(withoutPowers)
    && !/(?:^|[^\p{L}])-|-(?!\p{L})/u.test(withoutPowers)
  );
}

/** Spellings of one and the same unit, in English and Romanian. */
const UNIT_ALIASES: Record<string, string> = Object.fromEntries(
  [
    "s sec second seconds secunda secunde secundă",
    "min mins minute minutes minut",
    "h hr hrs hour hours ora ore oră",
    "day d days zi zile",
    "year y yr yrs years an ani",
    "m meter meters metre metres metru metri",
    "km kilometer kilometers kilometre kilometres kilometru kilometri",
    "au ua",
    "ly al",
    "pc parsec parsecs parseci",
    "mag mags magnitude magnitudes magnitudine magnitudini",
    "rad radian radians radiani",
    "deg degree degrees grad grade",
    "arcmin ' arcminute arcminutes",
    "arcsec '' \" arcsecond arcseconds",
    "k kelvin",
    "pixel px pixels pixeli",
    "photon photons foton fotoni",
  ].flatMap((line) => {
    const names = line.split(" ");
    return names.map((name) => [name, names[0]]);
  }),
);

/** `$\text{ km}$`, `km` and `KM` → "km"; `m s^{-1}` and `m/s` → "m /s". */
function canonicalUnit(raw: string) {
  const text = normaliseInput(raw)
    .replace(/\$/g, " ")
    .replace(/\\(?:text|mathrm|rm)(?![a-z])/g, "")
    .replace(/\\odot|[⊙☉]/g, "sun")
    .replace(/\\oplus|⊕/g, "earth")
    .replace(/\^?\s*\{?\s*(?:\\circ|[°º˚∘])\s*\}?/g, "deg")
    .replace(/\\prime|′/g, "'")
    .replace(/″/g, "''")
    .replace(/\\mu(?![a-z])|µ/g, "μ")
    .replace(/\\AA|\u212b/g, "å")
    .toLowerCase()
    // A raised m is magnitudes: 1.58^m.
    .replace(/^\s*\^\s*\{?\s*m\s*\}?\s*$/, "mag")
    .replace(/light[\s-]years?|ani?[\s-]lumin[aă]/g, "ly")
    .replace(/\bper\b/g, "/")
    .replace(/[\\{}_.]/g, "")
    .replace(/^\s*\^/, "")
    .replace(/\s+(?=(?:sun|earth)\b)/g, "")
    .replace(/\*/g, " ");
  return [...text.matchAll(/(\/?)\s*([^\s/]+)/g)]
    .map(([, slash, token]) => {
      const [, name, minus, power] = /^(.*?)(?:\^?(-?)(\d))?$/.exec(token)!;
      const below = Boolean(slash) !== Boolean(minus);
      const raised = power && power !== "1" ? power : "";
      return `${below ? "/" : ""}${UNIT_ALIASES[name] ?? name}${raised}`;
    })
    .sort()
    .join(" ");
}

/**
 * True for two spellings of the same unit. Case is ignored, so this can't tell
 * mm from Mm; the number is still graded against the unit shown on the page.
 */
function sameUnit(typed: string, expected: string) {
  const a = canonicalUnit(typed);
  const b = canonicalUnit(expected);
  // Magnitudes are shown as a raised m, which people type as a plain one.
  return a === b || (b === "mag" && a === "m");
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

/**
 * The checker's target for a problem: the `numericAnswer` frontmatter field
 * when present (`none` turns the checker off), otherwise the value found in
 * the answer text. `warn` hears about fields that have no effect.
 */
export function resolveNumericAnswer(
  field: string | undefined,
  unitField: string | undefined,
  answer: string | null,
  options: { decimalComma?: boolean; warn?: (message: string) => void } = {},
): NumericAnswer | null {
  const { warn } = options;
  const explicit = field?.trim();
  const unitText = unitField?.trim();
  if (explicit && !/^(none|false|no|off)$/i.test(explicit)) {
    const unit = unitText
      ? unitText.includes("$") || !/[\\^_{}]/.test(unitText)
        ? unitText
        : `$${unitText}$`
      : (extractNumericAnswer(answer, options)?.unit ?? null);
    const parsed = parseNumericInput(explicit, unit);
    if (parsed.ok) return { value: parsed.value, unit };
    warn?.(`numericAnswer "${explicit}" is not a number (${parsed.reason}): the answer box is hidden.`);
    return null;
  }
  if (unitText) {
    warn?.(`numericUnit "${unitText}" is ignored: it needs a number in numericAnswer.`);
  }
  return explicit ? null : extractNumericAnswer(answer, options);
}

export type NumericCheck =
  | { result: "correct" | "incorrect" }
  | { result: "invalid"; reason: NumericInputProblem };

/**
 * Grades a typed answer against the target with the 10% tolerance.
 *
 * "12.400" and "12,400" are read as 12.4, so "1.500" is right when the target
 * is 1.5. If that reading is wrong but 12400 would be right, the separator was
 * probably meant for thousands: ask for "12400" instead of marking it wrong.
 */
export function checkNumericAnswer(input: string, expected: NumericAnswer): NumericCheck {
  const parsed = parseNumericInput(input, expected.unit);
  if (!parsed.ok) return { result: "invalid", reason: parsed.reason };
  if (withinTolerance(parsed.value, expected.value)) return { result: "correct" };
  if (parsed.thousandsValue !== null && withinTolerance(parsed.thousandsValue, expected.value)) {
    return { result: "invalid", reason: "ambiguous_separator" };
  }
  return { result: "incorrect" };
}
