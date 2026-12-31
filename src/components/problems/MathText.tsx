import { useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

import { normaliseImageSrc } from "@/lib/problemParse";

/**
 * Renders text that mixes plain prose with LaTeX written between
 * `$...$` (inline) or `$$...$$` (display), plus Markdown images written as
 * `![alt](/problems/figure.png)`. Blank lines start a new paragraph.
 */
export function MathText({ text, className = "" }: { text: string; className?: string }) {
  // The whole object is memoized, not just the string: React 19 rewrites innerHTML
  // whenever it gets a new one. Under a ticking quiz clock that replaced the nodes
  // mid-press, and the browser dropped the click.
  const html = useMemo(() => ({ __html: renderMathText(text) }), [text]);
  return (
    <div
      // `math-text` (src/styles.css) makes wide display equations scroll inside
      // their own strip with a thin dark scrollbar, never widening the page.
      // No common ligatures: Manrope draws "(c)" as "©", garbling part labels.
      className={`math-text max-w-full [font-variant-ligatures:no-common-ligatures] min-w-0 space-y-3 leading-relaxed [&_.katex-display]:my-4 [&_img]:mt-3 [&_img]:max-w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-border/50 ${className}`}
      dangerouslySetInnerHTML={html}
    />
  );
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttr(value: string) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}

const IMAGE_RE = /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;

/** Turns Markdown image tags into <img> markup. */
function renderImages(segment: string, render: (part: string) => string) {
  let out = "";
  let last = 0;
  IMAGE_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = IMAGE_RE.exec(segment)) !== null) {
    out += render(segment.slice(last, match.index));
    const alt = escapeAttr(match[1] ?? "");
    const src = escapeAttr(normaliseImageSrc(match[2] ?? ""));
    // A figure that has not been added yet should not leave a broken icon.
    out += `<img src="${src}" alt="${alt}" loading="lazy" onerror="this.style.display='none'" />`;
    last = match.index + match[0].length;
  }
  out += render(segment.slice(last));
  return out;
}

/** Escapes prose and turns single newlines into line breaks. */
function escapeProse(value: string) {
  // `<br>` (not `<br/>`): the browser serialises br elements back as `<br>`,
  // so the slash-less form keeps server and client HTML identical.
  return escapeHtml(value).replace(/\n/g, "<br>");
}

const BOLD_OPEN = '<strong class="font-semibold text-white">';
const BOLD_CLOSE = "</strong>";

type Piece = { prose: string } | { html: string };

/** Splits a segment into prose and rendered `$…$` / `$$…$$` formulas. */
function splitMath(segment: string): Piece[] {
  const pieces: Piece[] = [];
  let index = 0;
  while (index < segment.length) {
    const start = segment.indexOf("$", index);
    if (start === -1) {
      pieces.push({ prose: segment.slice(index) });
      break;
    }
    pieces.push({ prose: segment.slice(index, start) });
    const display = segment.startsWith("$$", start);
    const delimiter = display ? "$$" : "$";
    const end = segment.indexOf(delimiter, start + delimiter.length);
    if (end === -1) {
      pieces.push({ prose: segment.slice(start) });
      break;
    }
    const formula = segment.slice(start + delimiter.length, end);
    try {
      // KaTeX output must be left untouched: tall radicals and fractions are
      // drawn with inline <svg> paths that break if newlines are rewritten.
      pieces.push({
        html: katex.renderToString(formula, {
          displayMode: display,
          throwOnError: false,
          output: "html",
        }),
      });
    } catch {
      pieces.push({ prose: delimiter + formula + delimiter });
    }
    index = end + delimiter.length;
  }
  return pieces;
}

/**
 * Renders math, and Markdown `**bold**` in the prose around it. `**` pairs are
 * matched across the whole segment, so bold may wrap a formula
 * (`**Answer: $x$**`); an unpaired `**` stays literal. Asterisks inside
 * formulas are never touched.
 */
function renderMath(segment: string) {
  const pieces = splitMath(segment);
  const markers = pieces.reduce(
    (n, piece) => n + ("prose" in piece ? (piece.prose.match(/\*\*/g)?.length ?? 0) : 0),
    0,
  );
  const usable = markers - (markers % 2);
  let used = 0;
  return pieces
    .map((piece) => {
      if ("html" in piece) return piece.html;
      return escapeProse(piece.prose).replace(/\*\*/g, (marker) => {
        if (used >= usable) return marker;
        return used++ % 2 === 0 ? BOLD_OPEN : BOLD_CLOSE;
      });
    })
    .join("");
}

function renderSegment(segment: string) {
  return renderImages(segment, renderMath);
}

export function renderMathText(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => `<p>${renderSegment(paragraph)}</p>`)
    .join("");
}

/**
 * One line of text with inline `$…$` math (and `**bold**`), rendered in a
 * span: for titles in headings, pagers and choice rows. No paragraphs.
 */
export function MathInline({
  text,
  className = "",
  lang,
}: {
  text: string;
  className?: string;
  lang?: string;
}) {
  // Memoized as an object, as in MathText.
  const html = useMemo(() => ({ __html: renderMath(text.replace(/\s*\n\s*/g, " ")) }), [text]);
  return (
    <span
      lang={lang}
      className={`[font-variant-ligatures:no-common-ligatures] ${className}`}
      dangerouslySetInnerHTML={html}
    />
  );
}
