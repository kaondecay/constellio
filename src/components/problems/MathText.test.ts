import { describe, expect, it } from "vitest";
import { renderMathText } from "./MathText";

const OPEN = '<strong class="font-semibold text-white">';

describe("Markdown bold in MathText", () => {
  it("renders **…** in prose as <strong>", () => {
    expect(renderMathText("**a)** Find the radius.")).toBe(
      `<p>${OPEN}a)</strong> Find the radius.</p>`,
    );
  });

  it("keeps formulas next to bold text intact", () => {
    const html = renderMathText("**b)** $R = 3$, deci");
    expect(html.startsWith(`<p>${OPEN}b)</strong> `)).toBe(true);
    expect(html).toContain("katex");
    expect(html).not.toContain("**");
  });

  it("lets bold wrap a formula", () => {
    const html = renderMathText("**Answer: $x$**");
    expect(html.startsWith(`<p>${OPEN}Answer: `)).toBe(true);
    expect(html.endsWith("</strong></p>")).toBe(true);
  });

  it("never touches asterisks inside math", () => {
    const html = renderMathText("$a^{**}$ and **b**");
    expect(html).toContain(`${OPEN}b</strong>`);
    expect(html.match(/<strong/g)).toHaveLength(1);
  });

  it("leaves an unpaired ** literal", () => {
    expect(renderMathText("**a** and **b")).toBe(`<p>${OPEN}a</strong> and **b</p>`);
  });

  it("still escapes HTML inside bold", () => {
    expect(renderMathText("**<b>**")).toBe(`<p>${OPEN}&lt;b&gt;</strong></p>`);
  });
});
