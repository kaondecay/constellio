---
target: src/routes/quiz.tsx
p3_count: 3
url: 
pr: 
title: "Quiz · Constellio"
total_score: 23
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 1
p2_count: 6
heuristics: [{"n":1,"score":2},{"n":2,"score":3},{"n":3,"score":2},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":7,"score":2},{"n":8,"score":3},{"n":9,"score":2},{"n":10,"score":2}]
target_identity: "file:D:\\constellio-2\\src\\routes\\quiz.tsx"
target_fingerprint: "sha256:26eedcd1e7005511f908c20d088e96ab7f08619db5b9fb93e54312282de19d39"
target_path: "D:\\constellio-2\\src\\routes\\quiz.tsx"
timestamp: 2026-12-15T09-44-35Z
slug: src-routes-quiz-tsx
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

## All Findings (10)
| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F37 | P1 | 2/3 | quiz.tsx:128,268 | Quiz behind sign-in, first visit sees 'Welcome back' | mode=up from the home CTA (partial). APPLIED |
| F38 | P2 | 10 | quiz.tsx:194 | Quiz explainer hidden on phones | Aside body under the lead below lg. APPLIED |
| F39 | P2 | 1 | quiz.tsx:125 | Blank main while auth resolves | Loading shell |
| F40 | P2 | 4 | quiz.tsx:141 | Solid gold auth button | Pill of light |
| F41 | P2 | a11y | quiz.tsx:438-473 | Tabs lack tabpanel, aria-controls and arrow keys | WAI-ARIA tabs. APPLIED |
| F42 | P2 | mobile | quiz.tsx:622-633 | Rated category buttons about 20px | chip() |
| F43 | P2 | a11y | quiz.tsx:676-715 | Correct answer conveyed visually only | sr-only cues plus role=status. APPLIED |
| F44 | P3 | 7 | quiz.tsx:676 | No A–D keys | keydown handler |
| F45 | P3 | 9 | quiz.tsx:649 | Raw server errors | Generic message plus retry |
| F46 | P3 | 2 | i18n.tsx:251 | Cryptic rating delta | Spell it out |
