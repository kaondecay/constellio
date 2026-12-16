---
id: usaaao-25-r1-g-17
title: Two estimates of the core radius of a giant star
contest: USAAAO
year: 2025
round: First Round
topics: [Stellar physics, Radiation]
difficulty: 4
answer: c
---
## Problem
Consider a giant star with radius $R$. The core has temperature $T_c$ and the surface has temperature $T_s \ll T_c$. Given $R$, $T_c$, and $T_s$, Alice and Bob estimate the core's radius in two different ways, both assuming that the star is in thermal equilibrium:

**Alice:** The core radiates energy.

**Bob:** The inside of the star conducts heat with constant uniform thermal conductivity $\kappa$ such that $\kappa\gg\dfrac{R\sigma T_s^4}{T_c}$.

Let $R_A$ and $R_B$ be the core radii estimated by Alice and Bob. Which of the following is the ratio $R_A/R_B$ proportional to?

a) $T_s/T_c$
b) $T_s^2/T_c^2$
c) $1/(RT_cT_s^2)$
d) $R^2/(T_s^4T_c^2)$
e) $T_s^4T_c^2/R$

## Solution
For both, the star emits power $P = 4\pi R^2\sigma T_s^4$.

Alice: the core radiates $4\pi R_c^2\sigma T_c^4 = P$, so $R_A = RT_s^2/T_c^2$.

Bob: $P = -\kappa\,4\pi r^2\,dT/dr$. Integrating from the core to the surface,

$$
P\left(\frac{1}{R_c}-\frac1R\right) = 4\pi\kappa(T_c-T_s)\approx 4\pi\kappa T_c
$$

so $R_B\approx\dfrac{P}{4\pi\kappa T_c} = \dfrac{R^2\sigma T_s^4}{\kappa T_c}$. Therefore

$$
\frac{R_A}{R_B}\propto\frac{1}{RT_s^2T_c}
$$
