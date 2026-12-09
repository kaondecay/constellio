---
id: ojaa-24-s2-g-05
title: Corecția bolometrică
contest: OJAA
year: 2024
round: Seniori 2
topics: [Photometry]
difficulty: 3
answer: a
---

## Problem

O stea cu temperatura efectivă de 4000 K și raza egală cu 9 raze solare, are magnitudinea vizuală aparentă 12,2, paralaxa 0,001 arcsec. Corecția bolometrică a stelei este de:
a. -0,55
b. -0,28
c. 0,28
d. 0,55

## Solution

Distanța astrului în parseci este inversul paralaxei: $d = \frac{1}{0,001} = 1000\text{ pc}$.
Magnitudinea absolută vizuală ($M$) rezultă din formula lui Pogson:
$$ M = m + 5 - 5\log_{10}d = 12,2 + 5 - 15 = 2,2 $$
Luminozitatea totală a stelei față de cea solară este:
$$ \frac{L}{L_S} = \left(\frac{R}{R_S}\right)^2 \left(\frac{T}{T_S}\right)^4 = 9^2 \cdot \left(\frac{4000}{5775}\right)^4 \approx 81 \cdot 0,23 \approx 18,61 $$
Magnitudinea absolută bolometrică:
$$ M_{bol} = M_{bol,S} - 2,5 \log_{10}\left(\frac{L}{L_S}\right) = 4,83 - 2,5 \log_{10}(18,61) \approx 4,83 - 3,18 = 1,65 $$
Corecția bolometrică se definește ca diferența:
$$ BC = M_{bol} - M = 1,65 - 2,2 = -0,55 $$
Răspuns corect: **a**.
