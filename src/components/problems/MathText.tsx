import { useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

/**
 * Renders text that mixes plain prose with LaTeX written between
 * `$...$` (inline) or `$$...$$` (display). Blank lines start a new paragraph.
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
      className={`space-y-3 leading-relaxed [&_.katex-display]:my-4 [&_.katex-display]:overflow-x-auto ${className}`}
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

function renderSegment(segment: string) {
  let out = "";
  let index = 0;
  while (index < segment.length) {
    const start = segment.indexOf("$", index);
    if (start === -1) {
      out += escapeHtml(segment.slice(index));
      break;
    }
    out += escapeHtml(segment.slice(index, start));
    const display = segment.startsWith("$$", start);
    const delimiter = display ? "$$" : "$";
    const end = segment.indexOf(delimiter, start + delimiter.length);
    if (end === -1) {
      out += escapeHtml(segment.slice(start));
      break;
    }
    const formula = segment.slice(start + delimiter.length, end);
    try {
      out += katex.renderToString(formula, {
        displayMode: display,
        throwOnError: false,
        output: "html",
      });
    } catch {
      out += escapeHtml(delimiter + formula + delimiter);
    }
    index = end + delimiter.length;
  }
  return out;
}

export function renderMathText(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => `<p>${renderSegment(paragraph).replace(/\n/g, "<br/>")}</p>`)
    .join("");
}
