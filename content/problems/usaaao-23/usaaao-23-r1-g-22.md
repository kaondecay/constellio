---
id: usaaao-23-r1-g-22
title: Largest eccentricity for an always habitable planet
contest: USAAAO
year: 2023
round: First Round
topics: [Exoplanets, Radiation]
difficulty: 3
answer: b
---

## Problem

The habitable zone of a star is defined as the one where water in the liquid state can exist on the surface of a planet. Therefore, considering that the planets are ideal black bodies with fast rotation, determine the maximum eccentricity that the orbit of a planet can have so that it can be home to life. Ignore any thermodynamic effects that might happen in the atmosphere or the sidereal space. Consider that the melting point of water is 273 K and the boiling point is 373 K.

a) 0.274
b) 0.302
c) 0.316
d) 0.328
e) 0.540

## Solution

Balancing absorbed and emitted power,

$$T = \left(\frac{L}{16\sigma\pi d^2}\right)^{1/4}$$

so $T \propto d^{-1/2}$ and $d \propto T^{-2}$. The planet is coldest at aphelion, which must satisfy $T \geq 273$ K, and hottest at perihelion, which must satisfy $T \leq 373$ K. In the limiting case $a(1+e) = k/273^2$ and $a(1-e) = k/373^2$, so

$$e_{max} = \frac{373^2 - 273^2}{373^2 + 273^2} \approx 0.302$$
