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
