import { describe, expect, it } from "vitest";

import { parseAnswerLetter, splitChoices } from "./quizChoices";

describe("parseAnswerLetter", () => {
  it("accepts one letter a–d in either case", () => {
    expect(parseAnswerLetter("a")).toBe(0);
    expect(parseAnswerLetter(" D ")).toBe(3);
    expect(parseAnswerLetter("**c**")).toBe(2);
  });

  it("rejects anything else", () => {
    for (const v of [null, undefined, "", "e", "c/d", "A-c, B-a", "b (Conform baremului)", "ab"]) {
      expect(parseAnswerLetter(v), String(v)).toBeNull();
    }
  });
});

describe("splitChoices", () => {
  it("reads one choice per line", () => {
    expect(splitChoices("Câte planete au inele?\na) 1\nb) 3\nc) 4\nd) 2")).toEqual({
      text: "Câte planete au inele?",
      choices: ["1", "3", "4", "2"],
    });
  });

  it("reads inline choices separated by semicolons", () => {
    expect(
      splitChoices(
        "O zi pe Mercur durează:\n\na) 175 zile; b) 177 zile; c) 179 zile; d) 181 zile.",
      ),
    ).toEqual({
      text: "O zi pe Mercur durează:",
      choices: ["175 zile", "177 zile", "179 zile", "181 zile"],
    });
  });

  it("accepts a. and (a) markers", () => {
    expect(splitChoices("Q\na. $1$\nb. $2$\nc. $3$\nd. $4$")?.choices).toEqual([
      "$1$",
      "$2$",
      "$3$",
      "$4$",
    ]);
    expect(splitChoices("Q\n(a) x\n(b) y\n(c) z\n(d) w")?.choices).toEqual(["x", "y", "z", "w"]);
  });

  it("accepts uppercase markers, but not mixed with lowercase", () => {
    expect(splitChoices("Q\nA) La 0 grade;\nB) La 45;\nC) La pol;\nD) Nicăieri.")?.choices).toEqual(
      ["La 0 grade", "La 45", "La pol", "Nicăieri"],
    );
    expect(splitChoices("A. Sub-question?\na) 1\nb) 2\nc) 3\nd) 4")?.text).toBe("A. Sub-question?");
    expect(splitChoices("Q\na) 1\nB) 2\nc) 3\nD) 4")).toBeNull();
  });

  it("ignores letters inside math", () => {
    const r = splitChoices("Q\na) $f(a) b) c)$; b) $\\sqrt{1+e}$; c) 3; d) 4");
    expect(r?.choices).toEqual(["$f(a) b) c)$", "$\\sqrt{1+e}$", "3", "4"]);
  });

  it("uses the last a)–d) block when sub-questions come first", () => {
    const r = splitChoices("a) first part, b) second part. Which?\na) 1\nb) 2\nc) 3\nd) 4");
    expect(r?.text).toBe("a) first part, b) second part. Which?");
    expect(r?.choices).toEqual(["1", "2", "3", "4"]);
  });

  it("moves a paragraph after the choices back into the question", () => {
    expect(
      splitChoices("Viteza este:\n\na) $1$\nb) $2$\nc) $3$\nd) $4$\n\nSe cunosc: $R$."),
    ).toEqual({
      text: "Viteza este:\n\nSe cunosc: $R$.",
      choices: ["$1$", "$2$", "$3$", "$4$"],
    });
  });

  it("rejects missing, extra or out-of-order choices", () => {
    expect(splitChoices("Only a picture\n\n![Variantele a–d](/problems/x.png)")).toBeNull();
    expect(splitChoices("Q\na. 1\nb. 2\nc. 3\ne. 5")).toBeNull();
    expect(splitChoices("Q\na) 1\nb) 2\nc) 3\nd) 4\ne) 5")).toBeNull();
    expect(splitChoices("Q\na) 1\nb) 2\nc) 3")).toBeNull();
    expect(splitChoices("a) 1\nb) 2\nc) 3\nd) 4")).toBeNull(); // no question text
  });
});
