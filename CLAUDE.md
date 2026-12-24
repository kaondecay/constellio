@AGENTS.md

# Content rulebook

Rules for every Markdown file under `content/`. They come from the parsers in
`src/lib/` (cited below); when a README and the code disagree, the code wins.

Shared rules for all content files:

- Frontmatter goes between two `---` lines at the very top. It is parsed
  line by line as `key: value`, **not** by a YAML library: no multi-line values,
  no nested keys, no block lists (`- item`). Lists are written inline: `[A, B]`.
- A value wrapped in matching `"…"` or `'…'` has the quotes removed. Lines
  starting with `#` inside the frontmatter are ignored.
- Math: `$…$` inline, `$$…$$` on its own lines for display.
- Images: files go in `public/<area>/`, referenced as `/<area>/file.png`
  (leading slash, no `public/`).
- File names: lowercase, digits and dashes only, `.md` extension.

---

## 1. Problem bank: `content/problems/<contest>-<yy>/<id>.md`

Parser: `src/lib/problemParse.ts`. Lists and filters: `src/lib/problems.ts`.
`README.md` and `TEMPLATE.md` are skipped.

### Folder decides contest and year

The folder `<prefix>-<yy>` (or `<prefix>-<yyyy>`) **overrides** the `contest`
and `year` fields. Two-digit years below 70 mean 20xx.

| Folder prefix | Contest shown | Example folder |
| ------------- | ------------- | -------------- |
| `ioaa-`       | IOAA          | `ioaa-19`      |
| `ioaajr-`     | IOAA Jr.      | `ioaajr-25`    |
| `ojaa-`       | OJAA          | `ojaa-15`      |
| `onaa-`       | ONAA          | `onaa-24`      |
| `usaaao-`     | USAAAO        | `usaaao-23`    |

Keep `contest`/`year` in the file correct anyway; they are the fallback when
a file sits outside a contest-year folder. In new files, write the contest
exactly as in the table (`IOAA Jr.`, not `IOAA-jr`).

### Filename = id = URL

The file name without `.md` is the problem id and its URL:
`/problem-bank/<id>`. Ids must be unique across **all** folders. The `id`
field must equal the file name. Never rename a published file: that breaks
its links.

**IOAA / IOAA Jr.:** `<prefix>-<yy>-<nn>.md`, two-digit problem number.

```
ioaa-19/ioaa-19-05.md
ioaajr-25/ioaajr-25-03.md
ioaajr-22/ioaajr-22-01-4.md   # sub-part 4 of problem 01 (used in ioaajr-22 only)
```

**OJAA:** `ojaa-<yy>-<division>-<type>-<nn>.md`

| Division | `round` field must be |
| -------- | --------------------- |
| `j`      | `Juniori`             |
| `s`      | `Seniori`             |
| `j-s`    | `Juniori, Seniori`    |
| `j1`     | `Juniori 1`           |
| `j2`     | `Juniori 2`           |
| `s1`     | `Seniori 1`           |
| `s2`     | `Seniori 2`           |

| Type | Meaning                     | `answer` field                 |
| ---- | --------------------------- | ------------------------------ |
| `g`  | grilă (multiple choice)     | one lowercase letter `a`–`d`   |
| `p`  | problemă (written problem)  | short final result(s)          |

Example: `ojaa-22/ojaa-22-s1-g-07.md` is Seniori 1, multiple choice, question 7.
Every existing OJAA file follows this mapping; keep it that way.

**ONAA:** folder `onaa-<yy>/`; the prefix sets contest `ONAA`, `<yy>` the year.
Never use `t` or `Teorie` in an id, `round` or title.

| Paper | File name | `round` field |
| ----- | --------- | ------------- |
| Juniori | `onaa-<yy>-j-<g\|p>-<nn>.md` | `Juniori` |
| Seniori | `onaa-<yy>-s-<g\|p>-<nn>.md` | `Seniori` |
| Juniori 1 / Juniori 2 (separate papers) | `onaa-<yy>-j1-<g\|p>-<nn>.md`, `onaa-<yy>-j2-<g\|p>-<nn>.md` | `Juniori 1`, `Juniori 2` |
| Seniori 1 / Seniori 2 (separate papers) | `onaa-<yy>-s1-<g\|p>-<nn>.md`, `onaa-<yy>-s2-<g\|p>-<nn>.md` | `Seniori 1`, `Seniori 2` |
| Combined (one paper for all) | `onaa-<yy>-<g\|p>-<nn>.md` | **omit the field** |

