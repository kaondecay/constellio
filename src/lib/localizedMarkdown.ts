import type { Lang } from "./i18n";

/**
 * Small Markdown helpers for content shown in both languages (team, contests).
 *
 * - Front matter: `key: value` lines between two `---` lines. A Romanian
 *   version of any field is written as `<key>_ro: …`; without one, Romanian
 *   readers see the English value.
 * - Body: English first; a line containing only `<!-- ro -->` starts the
 *   Romanian version. Without the marker, both languages show the same text.
 */
export type Localized<T = string> = Record<Lang, T>;

export const RO_MARKER = /^\s*<!--\s*ro\s*-->\s*$/m;

export function parseFrontMatter(input: string) {
  // Windows checkouts give CRLF endings (git autocrlf), and editors may add a BOM.
  const raw = input.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const meta: Record<string, string> = {};
  let body = raw;
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (match) {
    for (const line of match[1].split("\n")) {
      const index = line.indexOf(":");
      if (index === -1) continue;
      const key = line.slice(0, index).trim();
      const value = line.slice(index + 1).trim();
      if (key) meta[key] = value;
    }
    body = raw.slice(match[0].length);
  }
  return { meta, body: body.trim() };
}

/** A front-matter field in both languages; Romanian falls back to English. */
export function field(meta: Record<string, string>, key: string): Localized {
  const en = meta[key] ?? "";
  return { en, ro: meta[`${key}_ro`] || en };
}

/** Splits a body at the `<!-- ro -->` line. */
export function splitBody(body: string): Localized {
  const match = body.match(RO_MARKER);
  if (!match || match.index === undefined) return { en: body, ro: body };
  const en = body.slice(0, match.index).trim();
  const ro = body.slice(match.index + match[0].length).trim();
  return { en, ro: ro || en };
}

export function mapLocalized<T, U>(value: Localized<T>, fn: (v: T) => U): Localized<U> {
  return { en: fn(value.en), ro: fn(value.ro) };
}
