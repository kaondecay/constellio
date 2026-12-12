# Our contests

Each contest on the **Our contests** page is one Markdown file in this folder.
Adding a file adds a new contest section to the page.

## File format

```md
---
name: OJAA-Sim.
logo: /contests/ojaa-sim.png
short: One short line shown under the name.
dates: 17 October 2026 — registration opens; 24 October 2026 — Round 1
categories: Data analysis, Observation, Astrometry
---

Longer description goes here. Blank lines start new paragraphs.
```

- `logo` — put the image file in `public/contests/` and write its path as
  `/contests/your-logo.png`. The image is shown as a wide banner across the
  top of the contest half (about 16:5), so a horizontal picture works best.
  While the file does not exist, a placeholder box is shown instead.
- `dates` — separate several dates with semicolons (`;`); each one gets its
  own line on the page.
- `categories` — separate with commas (`,`); each one becomes a small tag.
- Romanian: add `name_ro`, `short_ro`, `dates_ro` or `categories_ro` (same
  format as the English field). A missing one falls back to English.
- The text below the second `---` is the longer description. A line with only
  `<!-- ro -->` starts its Romanian version. You can use
  `$math$` and `![caption](/contests/your-image.png)` just like in the
  problem bank.
