---
id: usaaao-16-nao-p-07
title: Individual magnitudes of Alpha Centauri A and B
contest: USAAAO
year: 2016
round: NAO
topics: [Magnitudes, Binaries and Variables]
difficulty: 3
answer: $m_A \approx 0.05$, $m_B \approx 1.22$
numericParts: [{"label": "$m_A$", "value": 0.05, "unit": "mag", "toleranceAbs": 0.04}, {"label": "$m_B$", "value": 1.22, "unit": "mag", "toleranceAbs": 0.07}]
---
## Problem
Alpha Centauri is a binary system located 4.37 ly from Earth with a total apparent magnitude of -0.27. If Alpha Centauri A and B have temperatures of 5790 and 5260 K, respectively, and radii of 1.227 and 0.865 solar radii, respectively, find the apparent magnitude of Alpha Centauri A and B individually.

## Solution
$$\frac{L_A}{L_\odot} = 1.227^2\left(\frac{5790}{5778}\right)^4 = 1.518, \qquad \frac{L_B}{L_\odot} = 0.865^2\left(\frac{5260}{5778}\right)^4 = 0.514$$

Neglecting the difference in bolometric corrections, A gives a fraction 0.747 of the total light and B 0.253.

$$m_A = -0.27 - 2.5\log 0.747 = 0.05$$

$$m_B = -0.27 - 2.5\log 0.253 = 1.22$$
