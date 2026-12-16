---
id: usaaao-17-r1-g-06
title: Magnitude of a star split into N smaller stars
contest: USAAAO
year: 2017
round: First Round
topics: [Magnitudes, Stellar physics]
difficulty: 3
answer: c
---
## Problem
Consider that the absolute magnitude of a star is $m_0$. Imagine that the first star gets split into N smaller identical stars with the same temperature and average densities as the initial star, and that the sum of the masses of all N smaller stars is equal to the initial star's mass (i.e., total mass is conserved). What is the total combined absolute magnitude (m) of all the N stars assuming that none of the stars obstruct each other's light (i.e. their luminosities add linearly)?

a) $m = m_0 - \log(N)$
b) $m = m_0 - 2.5\log(N)$
c) $m = m_0 - \frac{2.5}{3}\log(N)$
d) $m = m_0 - \frac{2.5}{N}$
e) $m = m_0 - 2.5N$

## Solution
The initial luminosity is $L_0 = 4\pi R^2\sigma T^4$. Equal densities and mass conservation give $R^3 = Nr^3$, so $r = RN^{-1/3}$. The total luminosity is

$$L = N(4\pi r^2\sigma T^4) = N^{1/3}L_0$$

$$m = m_0 - 2.5\log\frac{L}{L_0} = m_0 - \frac{2.5}{3}\log N$$
