/**
 * Units for the numerical answer checker: reading them, and converting between
 * two units of the same kind. Pure functions, used on the server and in the
 * browser.
 *
 * - SI symbols are case-sensitive, prefix included: mm is not Mm, mW is not MW.
 * - Words ("years", "ani", "ore", "deg") are not.
 * - A symbol typed in the wrong case is read only when a single unit can be
 *   meant: "KM" is km, but "MPA" could be mPa or MPa and is not read.
 * - Anything else is a unit of its own: it equals itself and never converts.
 *   So do "sidereal days", which must not pass for solar days, and magnitudes.
 * - °C and K differ by an offset, applied only between two plain temperatures
 *   ("17 °C" to K). Inside a compound unit (°C/km) a degree is a kelvin.
 */

export function normaliseMinus(text: string) {
  return text.replace(/[−–‒]/g, "-");
}

const SUPERSCRIPTS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const SUPERSCRIPT_RE = /[⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g;

function readSuperscript(run: string) {
  return run.replace(
    /./g,
    (c) => (c === "⁻" ? "-" : c === "⁺" ? "+" : SUPERSCRIPTS.indexOf(c)) + "",
  );
}

/** One spelling for the glyphs and LaTeX that students type for the same thing. */
export function normaliseInput(input: string) {
  return normaliseMinus(input)
    .replace(/[\u200b\u2060\ufeff]/g, "")
    .replace(/A\u030a|\u212b/g, "Å")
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

/** Exponents of the base quantities, e.g. `{ m: 1, s: -1 }`; `{}` is a pure number. */
type Dimensions = Record<string, number>;
type Unit = { dims: Dimensions; factor: number };

/*
 * Constants, in SI:
 *   AU     1.495978707e11 m           exact, IAU 2012 B2
 *   ly     9.4607304725808e15 m       exact, c × one Julian year
 *   pc     3.0856775814913673e16 m    exact, 648000/π AU, IAU 2015 B2
 *   yr     365.25 × 86400 s           Julian year
 *   month  yr / 12 = 30.4375 d        so 6 months are exactly half a year
 *   Å      1e-10 m, erg 1e-7 J        exact
 *   R☉     6.957e8 m, L☉ 3.828e26 W   nominal, IAU 2015 B3
 *   R⊕     6.3781e6 m                 nominal equatorial, IAU 2015 B3
 *   R_J    7.1492e7 m                 nominal equatorial, IAU 2015 B3
 *   M☉     1.98841e30 kg, M⊕ 5.97217e24 kg, M_J 1.89812e27 kg
 *                                     nominal GM (IAU 2015 B3) / G (CODATA 2018)
 *   eV     1.602176634e-19 J          exact, SI 2019
 *   Jy     1e-26 W m⁻² Hz⁻¹           exact
 */
const AU = 1.495978707e11;
const DAY = 86400;
const YEAR = 365.25 * DAY;
const DEGREE = Math.PI / 180;
/** 0 °C in kelvins. */
const ZERO_CELSIUS = 273.15;

const LENGTH: Dimensions = { m: 1 };
const MASS: Dimensions = { kg: 1 };
const TIME: Dimensions = { s: 1 };
const ENERGY: Dimensions = { kg: 1, m: 2, s: -2 };
const POWER: Dimensions = { kg: 1, m: 2, s: -3 };
const ANGLE: Dimensions = { rad: 1 };

const PREFIXES: Record<string, number> = {
  f: 1e-15,
  p: 1e-12,
  n: 1e-9,
  μ: 1e-6,
  u: 1e-6,
  m: 1e-3,
  c: 1e-2,
  d: 1e-1,
  h: 1e2,
  k: 1e3,
  M: 1e6,
  G: 1e9,
  T: 1e12,
  P: 1e15,
};

/** Take any SI prefix: km, Mpc, Gyr, mJy, … */
const PREFIXED: Record<string, Unit> = {
  m: { dims: LENGTH, factor: 1 },
  pc: { dims: LENGTH, factor: (648000 / Math.PI) * AU },
  ly: { dims: LENGTH, factor: 9.4607304725808e15 },
  s: { dims: TIME, factor: 1 },
  yr: { dims: TIME, factor: YEAR },
  g: { dims: MASS, factor: 1e-3 },
  K: { dims: { K: 1 }, factor: 1 },
  N: { dims: { kg: 1, m: 1, s: -2 }, factor: 1 },
  Pa: { dims: { kg: 1, m: -1, s: -2 }, factor: 1 },
  bar: { dims: { kg: 1, m: -1, s: -2 }, factor: 1e5 },
  J: { dims: ENERGY, factor: 1 },
  eV: { dims: ENERGY, factor: 1.602176634e-19 },
  W: { dims: POWER, factor: 1 },
  Hz: { dims: { s: -1 }, factor: 1 },
  Jy: { dims: { kg: 1, s: -2 }, factor: 1e-26 },
  // Tesla
  T: { dims: { kg: 1, s: -2, A: -1 }, factor: 1 },
};

const PLAIN: Record<string, Unit> = {
  AU: { dims: LENGTH, factor: AU },
  Å: { dims: LENGTH, factor: 1e-10 },
  Rsun: { dims: LENGTH, factor: 6.957e8 },
  Rearth: { dims: LENGTH, factor: 6.3781e6 },
  Rjup: { dims: LENGTH, factor: 7.1492e7 },
  min: { dims: TIME, factor: 60 },
  h: { dims: TIME, factor: 3600 },
  d: { dims: TIME, factor: DAY },
  month: { dims: TIME, factor: YEAR / 12 },
  t: { dims: MASS, factor: 1e3 },
  Msun: { dims: MASS, factor: 1.98841e30 },
  Mearth: { dims: MASS, factor: 5.97217e24 },
  Mjup: { dims: MASS, factor: 1.89812e27 },
  erg: { dims: ENERGY, factor: 1e-7 },
  Lsun: { dims: POWER, factor: 3.828e26 },
  // The size of a degree; convertUnit adds the offset of the scale.
  degC: { dims: { K: 1 }, factor: 1 },
  rad: { dims: ANGLE, factor: 1 },
  deg: { dims: ANGLE, factor: DEGREE },
  arcmin: { dims: ANGLE, factor: DEGREE / 60 },
  arcsec: { dims: ANGLE, factor: DEGREE / 3600 },
  mas: { dims: ANGLE, factor: DEGREE / 3600e3 },
  μas: { dims: ANGLE, factor: DEGREE / 3600e6 },
  "%": { dims: {}, factor: 0.01 },
  mag: { dims: { mag: 1 }, factor: 1 },
  siderealday: { dims: { siderealday: 1 }, factor: 1 },
};

const SYMBOLS = new Map<string, Unit>(Object.entries(PLAIN));
for (const [symbol, unit] of Object.entries(PREFIXED)) {
  SYMBOLS.set(symbol, unit);
  for (const [prefix, size] of Object.entries(PREFIXES)) {
    SYMBOLS.set(prefix + symbol, { dims: unit.dims, factor: size * unit.factor });
  }
}

/** Lower-case spelling → the one symbol it can stand for, or null if several. */
const ANY_CASE = new Map<string, string | null>();
for (const symbol of SYMBOLS.keys()) {
  const lower = symbol.toLowerCase();
  ANY_CASE.set(lower, ANY_CASE.has(lower) ? null : symbol);
}

/** Names of units in English and Romanian, matched in any case. */
const WORDS = new Map<string, string>(
  [
    "s sec second seconds secunda secunde secundă",
    "min mins minute minutes minut",
    "h hr hrs hour hours ora ore oră",
    "d day days zi zile",
    "month months luna lună luni",
    "yr y year yrs years an ani",
    "m meter meters metre metres metru metri",
    "km kilometer kilometers kilometre kilometres kilometru kilometri",
    "AU ua",
    "Å angstrom angstroms angstromi ångström ångströms",
    "erg ergs ergi",
    "ly al",
    "pc parsec parsecs parseci",
    "mag mags magnitude magnitudes magnitudine magnitudini",
    "rad radian radians radiani",
    "deg degree degrees grad grade",
    "arcmin ' arcminute arcminutes",
    "arcsec '' \" arcsecond arcseconds",
    "K kelvin",
    "pixel px pixels pixeli",
    "photon photons foton fotoni",
  ].flatMap((line) => {
    const [symbol, ...names] = line.split(" ");
    return names.map((name): [string, string] => [name, symbol]);
  }),
);

/**
 * The symbol a typed name stands for. An unknown name is kept in lower case,
 * marked "?" so that "MM" does not turn into the symbol mm.
 */
function symbolFor(name: string) {
  const lower = name.toLowerCase();
  return WORDS.get(lower) ?? (SYMBOLS.has(name) ? name : (ANY_CASE.get(lower) ?? `?${lower}`));
}

/** The units under one slash: `/(kg K)`. */
export const UNIT_GROUP_RE = /\/\s*\(([^()/]*)\)/g;

/** `$\text{ km}$` → "km", `M_{\odot}` → "Msun", `''  per pixel` → "'' / pixel". */
function plainUnit(raw: string) {
  return (
    normaliseInput(raw)
      .replace(/\$/g, " ")
      // "\text{m}^{-2}\text{s}^{-1}" is two units, also without a space.
      .replace(/([}\d])\s*\\(?:text|mathrm|rm)(?![a-z])/g, "$1 ")
      .replace(/\\(?:text|mathrm|rm)(?![a-z])/g, "")
      .replace(/\\odot|[⊙☉]/g, "sun")
      .replace(/\\oplus|⊕/g, "earth")
      .replace(/\^?\s*\{?\s*(?:\\circ|[°º˚∘])\s*\}?/g, "deg")
      .replace(/\\prime|′/g, "'")
      .replace(/″/g, "''")
      .replace(/\\mu(?![a-z])|µ/g, "μ")
      .replace(/\\AA(?![a-z])/gi, "Å")
      .replace(/(?:deg(?:rees?)?|grade?)?\s*celsius(?!\p{L})/giu, " degC")
      .replace(/(?:deg(?:rees?)?|grade?)\s*C(?!\p{L})/gu, " degC")
      // "J/(kg K)" is J/kg/K.
      .replace(UNIT_GROUP_RE, (_, group: string) => `/${group.trim().split(/[\s*]+/).join("/")}`)
      // A raised m is magnitudes: 1.58^m.
      .replace(/^\s*\^\s*\{?\s*m\s*\}?\s*$/, "mag")
      .replace(/light[\s-]years?|ani?[\s-]lumin[aă]/gi, "ly")
      .replace(/sidereal\s+days?|zi(?:le)?\s+sideral[eăa]/gi, "siderealday")
      .replace(/solar\s+mass(?:es)?|mas[eăa]\s+solar[eăa]/gi, "Msun")
      .replace(/solar\s+radi(?:us|i)|raz[eăa]\s+solar[eăa]/gi, "Rsun")
      // M_S and M_J, before the subscript is lost: "MJ" is a megajoule.
      .replace(/M\s*_\s*\{?\s*S\s*\}?(?!\p{L})/gu, "Msun")
      .replace(/([MR])\s*_\s*\{?\s*J(?:up)?\s*\}?(?!\p{L})/gu, "$1jup")
      .replace(/\bper\b/gi, "/")
      .replace(/[\\{}_.]/g, "")
      .replace(/^\s*\^/, "")
      .replace(/\s+(?=(?:sun|earth)\b)/gi, "")
      .replace(/\*/g, " ")
      .trim()
  );
}

/** `spelling` is the same for two ways of writing one unit; `m s^-1` is `m/s`. */
function readUnit(raw: string): Unit & { spelling: string } {
  const dims: Dimensions = {};
  const names: string[] = [];
  let factor = 1;
  for (const [, slash, token] of plainUnit(raw).matchAll(/(\/?)\s*([^\s/]+)/g)) {
    const [, name, minus, digit] = /^(.*?)(?:\^?(-?)(\d))?$/.exec(token)!;
    const below = Boolean(slash) !== Boolean(minus);
    const power = Number(digit ?? 1) * (below ? -1 : 1);
    const symbol = symbolFor(name);
    const unit = SYMBOLS.get(symbol) ?? { dims: { [symbol]: 1 }, factor: 1 };
    factor *= unit.factor ** power;
    for (const [base, exponent] of Object.entries(unit.dims)) {
      dims[base] = (dims[base] ?? 0) + exponent * power;
    }
    names.push(`${symbol}${power}`);
  }
  return { dims, factor, spelling: names.sort().join(" ") };
}

function sameDimensions(a: Dimensions, b: Dimensions) {
  return Object.keys({ ...a, ...b }).every((base) => (a[base] ?? 0) === (b[base] ?? 0));
}

export type UnitConversion = {
  /** Multiplies a value in the typed unit to give it in the expected one. */
  factor: number;
  /** Added after the factor: 273.15 from °C to K, otherwise 0. Not for differences. */
  offset: number;
  /** The two differ only in the case of a letter: "mpc" typed where Mpc is asked. */
  caseSlip: boolean;
};

/**
 * How to turn a value in `typed` into `expected`, or null when the two do not
 * measure the same thing (or one is unknown). `expected` "" is a pure number,
 * which only "%" converts to.
 */
export function convertUnit(typed: string, expected: string): UnitConversion | null {
  const same = { factor: 1, offset: 0, caseSlip: false };
  // The page's own spelling is always right, also "MJ" for M_J.
  const written = (raw: string) => raw.replace(/[\s$\\{}_]/g, "");
  if (written(typed) === written(expected)) return same;

  const from = readUnit(typed);
  const to = readUnit(expected);
  if (from.spelling === to.spelling) return same;
  // Magnitudes are shown as a raised m, which people type as a plain one.
  if (from.spelling === "m1" && to.spelling === "mag1") return same;
  if (!sameDimensions(from.dims, to.dims)) return null;
  // Only a unit that is °C and nothing else has its zero elsewhere.
  const zero = (unit: { spelling: string }) => (unit.spelling === "degC1" ? ZERO_CELSIUS : 0);
  return {
    factor: from.factor / to.factor,
    offset: (zero(from) - zero(to)) / to.factor,
    caseSlip: from.spelling.toLowerCase() === to.spelling.toLowerCase(),
  };
}

export function isPercent(unit: string) {
  return readUnit(unit).spelling === "%1";
}
