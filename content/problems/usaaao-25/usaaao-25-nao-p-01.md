---
id: usaaao-25-nao-p-01
title: Tracking a planet in Bootes
contest: USAAAO
year: 2025
round: NAO
topics: [Celestial mechanics, Exoplanets]
difficulty: 3
answer: $\Delta t\approx 3.43$ years
---
## Problem
David is researching an Earth-like exoplanet near the constellation of Bootes, orbiting a star twice the mass of our Sun. On March 14, 2025, the planet was observed at 3 AU from its parent star. After some time, David observes it again and finds that it has already passed its farthest point from the star and is now at 4 AU. If the planet is known to have a period of 5 years and an eccentricity of 0.5, what is the shortest amount of time that could have passed since the first observation on March 14, 2025? Assume that David views the orbit face-on and that the exoplanet's velocity component along the semimajor axis has opposite sign at the two observation points.

![Orbit with the planet at 3 AU and at 4 AU from the star](/problems/usaaao-25-nao-p-01-orbit.png)

## Solution
Kepler's third law gives the semi-major axis: $a^3 = (M/M_\odot)\,T^2 = 50$, so $a = 3.684$ AU.

The eccentric anomaly $E$ follows from $r = a(1-e\cos E)$. The velocity along the major axis is proportional to $-\sin E$, and the planet has passed apoapsis at the second observation, so $0<E<\pi$ at 3 AU and $\pi<E<2\pi$ at 4 AU:

$$
E_3 = 1.190\ \mathrm{rad}, \qquad E_4 = 4.540\ \mathrm{rad}
$$

The mean anomaly is $M = E - e\sin E$, giving $M_3 = 0.726$ rad and $M_4 = 5.033$ rad. Then

$$
\Delta t = (M_4 - M_3)\,\frac{5\ \mathrm{yr}}{2\pi} \approx 3.43\ \mathrm{yr}
$$
