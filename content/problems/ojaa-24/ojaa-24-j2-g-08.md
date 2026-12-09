---
id: ojaa-24-j2-g-08
title: Viteza maximă pentru a nu părăsi Pământul
contest: OJAA
year: 2024
round: Juniori 2
topics: [Celestial Mechanics, Escape Velocity]
difficulty: 3
answer: c
---

## Problem

O navă cosmică se află la înălțimea $h=30000 \text{ km}$ față de suprafața Pământului. Ce viteză maximă poate avea nava, pentru a nu părăsi Pământul? Se cunosc: $g_0=10\text{m/s}^2$; $R=6400\text{km}$.
a. 2,67 km/s
b. 3,24 km/s
c. 4,74 km/s
d. 5,32 km/s

## Solution

Pentru a nu părăsi atracția gravitațională, energia totală a sistemului trebuie să fie negativă sau nulă (orbită închisă sau limită parabolică):
$$ E_{tot} = \frac{mv^2}{2} - K\frac{mM}{R+h} \le 0 $$
La suprafața Pământului: $g_0 = \frac{KM}{R^2} \implies KM = g_0 R^2$.
Înlocuind, rezultă condiția pentru viteză:
$$ \frac{v^2}{2} \le \frac{g_0 R^2}{R+h} \implies v \le \sqrt{\frac{2g_0 R^2}{R+h}} $$
Aplicând datele numerice ($g_0 = 10 \text{ m/s}^2$, $R = 6400 \cdot 10^3 \text{ m}$, $h = 30000 \cdot 10^3 \text{ m}$):
$$ v \le \sqrt{\frac{2 \cdot 10 \cdot (6400 \cdot 10^3)^2}{(6400 + 30000) \cdot 10^3}} \approx 4743,9 \text{ m/s} = 4,74 \text{ km/s} $$
Răspuns corect: **c**.
