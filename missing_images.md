# Missing images in OJAA problems

Generated on 2026-12-12 by scanning all 392 `content/problems/ojaa-*/*.md` files for text that refers to a figure, diagram, map, graph or photo that was not in the file.

**Resolved on 2026-12-13.** All 12 figures were recovered from the county-stage PDFs in `_raw_ojaa/` (rendered at 300 DPI with PyMuPDF and cropped by hand), saved in `public/problems/` and linked from the `## Problem` section. `ojaa-23-s1-g-02`, `-g-03` and `ojaa-23-s2-g-02`, `-g-03` use the same A–D pictures and were missed by the keyword scan; they now link the same image. Nothing is pending.

| # | Problem id | Figure | Image file | Source |
|---|---|---|---|---|
| 1 | `ojaa-10-j-s-g-01` | 4 Moon-phase images (A–D) | `ojaa-10-j-s-g-01-faze.png` | `2010/subiect.pdf` p. 1 (scan) |
| 2 | `ojaa-10-j-s-g-02` | 4 constellation drawings (A–D) | `ojaa-10-j-s-g-02-constelatii.png` | `2010/subiect.pdf` p. 1 (scan) |
| 3 | `ojaa-10-s-p-02` | Radial-velocity curve | `ojaa-10-s-p-02-viteza-radiala.png` | `2010/subiect.pdf` p. 2 (scan) |
| 4 | `ojaa-12-j-s-p-01` | Two sky maps, 24.03.2012 23:00 | `ojaa-12-j-s-p-01-harti.png` | `2012/subiect.pdf` p. 3 |
| 5 | `ojaa-13-j-s-p-01` | Sky maps 1 (00:00) and 2 (10:00) | `ojaa-13-j-s-p-01-harta1.png`, `-harta2.png` | `2013/subiect.pdf` pp. 3–4 (rotated upright) |
| 6 | `ojaa-15-s-p-02` | pp-chain reaction map | `ojaa-15-s-p-02-ciclul-pp.png` | `2015/subiect.pdf` p. 4 |
| 7 | `ojaa-20-s1-p-01` | Betelgeuse light curve | `ojaa-20-s1-p-01-betelgeuse.png` | `2020/S1/subiect.pdf` p. 3 |
| 8–11 | `ojaa-23-s1-g-01`…`-04`, `ojaa-23-s2-g-01`…`-04` | Spacecraft A–D | `ojaa-23-s1-g-01-obiecte.png` (shared) | `2023/S1/subiect.pdf` p. 1 (S2 is pixel-identical) |
| 12 | `ojaa-24-s1-g-10` | Aeroplane crossing the Moon | `ojaa-24-s1-g-10-avion.png` | `2024/S1/subiect.pdf` p. 2 |

Notes:

- `ojaa-10-j-s-g-01`: the barem key is **D**, but picture D shows a first-quarter Moon (~7 days); a 25-day Moon is a waning crescent, closest to A (last quarter). The file keeps the barem key so quiz scoring follows the barem; since 2026-12-13 its solution has a note explaining the mismatch.
- `ojaa-10-s-p-02`: the placeholder note with values read off the missing graph was removed now that the graph is shown.
- `ojaa-13-j-s-p-01`: the note «Imaginile nu sunt afișate, rezolvați teoretic» was removed.
- `ojaa-12-j-s-p-01`: part c) refers to a «model de mai jos» for circling planets; no such model is on the map sheet.

## Not figures, but missing data tables

All three tables are now in their files. MathText has no Markdown table support, so tables are written as KaTeX `array`s inside `$$…$$` (no blank lines inside the block).

| Problem id | Title | Missing table | Status |
|---|---|---|---|
| `ojaa-15-s-p-02` | Neutrinii din nucleul Soarelui | Neutrino fluxes per cycle | **Done 2026-12-13**: typed into the statement as one line per cycle (MathText has no table support), with the eV/MeV conversion box. The paper prints the flux unit as m² s⁻¹; the file uses m⁻² s⁻¹. |
| `ojaa-16-s-p-03` | Distribuția stelelor după magnitudine | Number of stars brighter than a given magnitude | **Done 2026-12-13** from `2016/subiect.pdf` p. 4: KaTeX `array` in the statement, with the full original wording restored. The paper prints 1312000 for m = 14 (a dropped zero); the file uses the barem's 13120000 and notes it. |
| `ojaa-19-s2-p-03` | Analiza mișcării unei stații orbitale în jurul lui Marte | Station longitude every half hour | **Done 2026-12-13** from `2019/S2/subiect.pdf` p. 4 (values taken from the PDF text layer): two 4-column KaTeX arrays (0–11,5 h and 12–23,5 h) that fit a phone screen. `-159.03` normalised to `-159,03`. |

