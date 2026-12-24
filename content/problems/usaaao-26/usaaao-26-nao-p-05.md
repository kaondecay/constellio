---
id: usaaao-26-nao-p-05
title: The geysers of Enceladus
contest: USAAAO
year: 2026
round: NAO
topics: [Planetary science, Celestial mechanics]
difficulty: 3
answer: (a) escapes Enceladus but stays bound to Saturn; (b) $\approx 8.3\times10^7$ Pa; (c) $\approx 2.5\times10^6$ Pa, not sufficient
numericParts: [{"label": {"en": "(b) Pressure at the top of the ocean", "ro": "(b) Presiunea la suprafața oceanului"}, "value": 8.28e7, "unit": "Pa", "tolerance": 0.015}, {"label": {"en": "(c) Hydrostatic pressure of the ice shell", "ro": "(c) Presiunea hidrostatică a stratului de gheață"}, "value": 2530000, "unit": "Pa", "tolerance": 0.03}]
---
## Problem
![Cassini image of geysers erupting from Enceladus (NASA)](/problems/usaaao-26-nao-p-05-enceladus.png)

Enceladus is a moon of Saturn which has an outer crust of ice and is believed to have a subsurface liquid water ocean. Here are some useful physical properties:

Radius of Enceladus (including the ice shell) $R = 250$ km; ice shell thickness $H = 25$ km; density of ice $\rho_i = 920\ \mathrm{kg/m^3}$; surface gravity $g = 0.11\ \mathrm{m/s^2}$ (assume this is constant throughout the icy shell to the top of the subsurface ocean); semi-major axis of Enceladus' orbit around Saturn $a = 2.4\times10^8$ m; mass of Saturn $M = 5.7\times10^{26}$ kg.

(a) The Cassini spacecraft observed that geysers of water erupt from the surface at a speed of $v = 400$ m/s relative to Enceladus. Calculate whether this water has sufficient speed to escape the gravitational field of Enceladus. If so, will it remain gravitationally bound to Saturn or escape into solar orbit?

(b) Assuming that the water in the geysers starts from rest at the top of the subsurface ocean, calculate the pressure necessary to accelerate the water to $v = 400$ m/s at the surface of Enceladus, where there is no ambient pressure. Assume that viscous losses are negligible and the geyser material has a constant density of $1000\ \mathrm{kg/m^3}$, ignoring any phase changes.

(c) Estimate the hydrostatic pressure due to the weight of the icy shell at the top of the subsurface ocean. Is that pressure sufficient to explain the speed of the geysers?

## Solution
(a) Using $g = Gm/R^2$, the escape velocity of Enceladus is

$$
v_{esc} = \sqrt{\frac{2Gm}{R}} = \sqrt{2gR}\approx 230\ \mathrm{m/s} < v
$$

so the water escapes Enceladus. The escape velocity from Saturn at the distance of Enceladus is

$$
\sqrt{\frac{2GM}{a}}\approx 18\ \mathrm{km/s}
$$

Even after adding the orbital speed of Enceladus (about $18/\sqrt2\approx 13$ km/s), the water is far too slow to escape, so it goes into orbit around Saturn. This material is the source of Saturn's E ring.

(b) By Bernoulli's principle, $\tfrac12\rho v^2 + \rho g h + P$ is constant, so

$$
P = \frac12\rho v^2 + \rho g H\approx 8.3\times10^7\ \mathrm{Pa}
$$

(c) The pressure from the ice shell is $\rho_i g H\approx 2.5\times10^6$ Pa, more than an order of magnitude too small, so there must be another source of pressure. One possibility is that tidal forces from Saturn open cracks in the ice and squeeze them, accelerating the geyser material (Kite and Rubin 2016).
