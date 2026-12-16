---
id: usaaao-25-r1-g-29
title: Planet radius from the depth of a transit
contest: USAAAO
year: 2025
round: First Round
topics: [Exoplanets, Photometry]
difficulty: 2
answer: b
---
## Problem
It is observed that a planet orbiting a star increases the observed magnitude of the system by 0.005 when it transits across the star. Assuming that the system is viewed edge on and is orthogonal to the line of sight, determine the radius of the planet $R_p$ in terms of the radius of the star $R$.

a) $0.056R$
b) $0.067R$
c) $0.089R$
d) $0.12R$
e) $0.15R$

## Solution
During the transit the visible area of the star drops from $\pi R^2$ to $\pi R^2-\pi R_p^2$, so by Pogson's equation

$$
\Delta m = -2.5\log_{10}\frac{R^2-R_p^2}{R^2}
$$

Hence $R_p = R\sqrt{1-10^{-0.005/2.5}}\approx 0.067R$.