## Checked and excluded

Keyword hits (`imagine`, `figură`, `hartă`, `desen`, `grafic`, `fotografie`, `schemă`, `diagramă`) that do **not** need a file: optical images (`imaginea formată de lentilă`, `scala imaginii`, `imaginea Lunii`), requests for the student to draw (`Desenați…`, `realizați un desen`, `Reprezentați grafic`), and stars seen in a photo or CCD frame as a concept (`ojaa-24-s2-g-09`, `ojaa-25-s-g-09`, `ojaa-26-j-p-03`).

Limits of the scan: it is keyword-based (Romanian), so a figure referred to with unusual wording and no keyword could be missed.

---

# Missing images in ONAA problems (2025–2026)

Added 2026-12-12 from `_raw_onaa/onaa23-26/2025` and `2026`. All figures have been cropped into `public/problems/` (2026-12-12); nothing is pending.


## Not figures, but exam handouts (not reproduced)

- `onaa-25-j-p-05` (Sondă spațială): the exam gave a blank polar chart (page 7 of `2025/J/T/subiect.pdf`). The task is to plot the data in the table, which is in the file; the answer chart is on page 13 of the barem.
- `onaa-26-j-p-03` (Cefeide), part c): the exam gave millimetre paper for plotting the Cepheid B table, which is in the file. The answer chart is on page 6 of the barem.

## Other notes

- `onaa-25-s-p-02`: the official barem gives `d = 4,62·10^8 km` because it uses `0,5 + 0,205` where `0,5 + 0,707` is correct. The file gives `7,9·10^8 km` and explains the difference.
- `onaa-25-j-p-04` part 3: the barem writes `M = 3,28·10^20 kg`; `1,64 M☉` is `3,28·10^30 kg`. The file says so.
- `onaa-25-j-p-04`, `onaa-25-s-p-07`, `onaa-25-s-p-10` and `onaa-26-s-p-05` are the longest files; their solutions follow the barem steps, not the full exam wording of every sub-step.

# Missing images in ONAA 2024 problems

Generated on 2026-12-12 from `_raw_onaa/onaa23-26/2024/{J1,J2,S1,S2}/T/subiect.pdf` and `barem.pdf`. All figures have been cropped into `public/problems/`; nothing is pending.


## Notes on the 2024 files

- **2023 was not done.** `_raw_onaa/onaa23-26/2023/{J1,J2,S1,S2}/T/` contains only `subiect.docx` and `barem.docx`, no PDFs. The task said to read only the PDFs, so `content/problems/onaa-23/` is empty.
- **Categories.** The 2024 papers are four separate categories (Juniori 1, Juniori 2, Seniori 1, Seniori 2), not two. Ids use `j1`, `j2`, `s1`, `s2` and `round` is `Juniori 1`, … `Seniori 2`, as OJAA does. The ONAA table in CLAUDE.md only lists `j`/`s`; this needs your decision (merging them would make ids collide).
- `onaa-24-s1-*` and `onaa-24-s2-*` share all 10 multiple-choice questions and problems II.1 and II.2 (identical text and barem); they are kept as separate files.
- Barem errors, corrected in the files and noted in their solutions:
  - `onaa-24-s1-p-04` part A b): energy is `-6,31·10^8 J`, the barem writes `10^11`.
  - `onaa-24-s1-p-04` part B: the barem omits the square in Kepler III (`a = 1,6·10^6 km`, not 193862 km), uses `b² = 0,8a²` (should be `0,4375a²`) and writes `0,2 km/s` for `0,02 km/s`.
  - `onaa-24-s2-p-03`: mass factor printed `0,688`, the 33,2 % loss gives `0,668`; the barem's `a₁`/`a₂` are attached to the wrong temperatures.
  - `onaa-24-s2-p-05` c), d): the barem uses `r = 1 UA` instead of `4 UA` (13,6 h, 7000 km, 0,4″). The file gives the 4 UA values and keeps the barem figures as a note.
  - `onaa-24-s1-p-03`: the barem's intermediate `12^h 5^m` should read `12^h 25^m` (final times are right).

# ONAA 2023 problems

Generated on 2026-12-12 from `_raw_onaa/onaa23-26/2023/{J1,J2,S1,S2}/T/{subiect,barem}.docx`, converted to PDF with MS Word and read as page images. The only embedded pictures in the .docx files are the ministry/ONAA logos (shared by all four papers), so there was nothing to extract; the exam diagrams are vector drawings.

