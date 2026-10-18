# Fix IOAA 2025 navigation

## The problem
The file `content/problems/ioaajr-25/ioaajr-25-01.md` (Binary System, an IOAA Junior problem) has the wrong header: it says `id: ioaa-25-01` and `contest: IOAA`. So the site sees two problems called "ioaa-25-01" in IOAA 2025. The "Next" button from problem 1 points to that duplicate (labelled Binary System), which just reopens problem 1 — so you never reach Makar-Sankranti.

## The fix
1. In `ioaajr-25-01.md`, change the header to `id: ioaajr-25-01` and `contest: IOAA Jr` (so it gets its own page and its own contest group).
2. Add a safety check in the problem list builder: if two files share the same id, the build prints a clear warning naming both files, so this is easy to spot next time.

After this, IOAA 2025 goes 01 → 02 (Makar-Sankranti) → … → 12, and Binary System lives at `/problem-bank/ioaajr-25-01`.

## Technical notes
- Also add "IOAA Jr" to `CONTESTS` in `src/lib/problems.ts` if not present, so it appears in the contest filter.
- Duplicate check goes in `vite-plugins/problem-index.ts` (`console.warn`).
