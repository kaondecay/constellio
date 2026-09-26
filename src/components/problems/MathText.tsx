import { useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

import { normaliseImageSrc } from "@/lib/problemParse";

/**
 * Renders text that mixes plain prose with LaTeX written between
 * `$...$` (inline) or `$$...$$` (display), plus Markdown images written as
 * `![alt](/problems/figure.png)`. Blank lines start a new paragraph.
 */
export function MathText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const html = useMemo(() => renderMathText(text), [text]);
  return (
    <div
      className={`space-y-3 leading-relaxed [&_.katex-display]:my-4 [&_.katex-display]:overflow-x-auto [&_img]:mt-3 [&_img]:max-w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-border/50 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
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

function renderMath(segment: string) {
  let out = "";
  let index = 0;
  while (index < segment.length) {
    const start = segment.indexOf("$", index);
    if (start === -1) {
      out += escapeProse(segment.slice(index));
      break;
    }
    out += escapeProse(segment.slice(index, start));
    const display = segment.startsWith("$$", start);
    const delimiter = display ? "$$" : "$";
    const end = segment.indexOf(delimiter, start + delimiter.length);
    if (end === -1) {
      out += escapeProse(segment.slice(start));
      break;
    }
    const formula = segment.slice(start + delimiter.length, end);
    try {
      // KaTeX output must be left untouched: tall radicals and fractions are
      // drawn with inline <svg> paths that break if newlines are rewritten.
      out += katex.renderToString(formula, {
        displayMode: display,
        throwOnError: false,
        output: "html",
      });
    } catch {
      out += escapeProse(delimiter + formula + delimiter);
    }
    index = end + delimiter.length;
  }
  return out;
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

