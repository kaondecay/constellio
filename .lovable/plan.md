# Split OJAA 2020–2026 combined files into one file per problem

## What I found
Six combined files, each named `makefiles.md`, one per year folder:

```text
ojaa-20  38 problems
ojaa-22  26 problems (junior has only problems p-01, p-02, no multiple-choice ones)
ojaa-23  48 problems
ojaa-24  48 problems
ojaa-25  26 problems
ojaa-26  26 problems (IDs are missing the year: "ojaa-j-g-01" instead of "ojaa-26-j-g-01")
ojaa-21  no file, folder is empty
```
212 problems in total. Every file has `[cite: …]` marks (between 117 and 440 each).

## Steps
1. Split each `makefiles.md` at the start of every problem's header (`---` followed by `id:`).
2. Save each problem as `<id>.md` in the same year folder, e.g. `content/problems/ojaa-23/ojaa-23-s1-g-04.md`.
3. Remove every `[cite: …]` mark, including any left-over empty lines or spaces.
4. OJAA 2026: fix the IDs to include the year (`ojaa-j-g-01` → `ojaa-26-j-g-01`) for both the file name and the `id:` field, so they match every other year and don't clash with future years.
5. Delete the six `makefiles.md` files so they don't show up as broken problems.
6. Check: number of new files equals 212, no duplicate IDs, no `[cite` left, every problem appears in the problem bank under OJAA and the right year, and a few problem pages open correctly.

## Not included
Adding the new multiple-choice (`g`) problems to the Quiz. I can do that in the same pass if you want.
