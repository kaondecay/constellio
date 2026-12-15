---
target: src/routes/daily-puzzles.messier-of-the-day.tsx
p3_count: 3
url: 
pr: 
title: "Messier of the Day · Constellio"
total_score: 23
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 3
p2_count: 6
heuristics: [{"n":1,"score":2},{"n":2,"score":3},{"n":3,"score":2},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":7,"score":2},{"n":8,"score":3},{"n":9,"score":2},{"n":10,"score":2}]
target_identity: "file:D:\\constellio-2\\src\\routes\\daily-puzzles.messier-of-the-day.tsx"
target_fingerprint: "sha256:6ecacfb173790a42765b0ec23ed02bc365defaf48f11092d68b0d96b24316f52"
target_path: "D:\\constellio-2\\src\\routes\\daily-puzzles.messier-of-the-day.tsx"
timestamp: 2026-12-15T09-44-36Z
slug: src-routes-daily-puzzles-messier-of-the-day-tsx
---
Method: dual-agent (A: design review · B: detector CLI scan). No browser or overlay, by user instruction.

## Design Health Score (site-wide): 23/40, Acceptable
| # | Heuristic | Score |
|---|---|---|
| 1 | Visibility of System Status | 2 |
| 2 | Match System / Real World | 3 |
| 3 | User Control and Freedom | 2 |
| 4 | Consistency and Standards | 2 |
| 5 | Error Prevention | 2 |
| 6 | Recognition Rather Than Recall | 3 |
| 7 | Flexibility and Efficiency | 2 |
| 8 | Aesthetic and Minimalist Design | 3 |
| 9 | Error Recovery | 2 |
| 10 | Help and Documentation | 2 |

Design specificity: authored (The Night Observatory). The play panels of the two games and the quiz sign-in screen still use stock shadcn styling.

## All Findings (12)
| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F51 | P1 | 4 | daily-puzzles.messier-of-the-day.tsx:154-290 | Title, labels, errors and buttons hardcoded in English | messier.* keys; Romanian help fixed. APPLIED |
| F52 | P1 | 5/3 | daily-puzzles.messier-of-the-day.tsx:280-286 | One-tap Forfeit | Two-tap ForfeitButton. APPLIED |
| F53 | P1 | 3 | daily-puzzles.messier-of-the-day.tsx:135-138 | Reload wipes today's guesses | localStorage per difficulty and day. APPLIED |
| F54 | P2 | 5 | daily-puzzles.messier-of-the-day.tsx:142-149 | Difficulty switch wipes progress | Per-difficulty saves. APPLIED |
| F56 | P2 | 4/mobile | daily-puzzles.messier-of-the-day.tsx:287-292 | Guess is a solid 32px button | Pill plus TAP (TAP applied) |
| F57 | P2 | 4/a11y | daily-puzzles.messier-of-the-day.tsx:262-272 | Gold focus; no label | Blue focus; aria-label (label applied) |
| F58 | P2 | 1/9 | daily-puzzles.messier-of-the-day.tsx:275 | Errors not announced | role=alert. APPLIED |
| F59 | P2 | mobile | daily-puzzles.messier-of-the-day.tsx:188 | min-h-screen under the nav | calc(100dvh-4rem) |
| F60 | P2 | mobile | PuzzleControls.tsx:10,35 | Header pills 32px | h-11 lg:h-8 |
| F61 | P3 | a11y | PuzzleControls.tsx:95-101 | No focus trap | Trap and restore |
| F63 | P3 | 4 | daily-puzzles.messier-of-the-day.tsx:52-58 | Hex distance bands, three copies | oklch tokens, one source |
| F64 | P3 | a11y | ResultPlate.tsx:136-153 | Share and back links 11px | TAP plus ring |
