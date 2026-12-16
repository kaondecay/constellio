---
id: usaaao-26-nao-p-04
title: Dating solar observations from the change in declination
contest: USAAAO
year: 2026
round: NAO
topics: [Spherical astronomy, Coordinates, Time]
difficulty: 3
answer: April 12 and April 13 (approximately)
---
## Problem
An astronomer who enjoys solar observations has the habit of recording the Sun's right ascension and declination every day. These coordinates are always recorded at the same civil time (the time on the clock).

Between two consecutive observations, which happened when the Sun was in the Northern Celestial Hemisphere, the declination of the Sun increased by $0.3650^\circ$. Estimate the days on which these two observations occurred. Neglect the eccentricity of Earth's orbit.

## Solution
Neglecting eccentricity, the Sun moves along the ecliptic at

$$
\omega = \frac{360^\circ}{365.2564\ \mathrm{d}} = 0.98561^\circ/\mathrm{d}
$$

Differentiate $\sin\delta = \sin\varepsilon\sin\lambda$, where $\lambda$ is the ecliptic longitude:

$$
\cos\delta\,\dot\delta = \sin\varepsilon\cos\lambda\,\dot\lambda
$$

Equivalently, if $x$ is the angle between the ecliptic and the hour circle through the Sun, then $\sin x = \cos\varepsilon/\cos\delta$ and $\dot\delta = \omega\cos x$, as in the figure.

![Spherical triangle used to resolve the Sun's motion](/problems/usaaao-26-nao-p-04-geometry.png)

Therefore

$$
\cos\delta = \frac{\cos\varepsilon}{\sqrt{1-(\dot\delta/\omega)^2}} = \frac{\cos 23.44^\circ}{\sqrt{1-(0.3650/0.98561)^2}} = 0.9877
$$

so $\delta = 8.995^\circ$. The declination is positive and increasing, so the Sun is in the first quadrant of the ecliptic, and $\sin\lambda = \sin\delta/\sin\varepsilon$ gives $\lambda = 23.14^\circ$. The time since the March equinox is

$$
d = \frac{\lambda}{\omega}\approx 23.5\ \text{days}
$$

With the equinox around March 20, the observations were made on about April 12 and April 13. Any pair between April 10 and 15 was accepted.
