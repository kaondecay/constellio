---
id: usaaao-25-r1-g-02
title: Cooling rate of a gas giant
contest: USAAAO
year: 2025
round: First Round
topics: [Planetary science, Radiation]
difficulty: 2
answer: b
---
## Problem
Suppose a spherical gas giant has radius $R$, temperature $T$, uniform density and composition, and fixed volumetric heat capacity. Assuming heat leaves solely through blackbody radiation, calculate how the planet's cooling rate $-dT/dt$ depends on $R, T$.

a) $T^2/R$
b) $T^4/R$
c) $T^4/R^3$
d) $T^2R$
e) $T^4R^3$

## Solution
The internal energy of the planet is $U\sim R^3T$, since its volume scales as $R^3$. Heat escapes at a rate given by the Stefan-Boltzmann law, $-dU/dt\sim R^2T^4$. Therefore

$$
-\frac{dT}{dt} \sim -\frac{1}{R^3}\frac{dU}{dt} \sim \frac{T^4}{R}
$$
