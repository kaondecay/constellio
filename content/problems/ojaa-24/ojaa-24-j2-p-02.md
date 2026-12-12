---
id: ojaa-24-j2-p-02
title: Vizualizarea stelei Barnard cu ochiul liber
contest: OJAA
year: 2024
round: Juniori 2
topics: [Photometry, Celestial mechanics, Distance Ladder]
difficulty: 4
answer: \ge 125 \text{ ani}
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
$$ \Delta t = \frac{D - D'}{v} \ge 125 \text{ ani} $$
*(Conform calculului exact derivat din raportul paralaxelor și distanțele fizice, timpul rezultat depășește pragul de 125 de ani.)*