`g` = grilă (multiple choice, `answer` is one letter `a`–`d`), `p` = problemă
(written; `answer` is the short final result). `<nn>` is two digits, counted
separately for `g` and `p` within a paper. Examples: `onaa-25/onaa-25-j-g-03.md`,
`onaa-25/onaa-25-s-p-01.md`, `onaa-18/onaa-18-g-05.md`. Titles are in Romanian.

> The parser never reads division or type from the id. Only the folder
> (contest, year) is derived; `round` comes from the frontmatter alone, so it
> must be written by hand and match the id. Combined papers have no `round`.

**USAAAO:** folder `usaaao-<yy>/`, `<yy>` = exam year. Titles and text in English.

| Paper | File name | `round` field |
| ----- | --------- | ------------- |
| First Round (multiple choice) | `usaaao-<yy>-r1-g-<nn>.md` | `First Round` |
| NAO multiple choice (early papers) | `usaaao-<yy>-nao-g-<nn>.md` | `NAO` |
| NAO written problem | `usaaao-<yy>-nao-p-<nn>.md` | `NAO` |

`<nn>` is the paper's question number (one running count per NAO paper).
Choices are `a)`–`d)` or `a)`–`e)`, one per line, at the end of the statement.
`r1-g` files are imported into the quiz automatically; `nao-g` files are not.

### Frontmatter

```yaml
---
id: ioaa-19-05
title: Transit depth of a hot Jupiter
contest: IOAA
year: 2019
round: Theory
topics: [Exoplanets, Photometry]
difficulty: 3
answer: $R_p / R_\star \approx 0.10$
sourceUrl: https://example.org/paper.pdf
---
```

| Field       | Required | Format |
| ----------- | -------- | ------ |
| `id`        | yes      | Same as the file name without `.md` |
| `title`     | yes      | Plain text. OJAA titles are in Romanian; IOAA titles in English |
| `contest`   | yes      | See the folder table above |
| `year`      | yes      | Four digits, e.g. `2019` |
| `round`     | yes      | IOAA / IOAA Jr.: `Theory`, `Data analysis` or `Observation`. OJAA: from the division table |
| `topics`    | yes      | Inline list of 1–3 names from the **allowed topics** below |
| `difficulty`| yes      | Integer `1`–`5` (scale below) |
| `answer`    | no       | One line. Raw LaTeX without `$` is auto-wrapped in math; multiple parts as `a) …, b) …` |
| `sourceUrl` | no       | Link to the original paper |
| `numericAnswer` | no   | Target for the "Check your answer" box (±10% unless a field below says otherwise), e.g. `1.234e9`. Without it, a single number in `answer` (`$750 \text{ Mpc}$`) is used; `none` turns the box off |
| `numericUnit` | no     | Unit shown beside that box, raw LaTeX allowed (`M_\odot`). Defaults to the unit found in `answer` |
| `numericTolerance` | no | Relative tolerance, `0.02` for ±2%. Default `0.1` |
| `numericToleranceAbs` | no | Absolute tolerance in the target's unit, e.g. `0.1` for ±0.1 mag |
| `numericRange` | no    | Accepted interval, `[1e14, 5e14]` or `1e14..5e14`; must contain the target. Set at most one of this and the two tolerances |
| `numericAcceptAbs` | no | `true` ignores the sign (amplitudes). Default `false` |
| `numericParts` | no    | Several labelled boxes, replacing all the other `numeric…` fields: a JSON array on one line, `[{"label": "$R_\\star$", "value": 5, "unit": "km"}]`. Optional per part: `unit`, `tolerance`, `toleranceAbs`, `range` (`[min, max]`), `acceptAbs`. `label` is text or `{"en": …, "ro": …}`. Double the backslashes of LaTeX |
| `mcq` | no             | `true` grades the a)–d) options of a file without `-g-` in its id, with a one-letter `answer`; the number box is off and the file stays out of the quiz. Default `false` |

