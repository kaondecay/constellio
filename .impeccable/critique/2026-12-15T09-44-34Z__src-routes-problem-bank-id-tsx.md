---
target: src/routes/problem-bank.$id.tsx
p3_count: 6
url: 
pr: 
title: "Problem · Constellio problem bank"
total_score: 23
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 1
p2_count: 5
heuristics: [{"n":1,"score":2},{"n":2,"score":3},{"n":3,"score":2},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":7,"score":2},{"n":8,"score":3},{"n":9,"score":2},{"n":10,"score":2}]
target_identity: "file:D:\\constellio-2\\src\\routes\\problem-bank.$id.tsx"
target_fingerprint: "sha256:bdf183ef709640c2d55d0ac99ac717ac21b76061821caf00aa158c129ee3a6a6"
target_path: "D:\\constellio-2\\src\\routes\\problem-bank.$id.tsx"
timestamp: 2026-12-15T09-44-34Z
slug: src-routes-problem-bank-id-tsx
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
| F25 | P1 | mobile/8 | problem-bank.$id.tsx:43 | Core actions about 24px tall | TAP on textAction. APPLIED |
| F26 | P2 | 4 | problem-bank.$id.tsx:43 | Gold focus ring on actions | Blue ring. APPLIED |
| F27 | P2 | 1/6 | problem-bank.$id.tsx:19-34 | Same tab title on every problem | Title from loaderData. APPLIED |
| F28 | P2 | 3 | problem-bank.$id.tsx:270-312 | No next step after the solution | Repeat prev/next at the end. APPLIED |
| F29 | P3 | mobile | problem-bank.$id.tsx:96,106 | Prev/next 40px | 44px below lg. APPLIED |
| F30 | P3 | 4 | problem-bank.$id.tsx:378-416 | Correct/wrong colours differ from the quiz | Align |
| F31 | P2 | a11y | problem-bank.$id.tsx:449,470 | Placeholder about 2:1 | /60 placeholder, full hint |
| F32 | P3 | 9 | problem-bank.$id.tsx:405 | Invalid feedback grey | red-300/90 |
| F33 | P3 | a11y | problem-bank.$id.tsx:150-158 | Topic tags small, no focus ring | tag class plus TAP |
| F34 | P2 | 6/10 | Stars.tsx:99 | Difficulty word hover-only | Visible label |
| F35 | P3 | a11y | problem-bank.$id.tsx:89 | Nav labelled 'Problem bank' | pb.problemNav. APPLIED |
| F36 | P3 | 3 | problem-bank.$id.tsx:251,284 | Reveal is one-way | Toggle with aria-expanded |
