---
id: ojaa-20-s1-g-07
title: Variația temperaturii la o stea pulsantă
contest: OJAA
year: 2020
round: Seniori 1
topics: [Stellar Astrophysics, Photometry, Blackbody Radiation]
difficulty: 3
answer: c
---

## Problem

Magnitudinea unei stele pulsante variază între $M_1=3.0$ și $M_2=2.0$, interval în care raza acesteia se dublează. Cu cât scade temperatura?
a. 3%
b. 6%
c. 11%
d. 13%

## Solution

Scriem raportul luminozităților din formula lui Pogson:
$$ \frac{L_1}{L_2} = 10^{-0,4(M_1 - M_2)} $$
Folosind legea Stefan-Boltzmann ($L \propto R^2 T^4$):
$$ \frac{R_1^2}{R_2^2} \frac{T_1^4}{T_2^4} = 10^{-0,4(M_1 - M_2)} $$
Înlocuind valorile cunoscute ($M_1=3$, $M_2=2$ și $R_2 = 2R_1 \implies \frac{R_1}{R_2} = 0,5$):
$$ (0,5)^2 \cdot \left(\frac{T_1}{T_2}\right)^4 = 10^{-0,4(1)} = 10^{-0,4} $$
Extrăgând raportul temperaturilor obținem $\frac{T_2}{T_1} = 0,89$.
Scăderea procentuală a temperaturii este:
$$ \frac{\Delta T}{T_1} = 1 - 0,89 = 0,11 = 11\% $$
Răspuns corect: **c**.
