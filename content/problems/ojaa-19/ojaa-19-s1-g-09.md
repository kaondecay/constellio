---
id: ojaa-19-s1-g-09
title: Viteza de evadare de pe un asteroid
contest: OJAA
year: 2019
round: Seniori 1
topics: [Celestial mechanics]
difficulty: 2
answer: c
---

## Problem

Un asteroid sferic are diametrul 10 km și densitatea medie $2,5\text{ g/cm}^3$. La ce viteză un corp poate evada de pe suprafața asteroidului? Se cunoaște $K = 6,67 \cdot 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$.
a. $3,57\text{ m/s}$
b. $4,16\text{ m/s}$
c. $5,81\text{ m/s}$
d. $6,34\text{ m/s}$

## Solution

**Notă:** În baremul oficial, varianta **b** este marcată incorect drept corectă. Varianta corectă este **c**.

Calculăm masa asteroidului:
$$ M = \rho V = \rho \frac{4\pi R^3}{3} = 1,308 \cdot 10^{15}\text{ kg} $$
Viteza de evadare este:
$$ v = \sqrt{\frac{2 K M}{R}} $$
Numeric, $v = \sqrt{\frac{2 \cdot 6,67 \cdot 10^{-11} \cdot 1,308 \cdot 10^{15}}{5 \cdot 10^3}} \approx 5,9\text{ m/s}$, cea mai apropiată variantă fiind $5,81\text{ m/s}$.
Baremul omite factorul 2 și calculează $v = \sqrt{\frac{KM}{R}} = 4,16\text{ m/s}$, care este prima viteză cosmică (viteza pe o orbită circulară la suprafață), nu viteza de evadare.
Răspuns corect: **c**.
