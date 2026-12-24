import { describe, expect, it } from "vitest";

import fs from "node:fs";
import path from "node:path";

import {
  DUPLICATE_IDS,
  EXCLUDED_PROBLEMS,
  hasMissingImage,
  MISSING_IMAGE_IDS,
  DUPLICATE_PROBLEM_IDS,
  EXCLUDED_IDS,
  QUIZ_QUESTIONS,
  questionKey,
  SKIPPED_PROBLEM_IDS,
  splitSolutions,
  TRANSLATION_PROBLEMS,
} from "./quizContent.server";
import { TOPICS } from "./problems";
import {
  matchesFilters,
  practiceEligible,
  readableIn,
  shownVersion,
  type PoolEntry,
  type PracticeFilters,
} from "./quizPractice";
import { punctuationDashes } from "./quizTranslations";

const problemFiles = import.meta.glob(
  [
    "../../content/problems/{ojaa,onaa}-*/*.md",
    "../../content/problems/usaaao-*/*-r1-*.md",
  ],
  { query: "?raw", import: "default", eager: true },
) as Record<string, string>;

const grileIds = Object.keys(problemFiles)
  .map((path) => path.split("/").pop()?.replace(/\.md$/i, "") ?? "")
  .filter((id) => id.includes("-g-"))
  .sort();

const importedProblemIds = new Set(
  QUIZ_QUESTIONS.map((q) => q.problem?.id).filter((id): id is string => !!id),
);

describe("multiple-choice problem bank imports", () => {
  it("imports every grilă problem or lists it as skipped, never both", () => {
    expect(grileIds.length).toBeGreaterThan(0);
    for (const id of grileIds) {
      // A copy of a question already dealt (e.g. Seniori 2 = Seniori 1) counts as imported.
      const imported = importedProblemIds.has(id) || DUPLICATE_PROBLEM_IDS.has(id);
      const skipped =
        SKIPPED_PROBLEM_IDS.includes(id) ||
        MISSING_IMAGE_IDS.includes(`short-problems/${id}`) ||
        id in EXCLUDED_PROBLEMS ||
        // A copy of an excluded question (e.g. ojaa-18-s-g-10 = ojaa-18-j-g-06) goes with it.
        EXCLUDED_IDS.includes(`short-problems/${id}`);
      expect(imported !== skipped, id).toBe(true);
    }
  });

  it("imports complete grile and skips incomplete ones", () => {
    expect(importedProblemIds.has("ojaa-20-j-g-01")).toBe(true);
    // No answer field.
    expect(SKIPPED_PROBLEM_IDS).toContain("onaa-19-s1-g-07");
    // Spectra in a picture, labelled a–d like the choices.
    expect(importedProblemIds.has("onaa-16-s-g-10")).toBe(true);
    // Choice c is blank in the paper and labelled so; Seniori 2 repeats the question.
    expect(importedProblemIds.has("ojaa-20-s1-g-06")).toBe(true);
    expect(DUPLICATE_PROBLEM_IDS.has("ojaa-20-s2-g-06")).toBe(true);
  });

  it("keeps problems marked mcq: true out of the quiz", () => {
    const marked = fs
      .readdirSync("content/problems", { recursive: true, encoding: "utf8" })
      .filter((f) => f.endsWith(".md") && !/(README|TEMPLATE)\.md$/i.test(f))
      .filter((f) =>
        /^mcq:\s*true\s*$/m.test(fs.readFileSync(path.join("content/problems", f), "utf8")),
      )
      .map((f) => path.basename(f, ".md"));
    expect(marked).toContain("ioaajr-22-01-1");
    const leaked = QUIZ_QUESTIONS.filter((q) => marked.some((id) => q.id.endsWith(`/${id}`)));
    expect(leaked.map((q) => q.id)).toEqual([]);
  });

  it("gives every question usable choices and a valid answer", () => {
    for (const q of QUIZ_QUESTIONS) {
      expect(q.choices.length, q.id).toBeGreaterThanOrEqual(2);
      expect(q.answer, q.id).toBeGreaterThanOrEqual(0);
      expect(q.answer, q.id).toBeLessThan(q.choices.length);
      expect(q.text.trim(), q.id).not.toBe("");
      for (const c of q.choices) expect(c.trim(), q.id).not.toBe("");
    }
  });

  it("keeps question ids unique", () => {
    const ids = QUIZ_QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives imported problems exactly four choices and their metadata", () => {
    // Moved from short-problems to general-knowledge (a copy of the import);
    // the translation cleanup and the problem-bank metadata still apply.
    const q = QUIZ_QUESTIONS.find((x) => x.id === "general-knowledge/ojaa-20-j-g-01");
    expect(q?.choices).toEqual([
      // Cleaned up by translations/ro/ojaa-20.md ("1-Saturn" in the paper).
      "1: Saturn",
      "3: Saturn, Uranus, Neptun",
      "4: Jupiter, Saturn, Uranus, Neptun",
      "2: Jupiter, Saturn",
    ]);
    expect(q?.answer).toBe(2);
    expect(q?.problem?.contest).toBe("OJAA");
    expect(q?.problem?.difficulty).toBe(1);
    expect(q?.problem?.solution).toContain("Jupiter");
  });

  it("links hand-written OJAA quiz files to their problem-bank metadata", () => {
    const q = QUIZ_QUESTIONS.find((x) => x.id === "short-problems/ojaa-10-j-s-g-07");
    expect(q?.problem?.id).toBe("ojaa-10-j-s-g-07");
    expect(QUIZ_QUESTIONS.filter((x) => x.problem?.id === "ojaa-10-j-s-g-07")).toHaveLength(1);
  });

  it("does not re-import a grilă moved to general-knowledge", () => {
    const q = QUIZ_QUESTIONS.find((x) => x.id === "general-knowledge/ojaa-10-j-s-g-03");
    expect(q?.category).toBe("general-knowledge");
    expect(q?.problem?.id).toBe("ojaa-10-j-s-g-03");
    expect(QUIZ_QUESTIONS.filter((x) => x.problem?.id === "ojaa-10-j-s-g-03")).toHaveLength(1);
  });

  it("deals each question once, in one category only", () => {
    const keys = QUIZ_QUESTIONS.map(questionKey);
    expect(new Set(keys).size).toBe(keys.length);
    const byCat = (c: string) =>
      new Set(QUIZ_QUESTIONS.filter((q) => q.category === c).map(questionKey));
    const gk = byCat("general-knowledge");
    expect([...byCat("short-problems")].filter((k) => gk.has(k))).toEqual([]);
  });

  it("keeps the general-knowledge copy of a question also found in a contest import", () => {
    const ids = QUIZ_QUESTIONS.map((q) => q.id);
    expect(ids).toContain("general-knowledge/ojaa-14-j-s-g-08"); // Summer Triangle
    expect(ids).not.toContain("short-problems/ojaa-26-j-g-05");
    expect(ids).toContain("general-knowledge/ojaa-14-j-s-g-01"); // azimuth of South
    expect(ids).not.toContain("short-problems/onaa-23-j2-g-06");
    expect(DUPLICATE_IDS).toContain("short-problems/ojaa-26-j-g-05");
  });
});

