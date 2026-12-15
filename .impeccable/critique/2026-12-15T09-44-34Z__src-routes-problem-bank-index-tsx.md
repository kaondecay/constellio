---
target: src/routes/problem-bank.index.tsx
p3_count: 4
url: 
pr: 
title: "Problem bank · Constellio"
total_score: 23
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 4
p2_count: 9
heuristics: [{"n":1,"score":2},{"n":2,"score":3},{"n":3,"score":2},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":7,"score":2},{"n":8,"score":3},{"n":9,"score":2},{"n":10,"score":2}]
target_identity: "file:D:\\constellio-2\\src\\routes\\problem-bank.index.tsx"
target_fingerprint: "sha256:d3d813d113703a564f6071bcc991ae4da06146321270bb3087f7f0a5b56eb912"
target_path: "D:\\constellio-2\\src\\routes\\problem-bank.index.tsx"
timestamp: 2026-12-15T09-44-34Z
slug: src-routes-problem-bank-index-tsx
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

## All Findings (17)
| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F8 | P1 | 4 | problem-bank.index.tsx:141-387 | Toolbar, counts and pagination are hardcoded in English | pb.filter.* i18n keys |
| F9 | P1 | 3/1 | problem-bank.index.tsx:72-76,373-388 | Page lost on Back; no scroll on paginate | page in the URL plus scrollIntoView. APPLIED |
| F10 | P1 | a11y | problem-bank.index.tsx:54,139-151 | Toolbar focus is a faint gold border; no aria-expanded | Blue ring, aria-expanded/controls, TAP. APPLIED |
| F11 | P1 | 6/a11y | problem-bank.index.tsx:170-185 | Difficulty buttons about 18px, no aria-pressed, read as '1 black star' | aria-pressed, word labels, TAP, /75 contrast. APPLIED |
| F12 | P2 | a11y | problem-bank.index.tsx:190-195 | Search has no label; gold focus | type=search, aria-label, blue focus |
| F13 | P2 | a11y | problem-bank.index.tsx:282-295 | Topic chips about 26px, no aria-pressed | aria-pressed, TAP |
| F14 | P2 | 5 | problems.ts:9-16 | Zero-result filter options offered | Show counts; hide or disable empty options |
| F15 | P2 | 9 | problem-bank.index.tsx:325 | Empty state has no way out | Inline Clear filters |
| F16 | P3 | 1 | problem-bank.index.tsx:307 | Count not announced | aria-live polite |
| F17 | P2 | a11y | problem-bank.index.tsx:339; Stars.tsx:95 | Catalogue numbers and empty stars below 3:1 | /70 and /55 |
| F18 | P2 | 4/8 | problem-bank.index.tsx:217-295 | Three control styles in one panel | Pills with aria-pressed everywhere |
| F19 | P2 | 2/10 | problem-bank.index.tsx:110 | Topic filter misses about 70% of files | Note or retag |
| F20 | P3 | a11y | problem-bank.index.tsx:306 | Headings skip h1 to h3 | sr-only h2 |
| F21 | P3 | 2 | i18n.tsx:147 | Intro names IAO and USAAAO, which are not in the archive | IOAA, IOAA Jr., OJAA, ONAA |
| F22 | P2 | mobile | problem-bank.index.tsx:373-388 | Pagination has no tap height | TAP |
| F23 | P2 | mobile | CompletionToggle.tsx:47,62 | Completion circle about 34px | Larger pad below lg |
| F24 | P3 | 4 | CompletionToggle.tsx:57 | Hex greens off-palette | oklch token |
