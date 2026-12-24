---
id: onaa-14-s-p-04
title: Stea vizibilă?
contest: ONAA
year: 2014
round: Seniori
topics: [Magnitudes, Distance Ladder]
difficulty: 3
answer: $m_{stea}\approx 8^m > 6^m$: steaua nu poate fi observată cu ochiul liber
numericParts: [{"label": {"en": "Apparent magnitude of the star", "ro": "Magnitudinea aparentă a stelei"}, "value": 8.07, "unit": "mag", "toleranceAbs": 0.2}]
---

## Problem

(2 puncte)

**Stea vizibilă?** Paralaxa Soarelui este $p_{Soare} = 8{,}8''$, iar paralaxa unei stele, $\sigma$, care are aceeași strălucire absolută (luminozitate) ca și Soarele, este $p_{stea} = 0{,}022''$.

Să se precizeze dacă steaua respectivă poate fi observată cu ochiul liber pe cerul nopții. Se cunosc: distanța dintre Pământ și Soare, $r_{PS} = 149000000$ km; raza Pământului, $R_P = 6380$ km.

## Solution

Paralaxa Soarelui (diurnă) se măsoară cu baza $R_P$, deci $d_{Soare} = r_{PS} = R_P/p_S$ (cu $p_S$ în radiani). Paralaxa stelei (anuală) se măsoară cu baza $r_{PS}$, deci $d_{stea} = r_{PS}/p_\sigma$. Cum luminozitățile sunt egale, formula lui Pogson dă

$$m_{stea} = m_S + 5\log\frac{d_{stea}}{d_{Soare}} = m_S + 5\log\left(\frac{r_{PS}}{R_P}\cdot\frac{p_S}{p_\sigma}\right) = -26{,}78^m + 5^m\log\left(\frac{149000000}{6380}\cdot\frac{8{,}8''}{0{,}022''}\right) \approx 8^m.$$

Ochiul liber vede stele până la magnitudinea limită $m_{lim} = 6^m$. Deoarece $m_{stea} \approx 8^m > 6^m$, steaua **nu** poate fi observată cu ochiul liber pe cerul senin al nopții.
