---
id: ojaa-16-s-p-02
title: Densitatea stelară și coliziunile
contest: OJAA
year: 2016
round: Seniori
topics: [Galaxies, Data analysis]
difficulty: 3
answer: Distanța medie 5,2 pc; Probabilitatea de ciocnire 10^{-11}
numericParts: [{"label": {"en": "Mean distance between two stars", "ro": "Distanța medie dintre două stele"}, "value": 5.21, "unit": "pc", "range": [5, 6.6]}]
---

## Problem

Calculați distanța medie dintre două stele dintr-o galaxie și justificați de ce probabilitatea de ciocnire a două stele într-un nor galactic este foarte mică. Se va presupune că galaxia are simetrie sferică, numărul de stele ce formează galaxia este de $N=10^{11}$, diametrul galaxiei este $D_G=30$ Kpc, diametrul mediu al unei stele din galaxie este de $D_s=1,4 \cdot 10^{11}$ cm.

## Solution

Se determină mai întâi volumul total al galaxiei, considerată o sferă de rază $R_G = 15$ Kpc:
$$ V_G = \frac{4 \cdot \pi \cdot R_G^3}{3} \approx 1,41 \cdot 10^{13} \text{ pc}^3 $$

Considerând stelele uniform distribuite, volumul mediu alocat fiecărei stele din galaxie este:
$$ V_s = \frac{V_G}{N} \approx \frac{1,41 \cdot 10^{13}}{10^{11}} = 141,37 \text{ pc}^3 $$

Dacă presupunem că fiecare stea se află în centrul unui cub de volum $V_s$, distanța medie între două stele adiacente este latura cubului:
$$ l = \sqrt[3]{V_s} \approx 5,209 \text{ pc} $$
Transformând în centimetri, $l \approx 3,07 \cdot 10^{18}$ cm, care este de aproximativ $1,14 \cdot 10^8$ ori mai mare decât diametrul mediu al unei stele $D_s$. Deoarece spațiul dintre stele este extrem de vast în comparație cu dimensiunea acestora, ciocnirile sunt rarisime.

Probabilitatea teoretică ca două stele să se ciocnească poate fi estimată ca raportul dintre volumul fizic al stelei și volumul mediu disponibil:
$$ p = \frac{V_{\text{stea}}}{V_s} \approx 10^{-11} $$
