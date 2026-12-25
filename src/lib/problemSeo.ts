/**
 * Meta description of one problem page, built from its own metadata and the
 * start of its statement, in the language the paper was written in.
 */
import { contestLanguage } from "./quizPractice";
import { topicLabel } from "./topicLabels";

const MAX = 160;

const SYMBOLS: Record<string, string> = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", Delta: "Δ", epsilon: "ε", varepsilon: "ε",
  theta: "θ", lambda: "λ", mu: "μ", nu: "ν", pi: "π", rho: "ρ", sigma: "σ", Sigma: "Σ",
  tau: "τ", phi: "φ", varphi: "φ", Phi: "Φ", omega: "ω", Omega: "Ω",
  odot: "☉", oplus: "⊕", star: "★", circ: "°", prime: "′", times: "×", cdot: "·",
  approx: "≈", simeq: "≃", sim: "~", pm: "±", le: "≤", leq: "≤", ge: "≥", geq: "≥",
  ll: "≪", gg: "≫", neq: "≠", infty: "∞", to: "→", rightarrow: "→",
  sin: "sin", cos: "cos", tan: "tan", log: "log", ln: "ln",
};

/** Markdown and LaTeX reduced to readable one-line text. */
export function plainText(source: string): string {
  let s = source
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links
    .replace(/^\s*\|.*$/gm, " ") // tables
    .replace(/^\s*(#+|>|[-*+] )\s*/gm, "")
    .replace(/\*\*|`/g, "")
    .replace(/\{,\}/g, ",")
    .replace(/\\%/g, "%")
    .replace(/\\\\/g, " ")
    .replace(/\^\{?\\circ\}?/g, "°")
    .replace(/\^\{?\\prime\}?/g, "′")
    .replace(/\\[,;:! ]|~/g, " ")
    .replace(/\\(?:begin|end)\{[^}]*\}/g, " ");
  // Innermost first, so a fraction inside a root or another fraction unwraps.
  for (let previous = ""; previous !== s; ) {
    previous = s;
    s = s
      .replace(/\\(?:text|mathrm|mathbf|mathit|textbf|textit|operatorname|vec|bar|hat|overline)\s*\{([^{}]*)\}/g, "$1")
      .replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, "$1/$2")
      .replace(/\\sqrt\s*\{([^{}]*)\}/g, "√($1)")
      .replace(/([_^])\{([^{}]*)\}/g, "$1$2");
  }
  return s
    .replace(/\\([A-Za-z]+)/g, (_, name: string) => SYMBOLS[name] ?? " ")
    .replace(/[\\${}]/g, "")
    .replace(/\s+/g, " ")
    .replace(/ ([,.;:?!])/g, "$1")
    .trim();
}

/** Cuts at a word boundary, so the result with its ellipsis fits `max`. */
function truncate(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${cut.slice(0, space > max - 30 ? space : max - 1).replace(/[\s,.;:(–-]+$/, "")}…`;
}

export type DescribedProblem = {
  id: string;
  title: string;
  contest: string;
  year: number;
  round: string | null;
  topics: string[];
  statement: string;
};

export function problemDescription(p: DescribedProblem): string {
  const lang = contestLanguage(p.contest);
  // `ojaa-22-s1-g-07` → question 7; `ioaajr-22-01-4` → problem 1.4.
  const number = /(\d+)(?:-(\d+))?$/.exec(p.id.replace(/^[a-z]+-\d+-/, ""));
  const n = number ? [number[1], number[2]].filter(Boolean).map(Number).join(".") : "";
  const grid = p.id.includes("-g-");
  const noun = lang === "ro" ? (grid ? "grila" : "problema") : grid ? "question" : "problem";
  const lead = [`${p.contest}${p.year ? ` ${p.year}` : ""}`, p.round, n && `${noun} ${n}`]
    .filter(Boolean)
    .join(", ");
  // Exam boilerplate at the top of a paper says nothing about the problem.
  const statement = plainText(
    p.statement.replace(/^\s*(\(\d+ (puncte|points)\)|(Subiectul|Problema) [IVX\d]+\b).*$/gim, ""),
  );
  const title = plainText(p.title).replace(/[.?!…]$/, "");
  let text = `${lead}: ${title}. ${statement}`.trim();
  // A very short statement: add the chapters.
  if (text.length < 120 && p.topics.length) {
    const label = lang === "ro" ? "Capitole" : "Topics";
    text += ` ${label}: ${p.topics.map((t) => topicLabel(t, lang)).join(", ")}.`;
  }
  return truncate(text, MAX);
}