- **Added:** `public/problems/onaa-23-j1-p-03-orbite.png` (orbit diagram of planets A, B, C), cropped from the rendered page and linked from `onaa-23-j1-p-03`.
- **No figure needed in the problem text.** The only other drawings are in the bareme (solution diagrams: `onaa-23-j2-p-02` spherical triangle, `onaa-23-j2-p-01` parallax geometry, `onaa-23-s1-p-03` horizon/ecliptic and selenelion sketches, `onaa-23-s2-p-05` Roche/Hill sketches). The solutions describe them in words.

## Barem errors found in 2023 (corrected in the files, with the barem value noted)

- `onaa-23-j2-p-03` f): `77,2 − 67,7 = 9,5 UA`, the barem writes `0,5 UA`.
- `onaa-23-s1-p-01` a): the barem uses `sin φ` where `cos φ` is needed (`cos A = −0,663`, `A = 228°28′36″`); correct value `cos A ≈ −0,696`, `A ≈ 225°52′` from South.
- `onaa-23-s1-p-02` b): `M = 4,83 − 2,5 lg 0,0153 ≈ 9,37`, the barem writes `21,91`.
- `onaa-23-s1-p-04` e): with `σ = π d²/4` and `m_p = ρ π d³/6`, `n ≈ 4,5·10⁻⁸ m⁻³`, `V ≈ 2·10⁵² m³ ≈ 7·10² pc³`; the barem gives `5,16·10⁴⁵ m³`.
- `onaa-23-s1-p-05`: the barem's field of view uses `0,598°` (should be `0,652°`), `Δt = 63,1 s` (should be about `631–650 s`), and `S/N = 6,4` (a four-pixel image gives `9,7`; the barem's value corresponds to about 10 pixels). The answer to e) changes accordingly (about 82 s instead of 36 s).
- `onaa-23-s1-g-08` (and `onaa-23-s2-g-08`): the barem key is **b** (`4,16 m/s`), which matches the first cosmic speed (`4,18 m/s`); the escape speed is `5,9 m/s`. The files keep the barem key and say so.
- `onaa-23-s2-p-05` b): `r_min = (1 − e) a ≈ 3·10⁷ m`, the barem writes `2·10⁷ m` (the conclusion `r_min < d_R` is unchanged).
- The S1 and S2 papers share all 10 multiple-choice questions, II.1 and II.2 (identical text and keys); they are kept as separate files.

## ONAA 2014–2016: figures missing from the source files

Checked on 2026-12-12 while importing `content/problems/onaa-14`, `onaa-15` and `onaa-16` from `_raw_onaa/`. Every other figure of those three papers was cropped into `public/problems/`.

| Problem id | Title | Missing figure | Evidence in text | Notes |
|---|---|---|---|---|
| `onaa-14-s-p-02` | Densitatea exoplanetei X | Graph of the recorded signal frequency versus time | «Utilizând un grafic care redă frecvența semnalului înregistrat în funcție de timp» | The subject paper (`2014/T/subiect.pdf`) contains no graph; the official solution only reads $\lambda_{max}$, $\lambda_{min}$ from it. The answer formula is symbolic, so the problem is still solvable. Rechecked 2026-12-13: the barem has no graph either, only the orbit sketch (positions 1–4), which is now cropped as `onaa-14-s-p-02-orbita.png` and shown in the solution. The graph is still missing. |

---

# USAAAO problems (2014–2026)

Added 2026-12-16. All other figures the statements need were cropped from the PDFs into `public/problems/usaaao-*`. These are the only ones not extracted.

| Problem id | Year | Round | No. | What the diagram depicts |
|---|---|---|---|---|
| usaaao-17-r1-g-12 | 2017 | First Round | 12 | Three photos of a vertical pole (about 1 ft) with a paper at its base showing a tiny, vanishing shadow. Not extracted: the paper marks it "Copyright Ana-Roxana Pop, ask for author's permission before using". Question remains answerable from the text. |
| usaaao-17-nao-p-09 | 2017 | NAO | 9 | Galaxy sketch of clouds A, B, C along a sight line, and 21 cm spectrum with peaks X, Y, Z (textbook figures from Goldsmith, The Evolving Universe), plus a near/far kinematic distance diagram (from Roman-Duval 2009). Not extracted (third-party figures); described in the statement. |
| usaaao-20-r1-g-16 | 2020 | First Round | 16 | Graph 1 (pulsar time delay tau vs time) and Graph 2 (Doppler velocity vs time) of a neutron star binary; not printed in the exam paper, question cancelled |
| usaaao-20-r1-g-17 | 2020 | First Round | 17 | Same two graphs as Q16; not printed in the exam paper, question cancelled |

- `usaaao-17-r1-g-12`, `usaaao-17-nao-p-09`: third-party or permission-restricted pictures, described in words in the statement; both are answerable as written.
- `usaaao-20-r1-g-16`, `-g-17`: the graphs were never printed in the source paper and the questions were cancelled, so they are not in the quiz.
