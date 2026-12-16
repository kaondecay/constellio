---
id: usaaao-21-nao-p-03
title: Distance independence of galaxy surface brightness
contest: USAAAO
year: 2021
round: NAO
topics: [Galaxies, Magnitudes]
difficulty: 2
---

## Problem

Galaxies are very hard to spot, even those that are nearest to us. For instance, Andromeda, despite having an apparent magnitude of 3.44, appears very "dim" in the sky. This is because its light is very spread out, since its solid angle in the sky is so large (around 3 times that of the Sun!).

Hence, it is often useful to use the surface magnitude of a galaxy, defined as the magnitude that a certain solid angle of that galaxy has. It is usually measured in $\text{mag/arcmin}^2$.

Show that, in a non expanding universe, the surface magnitude is independent of the distance to the galaxy.

## Solution

Let $m_{unit}$ be the surface magnitude (the magnitude of one unit of solid angle $\Omega_{unit}$) and $m_{total}$ the magnitude of the whole galaxy, of total solid angle $\Omega_{total}$. The fluxes are proportional to the solid angles, so

$$m_{unit} - m_{total} = -2.5\log\frac{F_{unit}}{F_{total}} = -2.5\log\frac{\Omega_{unit}}{\Omega_{total}}$$

For a galaxy of physical area $A$ at distance $d$, $\Omega_{total} = A/d^2$, so $2.5\log\Omega_{total} = 2.5\log A - 5\log d$. The distance modulus gives $m_{total} = M_{total} + 5\log d - 5$. Putting everything together,

$$m_{unit} = -2.5\log\Omega_{unit} + 2.5\log A + M_{total} - 5$$

which does not depend on the distance.
