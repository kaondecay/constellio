---
id: ojaa-24-s1-g-05
title: Viteza maximă pe orbita terestră
contest: OJAA
year: 2024
round: Seniori 1
topics: [Celestial mechanics]
difficulty: 2
answer: c
---

## Problem

O navă cosmică se află la înălțimea $h=30\ 000\text{km}$ față de suprafața Pământului. Ce viteză maximă poate avea nava, pentru a nu părăsi Pământul? Se cunosc: $g_0=10\text{m/s}^2$; $R=6400\text{km}$.
a) 2,67 km/s
b) 3,24 km/s
c) 4,74 km/s
d) 5,32 km/s

## Solution

Pentru ca nava să nu părăsească câmpul gravitațional terestru, energia sa totală trebuie să fie cel mult zero:
$$ E_{tot} = \frac{mv^2}{2} - K\frac{mM}{R+h} \le 0 $$
Având relația de la suprafața Pământului $F = K\frac{mM}{R^2} = mg_0 \implies KM = g_0 R^2$, înlocuim în expresie:
$$ v \le \sqrt{\frac{2 g_0 R^2}{R+h}} $$
Numeric:
$$ v \le \sqrt{\frac{2 \times 10 \times 6400^2 \times 10^6}{(6400 + 30000) \times 10^3}} \approx 4743,9 \text{ m/s} = 4,74 \text{ km/s} $$
Răspuns corect: **c**.
