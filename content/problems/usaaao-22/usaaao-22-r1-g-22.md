---
id: usaaao-22-r1-g-22
title: Ranking apogees after five different burns
contest: USAAAO
year: 2022
round: First Round
topics: [Celestial mechanics]
difficulty: 4
answer: d
---

## Problem

A satellite is in a circular, equatorial orbit, and can fire its engines to accelerate in any of the following directions:

**1.** In the direction of motion

**2.** Against the direction of motion

**3.** Towards Earth, perpendicular to direction of motion (against radial vector)

**4.** Away from Earth, perpendicular to direction of motion (along radial vector)

**5.** Towards the North Celestial Pole (perpendicular to both direction of motion and radial vector)

For these five maneuvers, rank the resulting apogees from lowest to highest. Assume the change in velocity is small relative to orbital velocity, but not negligible.

a) $2 < 3 = 4 = 5 < 1$
b) $2 = 3 < 5 < 4 = 1$
c) $2 < 3 = 4 < 5 < 1$
d) $2 < 5 < 3 = 4 < 1$
e) $2 < 3 < 5 < 4 < 1$

## Solution

Let $r$ be the initial radius and $x = \delta v/v \ll 1$.

For the retrograde burn (2) the apogee stays at $r$, the lowest value. For the burn out of the plane (5) the speed becomes $v\sqrt{1+x^2}$ with no radial component, so $r_{apo} \approx r(1+2x^2)$. For the radial burns (3, 4) the angular momentum is unchanged and the eccentricity is $x$, so $r_{apo} = r/(1-x) \approx r(1+x)$, the same for both. For the prograde burn (1) $r_{apo} \approx r(1+4x)$.

Therefore $2 < 5 < 3 = 4 < 1$.
