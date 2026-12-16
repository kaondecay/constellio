---
id: usaaao-19-r1-g-08
title: Delta-v for a trans-Mars injection from low Earth orbit
contest: USAAAO
year: 2019
round: First Round
topics: [Celestial mechanics]
difficulty: 4
answer: b
---

## Problem
Suppose a spacecraft is orbiting in a low Earth orbit at an altitude of 400 km. The spacecraft makes a single orbital maneuver to place it into a Mars transfer orbit. Delta-v ($\Delta v$) refers to the change in velocity during an orbital maneuver. What is the $\Delta v$ required for this trans-Mars injection? The semimajor axes of the orbits of Earth and Mars are $1.496\times10^8$ km and $2.279\times10^8$ km, respectively.

a) 2.94 km/s
b) 3.57 km/s
c) 6.12 km/s
d) 10.85 km/s
e) 11.24 km/s

## Solution
The Hohmann transfer orbit has $a = \frac12(1.496+2.279)\times10^8 = 1.888\times10^8$ km. At Earth's distance the required heliocentric speed is
$$v_1 = \sqrt{GM_\odot\left(\frac{2}{r_\oplus} - \frac1a\right)} = 32.72\text{ km/s}$$
while Earth moves at $29.78$ km/s, so the hyperbolic excess speed is $v_\infty = 2.94$ km/s. In the 400 km orbit $v_{orb} = 7.67$ km/s and $v_{esc} = \sqrt2\,v_{orb} = 10.85$ km/s. The speed needed at departure is
$$v_p = \sqrt{v_{esc}^2 + v_\infty^2} = 11.24\text{ km/s}$$
so $\Delta v = 11.24 - 7.67 = 3.57$ km/s.
