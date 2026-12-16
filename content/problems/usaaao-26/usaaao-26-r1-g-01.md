---
id: usaaao-26-r1-g-01
title: Acceleration in uniform circular motion
contest: USAAAO
year: 2026
round: First Round
topics: [Celestial mechanics]
difficulty: 1
answer: b
---
## Problem
A planet moves in a circular orbit in a fixed plane with angular velocity $\omega$, and let $\hat n$ be a unit vector perpendicular to the orbital plane. Let the planet's velocity vector as a function of time be given by

$$
\vec v(t) = v_0\left(\cos(\omega t)\,\hat i + \sin(\omega t)\,\hat j\right)
$$

Define $\vec a(t) = \dfrac{d\vec v}{dt}$. Which of the following statements is **correct**? (Here, $\hat i$ and $\hat j$ are orthogonal unit vectors in the orbital plane.)

a) $\vec a$ is always parallel to $\vec v$
b) $\vec a$ has a magnitude $v_0\omega$ and is perpendicular to $\vec v$
c) $\vec a$ is zero since the magnitude of $\vec v$ is constant
d) $\vec v\cdot\vec a = v_0^2\omega$
e) $\vec a$ is parallel to $\hat n$

## Solution
Differentiating,

$$
\vec a = v_0\omega\left(-\sin(\omega t)\,\hat i + \cos(\omega t)\,\hat j\right)
$$

so $|\vec a| = v_0\omega$, and $\vec v\cdot\vec a = 0$: the acceleration is perpendicular to the velocity and lies in the orbital plane.
