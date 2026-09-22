# Move the problem bank to GitHub-editable files

Problems stop living in the hosted database and become Markdown files inside the project. Adding a problem means adding one file on GitHub; the site rebuilds and shows it. No backend is involved, so the site can be hosted anywhere from the repository.

## How you will add a problem

Create a file in `content/problems/`, for example `content/problems/ioaa-2019-t05.md`:

```text
---
id: ioaa-2019-t05
title: Transit depth of a hot Jupiter
contest: IOAA
year: 2019
round: Theory
topics: [Exoplanets, Photometry]
difficulty: 3
answer: $R_p/R_\star \approx 0.10$
sourceUrl: https://example.org/ioaa-2019
---

## Problem

Statement text here, with math like $L = 4\pi R^2 \sigma T^4$ or display math:

$$ F = \frac{GMm}{r^2} $$

## Hint

First hint text.

## Hint

Second hint text.

## Solution

Full worked solution.
```

Rules that keep it simple:
- `id` is the file name and the page URL (`/problem-bank/ioaa-2019-t05`).
- `round`, `answer`, `sourceUrl`, hints and solution are optional.
- Images: put files in `public/problems/` and reference them as `![caption](/problems/name.jpg)`.

A `content/problems/TEMPLATE.md` file and a short `content/problems/README.md` explain all of this inside the repo.

## What changes on the site

- The list page loads a generated summary index (id, title, contest, year, topics, difficulty) and filters it in the browser — same filter bar, search and paging as today, and instant with a couple of thousand problems.
- The problem page loads only that one problem's content, so page weight stays small.
- Math, hints revealed one at a time, hidden answer and hidden solution all stay exactly as they work now.
- The 14 example problems are removed; the bank starts empty apart from the template, showing a friendly "no problems yet" message.

## Detaching from Lovable

After this change the problem bank has zero database dependency. The rest of the site (home, daily puzzle, other pages) already runs without one, so the GitHub repository becomes the complete source of truth and can be built and deployed independently.

## Technical notes

- Add `content/problems/*.md`, parsed at build time with a Vite plugin using `import.meta.glob` + gray-matter style front-matter parsing (no runtime backend call).
- Generate two artifacts from the glob: a lightweight `ProblemSummary[]` index for the list route, and lazily imported per-problem modules for the detail route.
- Replace Supabase queries in `src/routes/problem-bank.index.tsx` and `src/routes/problem-bank.$id.tsx` with these loaders; keep `MathText`, `Stars`, `PageShell` untouched.
- `src/lib/problems.ts`: keep `CONTESTS`, `TOPICS`, `YEARS`, `PAGE_SIZE`, `difficultyLabel`; change `Problem.id` to `string` and add the parse/index helpers.
- Detail route switches from `$id` numeric lookup to a slug param; 404 state when the slug has no file.
- Drop the `problems` table usage from the app. The table can be deleted separately once you confirm nothing else needs it.
