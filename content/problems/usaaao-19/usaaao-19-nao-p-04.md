---
id: usaaao-19-nao-p-04
title: Pressure gradient in a star with a given density profile
contest: USAAAO
year: 2019
round: NAO
topics: [Stellar physics]
difficulty: 3
answer: $\frac{dP}{dr} = -\frac{21GM^2r}{4\pi R^6}\left(7 - 13\sqrt{r/R} + 6\,r/R\right)$
---

## Problem
Consider a star with mass $M$ and radius $R$. The star's density varies as a function of radius $r$ according to $\rho(r) = \rho_{center}\left(1 - \sqrt{r/R}\right)$, where $\rho_{center}$ is the density at the center of the star. Derive an expression for $dP/dr$ in terms of $G$, $M$, $R$ and $r$, where $P$ is the pressure at radius $r$.

## Solution
The mass inside radius $r$ is
$$m(r) = \int_0^r 4\pi r'^2\rho(r')\,dr' = \frac{4}{21}\pi\rho_{center}r^3\left(7 - 6\sqrt{r/R}\right)$$
Setting $m(R) = M$ gives $\rho_{center} = \frac{21M}{4\pi R^3}$. Hydrostatic equilibrium requires
$$\frac{dP}{dr} = -\frac{Gm(r)\rho(r)}{r^2}$$
and substituting,
$$\frac{dP}{dr} = -\frac{21GM^2r}{4\pi R^6}\left(7 - 13\sqrt{\frac rR} + 6\frac rR\right)$$
