---
target: src/routes/daily-puzzles.index.tsx
p3_count: 2
url: 
pr: 
title: "Daily Puzzles · Constellio"
total_score: 23
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 0
p2_count: 1
heuristics: [{"n":1,"score":2},{"n":2,"score":3},{"n":3,"score":2},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":7,"score":2},{"n":8,"score":3},{"n":9,"score":2},{"n":10,"score":2}]
target_identity: "file:D:\\constellio-2\\src\\routes\\daily-puzzles.index.tsx"
target_fingerprint: "sha256:1038c82cdadb3dd6d2302fa22a86d5cdabb34cfac38193541480838a2f0e6e29"
target_path: "D:\\constellio-2\\src\\routes\\daily-puzzles.index.tsx"
timestamp: 2026-12-15T09-44-35Z
slug: src-routes-daily-puzzles-index-tsx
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

## All Findings (3)
| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F47 | P2 | 1 | daily-puzzles.index.tsx:61-84 | Plates don't show today's progress | Read saved state |
| F48 | P3 | a11y | daily-puzzles.index.tsx:127,219 | Meta and ruler labels low contrast | Full muted-foreground. APPLIED |
| F49 | P3 | a11y | daily-puzzles.index.tsx:194-234 | Plate link name is a run-on | aria-labelledby title + CTA, describedby blurb. APPLIED |
