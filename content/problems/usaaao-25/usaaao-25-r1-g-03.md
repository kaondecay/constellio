---
id: usaaao-25-r1-g-03
title: Temperature of a cooling gas giant over time
contest: USAAAO
year: 2025
round: First Round
topics: [Planetary science, Radiation]
difficulty: 2
answer: a
---
## Problem
A spherical gas giant of radius $R$, with uniform density and composition and fixed volumetric heat capacity, loses heat solely through blackbody radiation. Let $T(t)$ be the temperature of the planet after time $t$ and let $T_0$ be the temperature at time $t = 0$. Calculate the dependence of $T/T_0$ on $t$, assuming the temperature of the planet's environment is $T_{env} = 0$. Below, $\alpha$ is a constant.

a) $(1+\alpha t)^{-1/3}$
b) $(1+\alpha t)^{-1/2}$
c) $1-\alpha t$
d) $(1-\alpha t)^2$
e) $1-e^{-\alpha t}$

## Solution
The energy balance gives $dT/dt = -kT^4/R$ for a constant $k$. Integrating,

$$
\frac{1}{T^3} - \frac{1}{T_0^3} = \frac{3kt}{R} \implies \frac{T}{T_0} = (1+\alpha t)^{-1/3}
$$

with $\alpha = 3kT_0^3/R$.
