---
id: usaaao-25-r1-g-15
title: Minimum radius of a station with negligible Coriolis force
contest: USAAAO
year: 2025
round: First Round
topics: [Celestial mechanics]
difficulty: 2
answer: e
---
## Problem
A cylindrical space station rotates about its primary axis to create artificial "spin gravity" for people living on its inner surface. If the space station is too small, inhabitants might experience unwanted effects of being in a rotating reference frame, such as the Coriolis "force" on moving objects, $\vec F = -2m\vec\omega\times\vec v$, where $\vec\omega$ is the angular velocity vector of the space station and $\vec v$ is the velocity of the object in the rotating reference frame.

For a space station with spin gravity equal to Earth's gravity, what is the minimum radius needed so that a person walking at 1 m/s in any direction experiences negligible Coriolis force (less than 1% of Earth's gravity)?

a) 10 m
b) 20 m
c) 41 m
d) 1.0 km
e) 4.1 km

## Solution
In the worst case the person walks perpendicular to $\vec\omega$ and $F_c = 2m\omega v$. With $\omega = \sqrt{g/r}$,

$$
\frac{F_c}{mg} = \frac{2\omega v}{g} = \frac{2v}{\sqrt{gr}} < 0.01
$$

so $r > 4.1$ km.