describe("questions with missing images", () => {
  it("spots figure placeholders in the text or a choice", () => {
    expect(hasMissingImage({ text: "Care imagine?", choices: ["(imagine lipsă)", "B"] })).toBe(true);
    expect(hasMissingImage({ text: "Which one? (missing image)", choices: ["A", "B"] })).toBe(true);
    expect(hasMissingImage({ text: "Imaginea formată de lentilă este:", choices: ["reală", "virtuală"] })).toBe(false);
  });

  it("never deals a question with a placeholder", () => {
    expect(QUIZ_QUESTIONS.filter(hasMissingImage).map((q) => q.id)).toEqual([]);
    // The OJAA 2010 copy whose pictures were lost stays out. ojaa-10-j-s-g-02's
    // lost-picture copy was replaced by the problem-bank grilă, which carries
    // the recovered figure, moved to general-knowledge.
    expect(MISSING_IMAGE_IDS).toContain("general-knowledge/ojaa-10-j-s-g-01");
    expect(QUIZ_QUESTIONS.some((q) => q.id === "general-knowledge/ojaa-10-j-s-g-02")).toBe(true);
    expect(QUIZ_QUESTIONS.some((q) => q.id === "short-problems/ojaa-10-j-s-g-02")).toBe(false);
  });

  it("keeps ojaa-10-j-s-g-01 out: its official key contradicts the figure", () => {
    expect(EXCLUDED_PROBLEMS).toHaveProperty("ojaa-10-j-s-g-01");
    expect(QUIZ_QUESTIONS.filter((q) => q.id.endsWith("/ojaa-10-j-s-g-01"))).toEqual([]);
    expect(QUIZ_QUESTIONS.some((q) => q.problem?.id === "ojaa-10-j-s-g-01")).toBe(false);
  });

  it("links only images that exist in public/ (translations included)", () => {
    const missing: string[] = [];
    for (const q of QUIZ_QUESTIONS) {
      for (const s of [q.text, ...q.choices, ...(q.alt ? [q.alt.text, ...q.alt.choices] : [])]) {
        for (const m of s.matchAll(/!\[[^\]]*\]\(([^)\s]*)/g)) {
          const src = m[1];
          if (!src || (!/^https?:/.test(src) && !fs.existsSync(path.join("public", decodeURI(src)))))
            missing.push(`${q.id}: ${src || "(empty)"}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });
});

describe("questions with a wrong or indefensible key", () => {
  it("documents every exclusion with a reason", () => {
    for (const [id, why] of Object.entries(EXCLUDED_PROBLEMS)) {
      expect(id).toMatch(/^(ojaa|onaa|usaaao)-\d{2}-[a-z0-9-]+-g-\d{2}$/);
      expect(why.length).toBeGreaterThan(20);
    }
  });

  it("never deals an excluded problem, under any id or as a copy", () => {
    const excluded = new Set(Object.keys(EXCLUDED_PROBLEMS));
    const leaked = QUIZ_QUESTIONS.filter(
      (q) => excluded.has(q.id.slice(q.id.indexOf("/") + 1)) || (q.problem && excluded.has(q.problem.id)),
    ).map((q) => q.id);
    expect(leaked).toEqual([]);
    const pool = new Set(QUIZ_QUESTIONS.map((q) => q.id));
    expect(EXCLUDED_IDS.filter((id) => pool.has(id))).toEqual([]);
  });
});

describe("English and Romanian versions", () => {
  it("uses every translation entry", () => {
    expect(TRANSLATION_PROBLEMS).toEqual([]);
  });

  it("gives every active question both languages, with matching choices", () => {
    const missing = QUIZ_QUESTIONS.filter((q) => !q.alt).map((q) => q.id);
    expect(missing).toEqual([]);
    for (const q of QUIZ_QUESTIONS) {
      expect(q.alt!.choices.length, q.id).toBe(q.choices.length);
      expect(q.alt!.text.trim(), q.id).not.toBe("");
    }
  });

  it("translates the worked solution wherever the original has one", () => {
    const missing = QUIZ_QUESTIONS.filter((q) => q.problem?.solution && !q.alt?.solution).map((q) => q.id);
    expect(missing).toEqual([]);
  });

  it("leaves no punctuation dashes in question text or choices", () => {
    const bad: string[] = [];
    for (const q of QUIZ_QUESTIONS)
      for (const s of [q.text, ...q.choices, q.alt!.text, ...q.alt!.choices])
        if (punctuationDashes(s).length) bad.push(`${q.id}: ${s.slice(0, 80)}`);
    expect(bad).toEqual([]);
  });

  it("ends no choice with list punctuation", () => {
    const bad = QUIZ_QUESTIONS.flatMap((q) => [...q.choices, ...q.alt!.choices].filter((c) => /;\s*$/.test(c)).map((c) => `${q.id}: ${c}`));
    expect(bad).toEqual([]);
  });
});

describe("practice tests", () => {
  // Practice tests deal contest grile (any question with a source problem,
  // in either category) and offer EN or RO only, so each needs both versions.
  const eligible = QUIZ_QUESTIONS.filter(practiceEligible);
  const entry = (q: (typeof QUIZ_QUESTIONS)[number]): PoolEntry => ({
    contest: q.problem!.contest,
    topics: q.problem!.topics,
    difficulty: q.problem!.difficulty,
    langs: q.alt ? ["en", "ro"] : [q.lang],
  });
  const count = (qs: typeof QUIZ_QUESTIONS, f: PracticeFilters) =>
    qs.filter((q) => matchesFilters(entry(q), f)).length;

  it("has every practice-eligible question in English and Romanian", () => {
    expect(eligible.length).toBeGreaterThan(0);
    expect(eligible.filter((q) => !q.alt).map((q) => q.id)).toEqual([]);
    for (const q of eligible)
      for (const lang of ["en", "ro"] as const)
        expect(shownVersion(q, lang).lang, `${q.id} ${lang}`).toBe(lang);
  });

  it("draws from both General knowledge and Short problems", () => {
    const gk = eligible.filter((q) => q.category === "general-knowledge");
    const sp = eligible.filter((q) => q.category === "short-problems");
    expect(gk.length).toBeGreaterThan(0);
    expect(sp.length).toBeGreaterThan(0);
    expect(gk.length + sp.length).toBe(eligible.length);
    // Grile moved to General knowledge in d334595, one per contest.
    const ids = new Set(eligible.map((q) => q.id));
    for (const id of [
      "general-knowledge/ojaa-20-j-g-01",
      "general-knowledge/onaa-16-s-g-01",
      "general-knowledge/usaaao-15-r1-g-02",
    ])
      expect(ids.has(id), id).toBe(true);
  });

  it("leaves out only questions without problem-bank details", () => {
    const out = QUIZ_QUESTIONS.filter((q) => !practiceEligible(q));
    expect(out.every((q) => !q.problem)).toBe(true);
    expect(eligible.length + out.length).toBe(QUIZ_QUESTIONS.length);
  });

  it("counts each filter as the sum of both categories", () => {
    const gk = eligible.filter((q) => q.category === "general-knowledge");
    const sp = eligible.filter((q) => q.category === "short-problems");
    const all: PracticeFilters = { contests: [], topics: [], difficulties: [] };
    const filters: PracticeFilters[] = [
      all,
      ...(["en", "ro"] as const).map((lang) => ({ ...all, lang })),
      ...(["ONAA", "OJAA", "USAAAO"] as const).map((contest) => ({ ...all, contests: [contest] })),
      ...TOPICS.map((topic) => ({ ...all, topics: [topic] })),
      ...[1, 2, 3, 4, 5].map((difficulty) => ({ ...all, difficulties: [difficulty] })),
    ];
    for (const f of filters)
      expect(count(eligible, f), JSON.stringify(f)).toBe(count(gk, f) + count(sp, f));
    // Every question has both languages, so EN and RO each count the whole pool.
    expect(count(eligible, { ...all, lang: "en" })).toBe(eligible.length);
    expect(count(eligible, { ...all, lang: "ro" })).toBe(eligible.length);
    const byContest = (["ONAA", "OJAA", "USAAAO"] as const).map((contest) =>
      count(eligible, { ...all, contests: [contest] }),
    );
    expect(byContest.reduce((a, b) => a + b, 0)).toBe(eligible.length);
  });

  it("keeps missing-image and wrong-key questions out", () => {
    const ids = new Set(eligible.map((q) => q.id));
    for (const id of [...MISSING_IMAGE_IDS, ...EXCLUDED_IDS]) expect(ids.has(id), id).toBe(false);
    for (const q of eligible) {
      expect(hasMissingImage(q), q.id).toBe(false);
      expect(q.problem!.id in EXCLUDED_PROBLEMS, q.id).toBe(false);
    }
  });
});

describe("rated categories", () => {
  // The rated quiz offers exactly these two; every active question is in one.
  it("splits the whole pool into General knowledge and Short problems", () => {
    const gk = QUIZ_QUESTIONS.filter((q) => q.category === "general-knowledge").length;
    const sp = QUIZ_QUESTIONS.filter((q) => q.category === "short-problems").length;
    expect(gk).toBeGreaterThan(0);
    expect(sp).toBeGreaterThan(0);
    expect(gk + sp).toBe(QUIZ_QUESTIONS.length);
  });
});

describe("serving the chosen language", () => {
  it("can deal every active question in English and in Romanian", () => {
    for (const lang of ["en", "ro"] as const)
      expect(QUIZ_QUESTIONS.filter((q) => readableIn(q, lang)).length, lang).toBe(QUIZ_QUESTIONS.length);
  });

  it("shows each question in the language picked", () => {
    for (const q of QUIZ_QUESTIONS) {
      for (const lang of ["en", "ro"] as const) {
        const v = shownVersion(q, lang);
        expect(v.lang, q.id).toBe(lang);
        expect(v.choices.length, q.id).toBe(q.choices.length);
      }
    }
  });
});

describe("solutions apart from the questions", () => {
  const { questions, solutions } = splitSolutions(QUIZ_QUESTIONS);

  it("keeps every question and drops only the solutions", () => {
    expect(questions.map((q) => q.id)).toEqual(QUIZ_QUESTIONS.map((q) => q.id));
    for (const q of questions) {
      expect(q.problem?.solution ?? null).toBeNull();
      expect(q.alt && "solution" in q.alt).toBeFalsy();
    }
    expect(QUIZ_QUESTIONS.some((q) => q.problem?.solution)).toBe(true);
  });

  it("files both languages' solutions under the quiz id", () => {
    for (const q of QUIZ_QUESTIONS) {
      if (!q.problem?.solution && !q.alt?.solution) continue;
      expect(solutions[q.id]).toEqual({ solution: q.problem?.solution ?? null, solutionAlt: q.alt?.solution ?? null });
    }
  });
});
