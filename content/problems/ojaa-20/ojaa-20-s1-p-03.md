---
id: ojaa-20-s1-p-03
title: Distanța dintre stele într-o galaxie
contest: OJAA
year: 2020
round: Seniori 1
topics: [Galactic Astronomy, Star Distribution]
difficulty: 2
answer: 15,625 \cdot 10^{16}\text{ m}
---

## Problem

O galaxie este formată din $N=10^{11}$ stele, are formă sferică cu diametrul de $30\text{ kpc}$. Diametrul unei stele tipice galaxiei este $D_S=1,5 \cdot 10^9\text{ m}$. Care va fi distanța medie dintre două stele? Explicați de ce într-o galaxie stelele nu se ciocnesc deși sunt atât de multe.

## Solution

Diametrul sferic al galaxiei este transformat în metri ($1\text{ pc} \approx 3 \cdot 10^{16}\text{ m}$):
$$ D_G = 30\text{ kpc} = 9 \cdot 10^{20}\text{ m} $$
Volumul ocupat de galaxie este:
$$ V_G = \frac{4\pi (D_G/2)^3}{3} = \frac{4\pi D_G^3}{24} \approx 381,51 \cdot 10^{60}\text{ m}^3 $$
Volumul teoretic aferent unei singure stele (într-o rețea cubică) este:
$$ V_{CS} = \frac{V_G}{N} = \frac{381,51 \cdot 10^{60}}{10^{11}} = 381,51 \cdot 10^{49}\text{ m}^3 $$
Distanța medie $\bar{d}$ se aproximează prin latura acestui cub ideal $l$:
$$ \bar{d} = l = \sqrt[3]{V_{CS}} = \sqrt[3]{381,51 \cdot 10^{49}} \approx 15,625 \cdot 10^{16}\text{ m} $$
Dacă raportăm această distanță medie la diametrul stelar fizic $D_S = 1,5 \cdot 10^9\text{ m}$, obținem:
$$ \frac{\bar{d}}{D_S} = \frac{15,625 \cdot 10^{16}\text{ m}}{1,5 \cdot 10^9\text{ m}} = 10,4 \cdot 10^7 \approx 10^8 $$
Concluzia este că distanța medie dintre stelele unei galaxii depășește cu circa opt ordine de mărime diametrul fizic al unei singure stele. Fiind extrem de disipate în vidul cosmic, probabilitatea coliziunilor între ele este redusă la nivel neglijabil.
