---
id: usaaao-26-r1-g-19
title: Central density of a star with a cubic density profile
contest: USAAAO
year: 2026
round: First Round
topics: [Stellar physics]
difficulty: 2
answer: c
---
## Problem
Assume a spherical star has a density profile described by the equation below:

$$
\rho(r) = \left(1-\frac{r^3}{R^3}\right)\rho_c, \qquad 0\le r\le R
$$

Find $\rho_c$ in terms of the total mass, $M$, and the radius of the star, $R$.

a) $\frac{3M}{\pi R^3}$
b) $\frac{15M}{8\pi R^3}$
c) $\frac{3M}{2\pi R^3}$
d) $\frac{21M}{16\pi R^3}$
e) $\frac{6M}{5\pi R^3}$

## Solution
Integrating the mass of spherical shells,

$$
M = \int_0^R 4\pi r^2\rho_c\left(1-\frac{r^3}{R^3}\right)dr = 4\pi\rho_c\left(\frac{R^3}{3}-\frac{R^3}{6}\right) = \frac{2\pi}{3}R^3\rho_c
$$

so $\rho_c = \dfrac{3M}{2\pi R^3}$.
