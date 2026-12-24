---
id: usaaao-17-nao-p-06
title: Altitude and azimuth from declination and hour angle
contest: USAAAO
year: 2017
round: NAO
topics: [Spherical astronomy, Coordinates]
difficulty: 3
answer: $h = 22.08^\circ$, $A = 138.72^\circ$ from South, clockwise (official key: $138.37^\circ$)
numericParts: [{"label": {"en": "Height above the horizon $h$", "ro": "Înălțimea deasupra orizontului $h$"}, "value": 22.08, "unit": "°", "toleranceAbs": 0.1}, {"label": {"en": "Azimuth $A$, from south, clockwise", "ro": "Azimutul $A$, de la sud, în sens orar"}, "value": 138.72, "unit": "°", "toleranceAbs": 0.2}]
---
## Problem
You are observing a star with declination $\delta = 42^\circ21'$ N and hour angle $H = 8^h16^m42^s$. If you are in a place with latitude $\phi = 60^\circ$, compute the star's azimuth angle (A) and its height above the horizon (h) at the moment of observation.

## Solution
Azimuth is measured clockwise from South, as in Fundamental Astronomy by Karttunen et al. The hour angle is $H = 124^\circ10.5'$. In the triangle formed by the zenith $Z$, the north celestial pole $P$ and the star $X$, $PZ = 90^\circ - \phi = 30^\circ$, $PX = 90^\circ - \delta = 47^\circ39'$ and the angle $ZPX$ is $H$.

$$\cos ZX = \cos PZ\cos PX + \sin PZ\sin PX\cos H = 0.3758 \Rightarrow ZX = 67.92^\circ$$

$$h = 90^\circ - ZX = 22.08^\circ$$

The angle at $Z$ is $180^\circ - A$, so

$$\cos PX = \cos PZ\cos ZX - \sin PZ\sin ZX\cos A$$

$$\cos A = \frac{\cos PZ\cos ZX - \cos PX}{\sin PZ\sin ZX} = -0.7514$$

$$A = 138.72^\circ \approx 138^\circ43'$$

**Note:** the official solution prints $138.37^\circ$, an arithmetic slip. The answer box checks the recomputed value.
