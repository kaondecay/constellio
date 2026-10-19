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

- Daily puzzle portal artwork is configured through each puzzle Markdown file's `background` field so editors can update screenshots on GitHub without changing UI code.
- Quiz questions live in `content/quiz/<category>/*.md` and are read only in `src/lib/quizContent.server.ts`; answers must never be imported by client code. Why: the correct choice must not reach the browser.
- Quiz rating maths lives in `src/lib/quizRating.ts` (tested); all rating writes go through server functions and the service-role-only `quiz_record` DB function. Why: players must not be able to set ratings themselves.
