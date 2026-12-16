---
id: usaaao-24-r1-g-12
title: Longest duration of direct sunlight in a deep hole
contest: USAAAO
year: 2024
round: First Round
topics: [Spherical astronomy, Time]
difficulty: 4
answer: none of the choices (official key: e; disputed)
---
## Problem
Joe lives at the bottom of a vertical cylindrical hole with a radius of 10 m at a depth of 10 km below the surface, at latitude $14^\circ 38'$ S. He sees the Sun directly through the opening of the hole for a couple of days twice a year, around November 2nd and February 9th. What is the longest possible time interval that direct sunlight reaches anywhere in the bottom of the hole in a single day?

a) 28 sec
b) 2 min 8 sec
c) 2 min 26 sec
d) 2 min 35 sec
e) 2 min 41 sec

## Solution
The official solution takes the visible sky to be a circle around the zenith of angular radius $\rho = \tan^{-1}(10/10^4)$. Adding the Sun's angular radius $\theta_\odot$, and using that the Sun moves $360^\circ\cos\delta$ per day,

$$
t = 24\,\mathrm{h}\times\frac{2(\rho+\theta_\odot)}{360^\circ\cos\delta} = 2.68\ \mathrm{min} \approx 2\ \mathrm{min}\ 41\ \mathrm{sec}
$$

which is the official answer e.

However, $\rho$ is the angular radius seen from the center of the floor only. A point at the edge of the floor can see light coming up to $\tan^{-1}(20/10^4) \approx 2\rho$ from the vertical. So the time during which sunlight reaches **some** point of the floor is

$$
t = 24\,\mathrm{h}\times\frac{2(2\rho+\theta_\odot)}{360^\circ\cos\delta} \approx 3\ \mathrm{min}\ 9\ \mathrm{sec}
$$

which is not among the choices.
