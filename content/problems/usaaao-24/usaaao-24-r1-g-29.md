---
id: usaaao-24-r1-g-29
title: Maximum altitude of the LARES satellite from Boston
contest: USAAAO
year: 2024
round: First Round
topics: [Coordinates, Celestial mechanics]
difficulty: 3
answer: a
---
## Problem
Austin is at MIT in Boston $(42.36^\circ\mathrm{N}, 71.06^\circ\mathrm{W})$. For his astronomy research, he is observing the LARES satellite, which is a ball of diameter 36.4 cm made out of THA-18N (a tungsten alloy). It orbits at a distance of 1450 km from the surface of the Earth and at an inclination of $69.49^\circ$ relative to the equatorial plane. What is the highest altitude Austin can point his telescope if he wants to observe LARES at its highest latitude?

a) $9.4^\circ$
b) $14.4^\circ$
c) $18.4^\circ$
d) $23.4^\circ$
e) $33.4^\circ$

## Solution
Let $R$ be the radius of the Earth, $H$ the height of LARES, $\theta$ its inclination and $\phi$ the latitude of Boston. In the triangle formed by the center of the Earth, Boston and LARES at its maximum latitude (on Boston's meridian),

$$
d^2 = (H+R)^2 + R^2 - 2R(H+R)\cos(\theta-\phi) \implies d \approx 3615\ \mathrm{km}
$$

With $\alpha$ the altitude, the sine rule gives

$$
\frac{\sin(90^\circ+\alpha)}{H+R} = \frac{\sin(\theta-\phi)}{d} \implies \alpha \approx 9.4^\circ
$$
