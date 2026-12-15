---
target: src/routes/daily-puzzles.constellio.tsx
p3_count: 4
url: 
pr: 
title: "Constellio — a nightly star-hopping puzzle"
total_score: 23
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 4
p2_count: 6
heuristics: [{"n":1,"score":2},{"n":2,"score":3},{"n":3,"score":2},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":7,"score":2},{"n":8,"score":3},{"n":9,"score":2},{"n":10,"score":2}]
target_identity: "file:D:\\constellio-2\\src\\routes\\daily-puzzles.constellio.tsx"
target_fingerprint: "sha256:fe626614cd3005d29be008be3626f90ea17ffd6677aea03df2c9c6430891ce75"
target_path: "D:\\constellio-2\\src\\routes\\daily-puzzles.constellio.tsx"
timestamp: 2026-12-15T09-44-36Z
slug: src-routes-daily-puzzles-constellio-tsx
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

## All Findings (14)
| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F50 | P1 | 4/10 | daily-puzzles.constellio.tsx:494-539 | Help and loading hardcoded in English | Existing help.* and game.loading keys. APPLIED |
| F52 | P1 | 5/3 | daily-puzzles.constellio.tsx:376-386 | One-tap Forfeit, gold | Two-tap ForfeitButton, quiet pill. APPLIED |
| F53 | P1 | 3 | daily-puzzles.constellio.tsx:120-121 | Reload wipes today's game | localStorage per difficulty and day. APPLIED |
| F54 | P2 | 5 | daily-puzzles.constellio.tsx:130-135 | Difficulty switch wipes progress | Per-difficulty saves (covered by F53). APPLIED |
| F55 | P1 | a11y/7 | daily-puzzles.constellio.tsx:326-365 | Suggestions are not a combobox; unreachable by keyboard | ARIA combobox |
| F56 | P2 | 4/mobile | daily-puzzles.constellio.tsx:388-393 | Hop is a solid 32px button | Pill plus TAP (TAP applied) |
| F57 | P2 | 4/a11y | daily-puzzles.constellio.tsx:338 | Gold input focus | Blue focus |
| F58 | P2 | 1/9 | daily-puzzles.constellio.tsx:372 | Errors not announced | role=alert. APPLIED |
| F59 | P2 | mobile | daily-puzzles.constellio.tsx:232 | min-h-screen pushes Hop below the fold | calc(100dvh-4rem) |
| F60 | P2 | mobile | PuzzleControls.tsx:10,35 | Header pills 32px | h-11 lg:h-8 |
| F61 | P3 | a11y | PuzzleControls.tsx:95-101 | No focus trap or return | Trap and restore |
| F62 | P3 | a11y | Globe.tsx:647 | Canvas unlabeled | role=img plus label |
| F64 | P3 | a11y | ResultPlate.tsx:136-153 | Share and back links 11px | TAP plus ring |
| F65 | P3 | 2 | i18n.tsx:370 | 'as little constellations' | 'as few'. APPLIED |
