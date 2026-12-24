---
id: ojaa-24-j2-p-02
title: Vizualizarea stelei Barnard cu ochiul liber
contest: OJAA
year: 2024
round: Juniori 2
topics: [Photometry, Celestial mechanics, Distance Ladder]
difficulty: 4
answer: $\approx 1{,}25 \cdot 10^4$ ani (baremul scrie $\ge 125$ ani, cu o eroare de calcul)
numericAnswer: 12490
numericUnit: ani
---

## Problem

Distanța dintre steaua Barnard și Soare descrește cu $v=117 \text{ km/s}$. Magnitudinea vizuală aparentă a stelei la acest moment este $m=9,64$, iar paralaxa este $\pi=0'',545$. Se consideră magnitudinea aparentă limită pentru ochiul liber de $6^m,0$. După câți ani steaua va fi vizibilă cu ochiul liber?

## Solution

Magnitudinea absolută $M$ este invariantă și se exprimă prin formula modulului distanței (cu paralaxa $\pi$ în secunde de arc):
$$ M = m + 5 + 5 \lg \pi $$
Pentru momentul viitor când steaua atinge magnitudinea aparentă $m' = 6,0$, avem:
$$ M' = m' + 5 + 5 \lg \pi' $$
Deoarece magnitudinea absolută a stelei rămâne constantă ($M = M'$), putem egala cele două expresii:
$$ m - m' = 5 \lg\left(\frac{\pi'}{\pi}\right) $$
Paralaxa este legată de distanța $D$ și de raza medie a orbitei terestre $a_{med} = 15 \cdot 10^7 \text{ km}$:
$$ \sin \pi = \frac{a_{med}}{D} $$
În aproximația unghiurilor mici, $\sin \pi \approx \pi$. Rezultă că distanța curentă și distanța viitoare sunt:
$$ D = \frac{a_{med}}{\pi} \quad \text{și} \quad D' = \frac{a_{med}}{\pi'} $$
Timpul necesar $\Delta t$ pentru ca steaua să parcurgă diferența de distanță cu viteza $v$ este:
$$ \Delta t = \frac{D - D'}{v} = \frac{D}{v}\left(1 - 10^{-(m - m')/5}\right) $$
Numeric, $D = \frac{15 \cdot 10^7 \cdot 206265}{0,545} \approx 5,68 \cdot 10^{13} \text{ km}$ și $10^{-3,64/5} \approx 0,187$, deci:
$$ \Delta t \approx \frac{5,68 \cdot 10^{13} \cdot 0,813}{117} \approx 3,94 \cdot 10^{11} \text{ s} \approx 12\,500 \text{ ani} $$

**Notă:** baremul oficial scrie $\Delta t \ge 125$ ani, o valoare de 100 de ori mai mică decât cea dată de formulele lui. Caseta de răspuns verifică valoarea recalculată.
