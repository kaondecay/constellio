---
id: usaaao-22-r1-g-03
title: Time to travel between the ends of the minor axis
contest: USAAAO
year: 2022
round: First Round
topics: [Celestial mechanics]
difficulty: 3
answer: b
---

## Problem

Consider the following elliptical orbit of a comet around a star:

![Elliptical orbit with the star at one focus and the minor axis ends A (bottom) and B (top)](/problems/usaaao-22-r1-g-03-orbit.png)

Which of the following expressions corresponds to the time that the comet takes to go from point A to point B as a function of the period of the comet ($T$) and the eccentricity of the orbit ($e$)?

Assume that the direction of the orbit is **counterclockwise**.

a) $\frac{T}{2}$
b) $\left(\frac{e}{\pi}+\frac{1}{2}\right) T$
c) $\left(\frac{1}{2}-\frac{e}{\pi}\right) T$
d) $(1+e)\,\frac{T}{2}$
e) $\frac{T e}{2}$

## Solution

Going counterclockwise from A to B, the comet passes through the far end of the orbit. By Kepler's second law the time is proportional to the area swept by the line from the star. That area is half the ellipse plus the triangle with base $2b$ and height $ae$:

$$\frac{\Delta t}{T} = \frac{\frac{\pi ab}{2} + aeb}{\pi ab} = \frac{1}{2} + \frac{e}{\pi}$$