Leave out optional fields rather than writing them empty.

An invalid `numeric…` value hides the box, and a misspelt field name is
ignored; both warn in dev. A typed unit of the same kind is converted to the
box's unit (`src/lib/numericUnits.ts`): SI prefixes are case-sensitive
(`mm` ≠ `Mm`), and sidereal days never convert to solar days.

### Allowed topics (chapter names)

The topic filter on `/problem-bank` uses an **exact, case-sensitive** match
against `TOPICS` in `src/lib/problems.ts`. A topic not on this list is still
shown on the problem page, but the filter cannot find it. Use only these
names, spelled exactly like this:

```
Spherical astronomy      Celestial mechanics      Time
Coordinates              Distance Ladder          Magnitudes
Radiation                Stellar physics          Binaries and Variables
Black Holes              Exoplanets               Planetary science
Photometry               Spectroscopy             Instruments
Optics and Detectors     Galaxies                 Cosmology
Data analysis
```

Watch the capitals: `Celestial mechanics` (not `Celestial Mechanics`),
`Spherical astronomy`, `Stellar physics`, `Planetary science`, but
`Distance Ladder`, `Black Holes`, `Binaries and Variables`.

To add a new chapter, add it to `TOPICS` in `src/lib/problems.ts` in the same
commit; never invent one in a file alone.

> Legacy note (Dec 2026): most existing files use free-form topics
> (`Celestial Mechanics`, `Orbital Mechanics`, `Stellar Astrophysics`, …).
> Only 217 of 726 problem files have at least one topic the filter
> recognises. Don't copy topics from old files; take them from the list above.

### Difficulty scale

From `difficultyLabel` in `src/lib/problems.ts`. A missing, non-numeric or
out-of-range value is silently shown as 3.

| Value | Label     |
| ----- | --------- |
| 1     | Very easy |
| 2     | Easy      |
| 3     | Medium    |
| 4     | Hard      |
| 5     | Very hard |

### Body sections

Headings are `##` and case-insensitive. Text before the first heading counts
as the statement.

- `## Problem` (or `## Statement`): required.
- `## Hint`: repeatable, one block per hint. Empty hint blocks are dropped.
- `## Answer` (or `## Final answer`): used only when the `answer` field is absent.
- `## Solution`: the full worked solution.

Images: `public/problems/`, named after the problem id, e.g.
`![Sky sphere](/problems/ioaa-07-01-sphere.png)`.

---

## 2. Quiz: `content/quiz/<category>/<name>.md`

Parser: `src/lib/quizContent.server.ts` (server-only; see AGENTS.md).

- `<category>` is exactly `general-knowledge` or `short-problems`. Any other
  folder is ignored.
- Id = `<category>/<file name without .md>`. **Never rename a played file**:
  the id carries its live rating.
- Short-problem questions taken from a contest reuse the problem-bank id
  (`ojaa-10-j-s-g-01.md`). General-knowledge files use a descriptive slug
  (`brightest-star.md`).

```yaml
---
rating: 1800
choices: [Sirius, Canopus, Arcturus, Vega]
answer: 1
---
Which is the brightest star in the night sky after the Sun?
```

| Field     | Required | Format |
| --------- | -------- | ------ |
| `rating`  | no       | Integer 0–5000, clamped; default `1000`. Starting value only; editing it later does not reset the live rating |
| `choices` | yes*     | Inline list, at least 2 |
| `answer`  | yes      | **1-based** number of the correct choice (1 = first) |

\* If any choice contains a comma, omit `choices:` and add a `## Choices`
section with one `- item` per line instead.

A file with fewer than 2 choices or an invalid `answer` is **skipped with a
console warning**, not an error. Check the dev-server log after adding questions.

### Translations: `content/quiz/translations/<en|ro>/<group>.md`

Parser: `src/lib/quizTranslations.ts`, merged in `quizContent.server.ts`. Every
quiz question has an English and a Romanian version (a test enforces it).
One file holds many entries; each starts with `=== <name>` (the quiz id
without its category, e.g. `=== ojaa-16-j-g-02`), then the text, a
`## Choices` list in the **original order** (the answer index carries over),
and an optional `## Solution`.

