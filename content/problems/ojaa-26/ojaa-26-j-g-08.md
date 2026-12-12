---
id: ojaa-26-j-g-08
title: Densitatea unei planete
contest: OJAA
year: 2026
round: Juniori
topics: [Stellar physics, Celestial mechanics]
difficulty: 3
answer: a
---

## Problem

La ecuatorul unei planete corpurile cântăresc de 3 ori mai puțin decât la poli. Perioada rotației proprii a planetei este T = 2h17min (K= $6,7\cdot 10^{-11}$ N m²/kg²). Densitatea planetei este:
a) $3137 \text{ kg/m}^3$
b) $313,7 \text{ kg/m}^3$
c) $627,4 \text{ kg/m}^3$
d) $5500 \text{ kg/m}^3$

## Solution

La poli, greutatea este determinată strict de accelerația gravitațională: $G_p = mg_0$.
La ecuator, accelerația centrifugă scade greutatea aparentă: $G_e = m(g_0 - \omega^2 R)$.
Din enunț, $G_e = \frac{1}{3} G_p$, deci:
$$ g_0 - \omega^2 R = \frac{1}{3} g_0 \implies \omega^2 R = \frac{2}{3} g_0 $$
Cum $g_0 = \frac{KM}{R^2}$, obținem:
$$ \omega^2 R = \frac{2KM}{3R^2} \implies M = \frac{3\omega^2 R^3}{2K} $$
Densitatea planetei ($\rho = \frac{M}{\frac{4}{3}\pi R^3}$) este:
$$ \rho = \frac{9\omega^2}{8\pi K} $$
Înlocuim perioada $T = 2\text{h} 17\text{min} = 8220 \text{ s}$ și $\omega = \frac{2\pi}{T}$:
$$ \rho = \frac{9 \cdot 4\pi^2}{8\pi K T^2} = \frac{9\pi}{2 K T^2} $$
(Notă: Calculul direct cu constanta gravitațională mai precisă $6,67 \cdot 10^{-11} \text{ N m}^2/\text{kg}^2$ duce la exact valoarea din opțiuni):
$$ \rho = \frac{9 \times 3,14159}{2 \times 6,67 \cdot 10^{-11} \times 8220^2} \approx 3137 \text{ kg/m}^3 $$
Răspuns corect: **a**.
