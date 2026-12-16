---
id: usaaao-21-r1-g-23
title: Distance to a solar type star with interstellar extinction
contest: USAAAO
year: 2021
round: First Round
topics: [Magnitudes, Distance Ladder]
difficulty: 3
answer: d
---

## Problem

An astronomer observes that a Solar type star has an apparent V magnitude of 6.73 when seen from the Earth. Assuming that the average interstellar extinction in V is 1.00 mag/kpc, determine the distance between this star and the Solar system.

a) 11.5 pc
b) 49.5 pc
c) 34.2 pc
d) 23.7 pc
e) 18.9 pc

## Solution

With $M_V = 4.83$ for the Sun and extinction $a_V = 10^{-3}$ mag/pc, the distance modulus with extinction is

$$m - M = 5\log d - 5 + a_V d \quad\Rightarrow\quad 6.90 = 5\log d + 10^{-3} d$$

This is solved numerically, for instance by iterating $d = 10^{(6.90 - 10^{-3}d)/5}$, which converges to $d \approx 23.7$ pc.
