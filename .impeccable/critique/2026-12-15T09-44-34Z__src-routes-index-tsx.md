---
target: src/routes/index.tsx
p3_count: 4
url: 
pr: 
title: "Constellio — astronomy olympiad archive, quizzes & daily puzzles"
total_score: 23
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 2
p2_count: 3
heuristics: [{"n":1,"score":2},{"n":2,"score":3},{"n":3,"score":2},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":7,"score":2},{"n":8,"score":3},{"n":9,"score":2},{"n":10,"score":2}]
target_identity: "file:D:\\constellio-2\\src\\routes\\index.tsx"
target_fingerprint: "sha256:41c59c2e51f7239c3b3024f585a97d44c115dde8a3057d301a3e2796066e49c0"
target_path: "D:\\constellio-2\\src\\routes\\index.tsx"
timestamp: 2026-12-15T09-44-34Z
slug: src-routes-index-tsx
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

## All Findings (8)
| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 2 | index.tsx:58-75 | Hero never says astronomy or olympiad | Add a lede (home.hero.lede). APPLIED |
| F2 | P1 | 4 | index.tsx:171; quiz.tsx:268 | Create account CTA opens 'Welcome back' | /quiz?mode=up opens sign-up. APPLIED |
| F3 | P2 | 8 | index.tsx:63,94 | Five or more glows in one viewport | Drop the headline text-shadow and the sticker glow |
| F4 | P3 | 6 | PlanetarySystem.tsx:626 | Planet descriptions only on hover | Tap-to-reveal below lg |
| F5 | P2 | a11y | PlanetarySystem.tsx:571-592 | Planets as small as about 17px on phones | 44px invisible hit pad. APPLIED |
| F6 | P3 | 4 | PlanetarySystem.tsx:592 | Gold focus ring | ring-baby-blue. APPLIED |
| F7 | P3 | mobile | IdeaWeb.tsx:196 | Node links about 20px tall | min-h-11 lg:min-h-0 |
| F66 | P2 | a11y | __root.tsx:118 | html lang never updates for Romanian | Set documentElement.lang in the setter |
