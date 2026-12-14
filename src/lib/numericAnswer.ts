/**
 * Numerical answer checking for problem pages.
 *
 * Pure functions only (no Node or browser APIs): used by the problem parser on
 * the server and by the answer box in the browser.
 *
 * - `extractNumericAnswer` finds the single target value in a problem's
 *   `answer` text, or reads the explicit `numericAnswer` frontmatter field.
 * - `parseNumberInput` reads what a visitor typed (`1.234e9`, `-4.5e-3`,
 *   `3,64`, `1.2 × 10^9 km`, …).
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

/**
 * Reads a number typed by a visitor. Accepts decimals with a dot or a comma,
 * e/E notation, `× 10^n` forms, thousands separators (`1,234.5`, `1.234,5`)
 * and trailing units (`96 km`, `4.2e4 M_sun`), which are ignored.
 * Returns null when no number can be read.
 */
export function parseNumberInput(input: string): number | null {
  let text = normaliseMinus(String(input ?? "")).trim();
  // A leading "≈", "~" or "=" is harmless.
  text = text.replace(/^(?:≈|~|=|\\approx)\s*/, "");
  if (!text) return null;

  const m = /^([+-])?\s*(\d[\d.,']*|[.,]\d+)/.exec(text);
  if (!m) return null;
  const sign = m[1] === "-" ? -1 : 1;
  let digits = m[2];
  // A trailing separator belongs to the sentence, not the number ("3, km").
  let consumed = m[0].length;
  while (/[.,']$/.test(digits)) {
    digits = digits.slice(0, -1);
    consumed -= 1;
  }
  const mantissa = readMantissa(digits);
  if (mantissa === null) return null;

  let rest = text.slice(consumed);
  let value = mantissa;
  const exp = EXPONENT_RE.exec(rest);
  if (exp) {
    value = mantissa * 10 ** Number(exp[1] ?? exp[2]);
    rest = rest.slice(exp[0].length);
  } else if (digits === "10") {
    const pow = POWER_RE.exec(rest);
    if (pow) {
      value = 10 ** Number(pow[1]);
      rest = rest.slice(pow[0].length);
    }
  }
  // Whatever follows must be a unit, not more of a number ("5 6", "2e").
  if (/^\s*[.,]?\d/.test(rest)) return null;

  const result = sign * value;
  return Number.isFinite(result) ? result : null;
}

/**
 * "0.5", "3,64" (a lone comma is a decimal comma), "1,234.5", "1.234,5",
 * "1,234,567", "1'000" → number. Thousands groups must have three digits, so
 * "1.2.3" is rejected rather than misread.
 */
function readMantissa(raw: string): number | null {
  let s = raw.replace(/'/g, "");
  const commas = (s.match(/,/g) ?? []).length;
  const dots = (s.match(/\./g) ?? []).length;
  const grouped = (intPart: string, sep: string) =>
    new RegExp(`^\\d{1,3}(?:\\${sep}\\d{3})+$`).test(intPart);
  if (commas && dots) {
    // The separator that comes last is the decimal one.
    const decimal = s.lastIndexOf(",") > s.lastIndexOf(".") ? "," : ".";
    const thousands = decimal === "," ? "." : ",";
    const at = s.lastIndexOf(decimal);
    const intPart = s.slice(0, at);
    if (s.indexOf(decimal) !== at || !grouped(intPart, thousands)) return null;
    s = `${intPart.split(thousands).join("")}.${s.slice(at + 1)}`;
  } else if (commas > 1 || dots > 1) {
    const sep = commas > 1 ? "," : ".";
    if (!grouped(s, sep)) return null;
    s = s.split(sep).join("");
  } else {
    s = s.replace(",", ".");
  }
  if (!/^(\d+\.?\d*|\.\d+)$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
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
 * the answer text.
 */
export function resolveNumericAnswer(
  field: string | undefined,
  unitField: string | undefined,
  answer: string | null,
  options: { decimalComma?: boolean } = {},
): NumericAnswer | null {
  const explicit = field?.trim();
  if (explicit) {
    if (/^(none|false|no|off)$/i.test(explicit)) return null;
    const value = parseNumberInput(explicit);
    if (value === null) return null;
    const unit = unitField?.trim();
    return {
      value,
      unit: unit
        ? unit.includes("$") || !/[\\^_{}]/.test(unit)
          ? unit
          : `$${unit}$`
        : (extractNumericAnswer(answer, options)?.unit ?? null),
    };
  }
  return extractNumericAnswer(answer, options);
}

/**
 * Every reading of a typed number. "1,500" is ambiguous (1.5 with a decimal
 * comma, 1500 with a thousands comma), so both are tried; they differ 1000×,
 * so accepting either can't pass a wrong answer within 10%.
 */
export function parseNumberCandidates(input: string): number[] {
  const first = parseNumberInput(input);
  if (first === null) return [];
  const text = normaliseMinus(String(input ?? "")).trim();
  const m = /^((?:≈|~|=)?\s*[+-]?\s*)(\d{1,3}(?:,\d{3})+)(?![\d.,])/.exec(text);
  if (!m) return [first];
  const other = parseNumberInput(m[1] + m[2].replace(/,/g, "") + text.slice(m[0].length));
  return other === null || other === first ? [first] : [first, other];
}

export type NumericCheck = "correct" | "incorrect" | "invalid";

/** Grades a typed answer against the target with the 10% tolerance. */
export function checkNumericAnswer(input: string, expected: number): NumericCheck {
  const candidates = parseNumberCandidates(input);
  if (!candidates.length) return "invalid";
  return candidates.some((v) => withinTolerance(v, expected)) ? "correct" : "incorrect";
}
