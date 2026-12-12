---
id: ojaa-24-s1-g-03
title: Magnitudinea aparentă a unui sistem ternar
contest: OJAA
year: 2024
round: Seniori 1
topics: [Photometry, Stellar physics]
difficulty: 3
answer: a
---

## Problem

Care este magnitudinea aparentă a unui sistem stelar ternar (cu 3 componente), aflat la distanța de 400 de ani-lumină de observator, pentru care luminozitățile stelelor sunt (exprimate în luminozități solare) $L_1=20 L_S$, $L_2=18 L_S$, $L_3=6 L_S$. Se dă magnitudinea absolută a Soarelui $M_S=4,83$.
a) 6,16
b) 8,73
c) 0,72
d) Altă valoare

## Solution

Luminozitatea totală a sistemului este suma componentelor:
$$ L = L_1 + L_2 + L_3 = 20 + 18 + 6 = 44 L_S $$
Distanța exprimată în parseci:
$$ d = \frac{400}{3,26} \approx 122,7 \text{ pc} $$
Utilizând formula pentru magnitudini absolute:
$$ \frac{L}{L_S} = 10^{0,4(M_S - M)} \implies M = M_S - 2,5 \log_{10}\left(\frac{L}{L_S}\right) $$
$$ M = 4,83 - 2,5 \log_{10}(44) \approx 4,83 - 2,5(1,643) = 0,72 $$
Cu formula modulului distanței (Pogson), aflăm magnitudinea aparentă:
$$ M = m + 5 - 5 \log_{10} d \implies m = M - 5 + 5 \log_{10} d $$
$$ m = 0,72 - 5 + 5 \log_{10}(122,7) \approx 0,72 - 5 + 10,44 = 6,16 $$
Răspuns corect: **a**.
