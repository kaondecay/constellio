---
id: ojaa-10-j-s-p-01
title: Magnitudinile a două stele identice termic
contest: OJAA
year: 2010
round: Juniori, Seniori
topics: [Photometry, Stellar physics]
difficulty: 2
answer: m_1 - m_2 = 3
numericAnswer: 3.01
numericUnit: magnitudini
numericToleranceAbs: 0.1
numericAcceptAbs: true
---

## Problem

Două stele au aceeași temperatură la suprafață. Steaua 1 are raza de 2,5 ori mai mare decât steaua 2. Steaua 1 este de 10 ori mai departe de Pământ decât steaua 2. Care este diferența între magnitudinile aparente ale celor două stele?

## Solution

Relația pentru magnitudinea aparentă $m$ depinde de fluxul luminos $F$ recepționat, care se exprimă prin formula Pogson extinsă, încorporând luminozitatea și distanța:
$$ m = -2,5 \log\left[ \frac{T^4 \cdot R^2}{d^2} \right] + \text{const} $$
Expresia magnitudinilor pentru cele două stele:
$$ m_1 = -2,5 \log\left[ \frac{T_1^4 \cdot R_1^2}{d_1^2} \right] + \text{const} $$
$$ m_2 = -2,5 \log\left[ \frac{T_2^4 \cdot R_2^2}{d_2^2} \right] + \text{const} $$
Diferența celor două magnitudini este:
$$ m_1 - m_2 = -2,5 \log\left[ \frac{T_1^4 \cdot R_1^2}{d_1^2} \right] + 2,5 \log\left[ \frac{T_2^4 \cdot R_2^2}{d_2^2} \right] $$
Deoarece $T_1 = T_2$, temperaturile se simplifică:
$$ m_1 - m_2 = -2,5 \log\left[ \frac{R_1^2}{R_2^2} \right] + 2,5 \log\left[ \frac{d_1^2}{d_2^2} \right] $$
Scoțând pătratele din logaritm:
$$ m_1 - m_2 = -5 \log\left[ \frac{R_1}{R_2} \right] + 5 \log\left[ \frac{d_1}{d_2} \right] $$
Se dau rapoartele: $\frac{R_1}{R_2} = 2,5$ și $\frac{d_1}{d_2} = 10$. Înlocuind:
$$ m_1 - m_2 = -5 \log(2,5) + 5 \log(10) \approx -5 \cdot 0,3979 + 5 \cdot 1 = -1,9895 + 5 \approx 3 $$
Răspuns final: $m_1 - m_2 \approx -2 + 5 = 3$.

