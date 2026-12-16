---
id: usaaao-16-nao-p-05
title: The equilateral Lagrange points
contest: USAAAO
year: 2016
round: NAO
topics: [Celestial mechanics]
difficulty: 4
---
## Problem
Prove that a Lagrange point exists at the vertex of the equilateral triangle whose base is the line between the primary and secondary body.

## Solution
Let the primary $M_1$ and secondary $M_2$ be a distance $d$ apart on circular orbits about their centre of mass. Their angular velocity is

$$\omega^2 = \frac{G(M_1+M_2)}{d^3}$$

Place a test body at $\vec r$, the third vertex, at distance $d$ from both. Its gravitational acceleration is

$$\vec g = -\frac{GM_1}{d^3}(\vec r - \vec r_1) - \frac{GM_2}{d^3}(\vec r - \vec r_2)$$

The centre of mass satisfies $M_1\vec r_1 + M_2\vec r_2 = (M_1+M_2)\vec r_{cm}$, so

$$\vec g = -\frac{G(M_1+M_2)}{d^3}(\vec r - \vec r_{cm}) = -\omega^2(\vec r - \vec r_{cm})$$

This is exactly the centripetal acceleration needed to circle the centre of mass with angular velocity $\omega$. The body therefore stays at rest in the rotating frame, so the point is a Lagrange point.
