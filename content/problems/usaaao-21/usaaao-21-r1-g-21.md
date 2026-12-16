---
id: usaaao-21-r1-g-21
title: Shadow area on a horizontal sundial
contest: USAAAO
year: 2021
round: First Round
topics: [Spherical astronomy, Time]
difficulty: 4
answer: c
---

## Problem

Consider a horizontal sundial where the triangular gnomon rises at an angle equal to the sundial site's latitude, $\phi = 38^\circ$. If the area of the triangular gnomon is 2 $\text{m}^2$, what would be the area of the shadow in $\text{m}^2$ three hours after noon on the first day of spring (vernal equinox)?

![Horizontal sundial with triangular gnomon pointing to the pole star and its shadow](/problems/usaaao-21-r1-g-21-sundial.png)

a) 3.0
b) 3.5
c) 2.5
d) 1.5
e) 4.0

## Solution

Let the horizontal side of the gnomon (north-south) have length $b$ and its vertical side height $h = b\tan\phi$, so that its area is $A = bh/2$. The shadow is the triangle formed by the two ground vertices of the gnomon and the shadow of its top.

On the equinox the Sun has $\delta = 0$, so for hour angle $H$ its altitude $a$ satisfies $\sin a = \cos\phi\cos H$, and the top of the gnomon casts its shadow at a perpendicular distance from the north-south line of

$$x = \frac{h\tan H}{\cos\phi}$$

The shadow area is therefore

$$A_{sh} = \frac{b x}{2} = \frac{A\tan H}{\cos\phi} = \frac{2\tan 45^\circ}{\cos 38^\circ} \approx 2.5\ \text{m}^2$$
