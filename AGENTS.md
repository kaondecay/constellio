<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Daily puzzle Markdown files keep a `background` field (still parsed), but the /daily-puzzles plates are SVG line-art and no longer draw it. Why: screenshots under the line-art clashed with it.
- Quiz questions live in `content/quiz/<category>/*.md` and are read only in `src/lib/quizContent.server.ts`; answers must never be imported by client code. Why: the correct choice must not reach the browser.
- Quiz rating maths lives in `src/lib/quizRating.ts` (tested); all rating writes go through server functions and the service-role-only `quiz_record` DB function. Why: players must not be able to set ratings themselves.
- Problem bank data (`virtual:problem-index` and Markdown files) is loaded server-side via `src/lib/problemContent.server.ts` and `src/lib/problems.functions.ts`, and `<contest>-<year>` folders under `content/problems/` (e.g. `ojaa-15`, `ioaajr-25`) decide contest and year for all files inside them. Why: keeps the client bundle small, avoids client-side virtual-module cache drift on live edits, and lets editors drop files into a contest-year folder without mistyping frontmatter.