- An entry in the other language than the paper's (OJAA/ONAA are Romanian,
  the rest English) is its translation.
- An entry in the paper's own language replaces its wording (typo or
  punctuation fixes) without touching the problem-bank file.
- Same number of choices and same image paths as the original, or the
  entry is rejected and logged. Keep numbers, units and LaTeX; Romanian uses
  a decimal comma (`{,}` inside math).
- Planet names stay invariable in Romanian: `Venus`, never `Venerei` or
  `Venera`. For the genitive/dative write `lui <Planetă>`: `orbita lui Venus`,
  `masa lui Jupiter`, `lui Marte`, `lui Ceres`, `lui Pluto` (not `Pluton`).
  Established Romanian forms (`Pământului`, `Soarelui`, `Lunii`, `Terrei`) are
  fine.

Wrong or indefensible keys are listed, with the reason, in
`EXCLUDED_PROBLEMS` in `quizContent.server.ts`; the problem-bank file keeps
the official key.

Exception: when an official key is verified physically wrong and a single choice is correct, the bank grades the correct choice and says at the top of `## Solution` that the official key incorrectly marks the original letter.

### Grile imported from the problem bank

Every OJAA/ONAA `-g-` problem and every USAAAO `-r1-g-` problem becomes the quiz question
`short-problems/<problem id>` automatically (`src/lib/quizChoices.ts`), unless
a hand-written file in `content/quiz/short-problems/` already covers it
(`<id>.md`, `<id>-a.md`, `<id>-b.md`). Don't copy grile into `content/quiz/`.
It is imported only when the statement ends with exactly four choices
`a)`–`d)` (also `a.`, `(a)`, or all uppercase; one per line or inline, separated by `;`)
and `answer` is a single letter `a`–`d`. Anything else (notes in `answer`,
`c/d`, five options outside USAAAO, choices only in a picture) is left out and listed in one
`[quiz] … grilă problems left out` log line. Topics, difficulty and
`## Solution` feed the practice-test filters and the results page; difficulty
1–5 sets the starting rating 600–1400.

---

## 3. Contests: `content/contests/<slug>.md`

One file = one section on the "Our contests" page.

| Field        | Format |
| ------------ | ------ |
| `name`       | Display name |
| `logo`       | `/contests/<file>.png`, wide banner (~16:5), stored in `public/contests/` |
| `short`      | One line |
| `dates`      | Separated by `;`, one line each |
| `categories` | Separated by `,`, one tag each |

The body is the long description.

Romanian (shown when the en / ro toggle is on ro): `name_ro`, `short_ro`,
`dates_ro`, `categories_ro`, same format as the English field; a missing one
falls back to English. In the body, a line with only `<!-- ro -->` starts the
Romanian description. Parser: `src/lib/contests.ts` via
`src/lib/localizedMarkdown.ts`.

## 4. Daily puzzles: `content/daily-puzzles/`

Fixed files: `constellio.md` (left half), `messier-of-the-day.md` (right half).
Fields: `title`, `short`, `background` (`/daily-puzzles/<file>` or another
`public/` path). The selection page shows `title`, and `short` in English
(Romanian text comes from `daily.*` keys in `src/lib/i18n.tsx`). `background`
is still parsed but no longer drawn: the plates are SVG line-art.

## 5. Team: `content/team/member_<n>.md`

Fields: `name` (required), `role`, `role_ro` (Romanian role; falls back to
`role`), `photo` (`/team/<file>.jpg` in `public/team/`), optional `photo_position` (CSS `object-position` for the 4:5 crop, e.g. `50% 4%`). The body is the bio;
a line with only `<!-- ro -->` starts its Romanian version. Cards are ordered
by file name. Existing files use an underscore (`member_1.md`) even though
`team/README.md` shows a dash; follow the existing files.

---

## Before committing content

- Run `bun run dev` and open the new page; for quiz files, watch the log
  for `[quiz] Skipping …`.
- `bunx vitest run` covers the parsers (`problemParse.test.ts`,
  `quizContent.test.ts`).
- The branch syncs to Lovable: commit working content only and never rewrite
  pushed history (see AGENTS.md).
