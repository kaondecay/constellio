---
id: usaaao-25-r1-g-07
title: Great circle distance between Boston and Mumbai
contest: USAAAO
year: 2025
round: First Round
topics: [Spherical astronomy, Coordinates]
difficulty: 2
answer: d
---
## Problem
What is the geodesic distance between Boston $(42^\circ21'37''\,\mathrm{N}, 71^\circ3'28''\,\mathrm{W})$ and Mumbai $(19^\circ04'34''\,\mathrm{N}, 72^\circ52'39''\,\mathrm{E})$? Assume that the Earth is perfectly spherical.

a) 2250 km
b) 6250 km
c) 10250 km
d) 12250 km
e) 15250 km

## Solution
In the spherical triangle formed by the North Pole, Boston and Mumbai, the cosine rule gives the side $a$ between the two cities:

$$
\cos a = \sin\phi_B\sin\phi_M + \cos\phi_B\cos\phi_M\cos(\lambda_B-\lambda_M)
$$

so $a\approx 110^\circ 8' = 1.922$ rad. The distance is $a R_\oplus \approx 1.922\times 6371 \approx 12250$ km.
