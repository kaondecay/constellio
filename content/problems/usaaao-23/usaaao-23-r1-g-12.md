---
id: usaaao-23-r1-g-12
title: Fraction of the period spent far from the star
contest: USAAAO
year: 2023
round: First Round
topics: [Celestial mechanics]
difficulty: 3
answer: d
---

## Problem

A planet is in an elliptical orbit around a star. Let $r_{min}$ be the minimum distance between the planet and star, and let $r_{max}$ be the maximum distance between the planet and star. Suppose that $r_{max} = 4r_{min}$. During what percentage of the time period of each orbit is the planet at least $\frac52 r_{min}$ away from the star?

a) 23%
b) 50%
c) 57%
d) 69%
e) 77%

## Solution

From $\frac{1+e}{1-e} = 4$, $e = 3/5$. Then $r_{min} = \frac25 a$, so $\frac52 r_{min} = a$. The distance equals $a$ at the ends of the minor axis, so the required part of the orbit is the half beyond the minor axis. By Kepler's second law its time fraction is the swept area (half the ellipse plus a triangle of base $2b$ and height $ae$) over $\pi ab$:

$$\frac12 + \frac{e}{\pi} \approx 0.69$$
