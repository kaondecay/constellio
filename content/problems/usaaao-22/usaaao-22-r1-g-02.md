---
id: usaaao-22-r1-g-02
title: Aphelion speed of a long period comet
contest: USAAAO
year: 2022
round: First Round
topics: [Celestial mechanics]
difficulty: 2
answer: e
---

## Problem

A comet's orbit has the following characteristics: eccentricity $e = 0.995$; aphelion distance $r_a = 5\cdot10^4$ AU. Assume we know the mass of the Sun $M_S = 1.98\cdot10^{30}$ kg, and the gravitational constant $G = 6.67\cdot10^{-11}\ \text{N m}^2/\text{kg}^2$. Determine the velocity of the comet at its aphelion.

a) 34.76 m/s
b) 20.57 m/s
c) 187.91 m/s
d) 63.38 m/s
e) 9.19 m/s

## Solution

Since $r_a = a(1+e)$, $a = r_a/(1+e) \approx 2.51\times10^4$ AU. The vis-viva equation gives

$$v_a = \sqrt{GM_S\left(\frac{2}{r_a} - \frac{1}{a}\right)} = \sqrt{\frac{GM_S(1-e)}{r_a}} \approx 9.4\ \text{m/s}$$

The official solution quotes $9.19$ m/s, about 2% lower than this because of its arithmetic. Choice e is still clearly the intended one: the next nearest choice is $20.57$ m/s.
