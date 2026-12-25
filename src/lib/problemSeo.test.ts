import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { isProblemFile, parseProblem } from "./problemParse";
import { plainText, problemDescription } from "./problemSeo";

const base = {
  id: "onaa-14-s-p-07",
  title: "Răsăritul Soarelui",
  contest: "ONAA",
  year: 2014,
  round: "Seniori",
  topics: ["Spherical astronomy"],
  statement: "(10 puncte) Subiectul II\n\nLatitudinea $\\varphi$, **durata** apusului.",
};

describe("plainText", () => {
  it("strips Markdown and LaTeX without leaving $ or commands", () => {
    expect(plainText("![x](/a.png) Flux $\\frac{L}{4\\pi d^{2}}$ of $1{,}5\\,\\text{m}$.")).toBe(
      "Flux L/4π d^2 of 1,5 m.",
    );
  });
});

describe("problemDescription", () => {
  it("is Romanian for ONAA, with chapters when the statement is short", () => {
    expect(problemDescription(base)).toBe(
      "ONAA 2014, Seniori, problema 7: Răsăritul Soarelui. Latitudinea φ, durata apusului. Capitole: Astronomie sferică.",
    );
  });

  it("is English otherwise and cut to 160 characters", () => {
    const text = problemDescription({
      ...base,
      id: "usaaao-26-r1-g-20",
      contest: "USAAAO",
      round: "First Round",
      statement: "word ".repeat(100),
    });
    expect(text.startsWith("USAAAO 2014, First Round, question 20: ")).toBe(true);
    expect(text.length).toBeLessThanOrEqual(160);
    expect(text.endsWith("word…")).toBe(true);
  });

  it("gives every problem in the bank its own clean description", () => {
    const dir = path.resolve(process.cwd(), "content/problems");
    const all = fs
      .readdirSync(dir, { recursive: true, encoding: "utf8" })
      .filter(isProblemFile)
      .map((file) => {
        const raw = fs.readFileSync(path.join(dir, file), "utf8");
        return problemDescription(parseProblem(raw, path.basename(file, ".md"), file));
      });
    expect(all.filter((d) => /[$\\{}]/.test(d) || d.length > 160)).toEqual([]);
    expect(new Set(all).size).toBe(all.length);
  });
});
