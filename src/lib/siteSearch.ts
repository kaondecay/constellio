/**
 * Ranking for the header search (Ctrl/Cmd + K). Pure functions, shared by the
 * server-side problem search and the client-side search over static pages.
 */

export function searchTerms(query: string) {
  return query.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").split(/\s+/).filter(Boolean);
}

/** Lower-cased, accent-free text for matching ("ș" matches "s"). */
export function fold(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export type Field = { text: string; weight: number };

/**
 * Scores a record: every term must appear in some field (AND), and each term
 * counts once, in its best field; a field that starts with the term scores a
 * little more. Returns 0 when a term is missing.
 */
export function scoreFields(terms: string[], fields: Field[]) {
  if (!terms.length) return 0;
  const folded = fields.map((f) => ({ text: fold(f.text), weight: f.weight }));
  let total = 0;
  for (const term of terms) {
    let best = 0;
    for (const f of folded) {
      const at = f.text.indexOf(term);
      if (at < 0) continue;
      const startsWord = at === 0 || /[^a-z0-9]/.test(f.text[at - 1] ?? "");
      best = Math.max(best, f.weight * (at === 0 ? 1.5 : startsWord ? 1.2 : 1));
    }
    if (!best) return 0;
    total += best;
  }
  return total;
}

/** A window of `text` around the first term found, with ellipses. */
export function snippet(text: string, terms: string[], width = 140) {
  const lower = fold(text);
  const hit = terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0);
  const at = hit.length ? Math.min(...hit) : 0;
  const start = Math.max(0, at - Math.floor(width / 3));
  const end = Math.min(text.length, start + width);
  return `${start > 0 ? "…" : ""}${text.slice(start, end).trim()}${end < text.length ? "…" : ""}`;
}

/** One problem in `/problem-search.json` (built by vite-plugins/problem-index.ts). */
export type ProblemSearchDoc = {
  id: string;
  title: string;
  contest: string;
  year: number;
  topics: string[];
  /** Statement with Markdown/LaTeX noise removed. Never the answer or solution. */
  text: string;
};

export type ProblemSearchHit = {
  id: string;
  title: string;
  contest: string;
  year: number;
  /** Statement excerpt around the match. */
  snippet: string;
};

/** Strips images, links, emphasis and math delimiters so snippets read as prose. */
export function plainStatement(markdown: string) {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^#+\s*/gm, "")
    .replace(/[*_`]+/g, "")
    .replace(/\$\$?/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Best matches over problem ids, titles, topics and statements. */
export function rankProblems(query: string, docs: ProblemSearchDoc[]): ProblemSearchHit[] {
  const terms = searchTerms(query);
  if (!terms.length || query.trim().length < 2) return [];
  return docs
    .map((doc) => ({
      doc,
      score: scoreFields(terms, [
        { text: doc.id, weight: 12 },
        { text: doc.title, weight: 10 },
        { text: `${doc.contest} ${doc.year || ""}`, weight: 6 },
        { text: doc.topics.join(" · "), weight: 5 },
        { text: doc.text, weight: 2 },
      ]),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.doc.id.localeCompare(b.doc.id))
    .slice(0, 8)
    .map(({ doc }) => ({
      id: doc.id,
      title: doc.title,
      contest: doc.contest,
      year: doc.year,
      snippet: snippet(doc.text, terms),
    }));
}

let problemDocs: Promise<ProblemSearchDoc[]> | null = null;

/** The search file, fetched once per visit; a failed download is retried. */
export function loadProblemDocs(): Promise<ProblemSearchDoc[]> {
  problemDocs ??= fetch("/problem-search.json")
    .then((res) => {
      if (!res.ok) throw new Error(`problem-search.json: ${res.status}`);
      return res.json() as Promise<ProblemSearchDoc[]>;
    })
    .catch((error) => {
      problemDocs = null;
      throw error;
    });
  return problemDocs;
}
