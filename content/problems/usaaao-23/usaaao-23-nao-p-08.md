---
id: usaaao-23-nao-p-08
title: Orbital elements of an interstellar comet
contest: USAAAO
year: 2023
round: NAO
topics: [Celestial mechanics, Coordinates]
difficulty: 5
answer: a) $e = \sqrt2$, $a = -1$ au, b) $i = 9.98^\circ$, $\Omega = 180^\circ$, c) $90^\circ$, d) $\omega = 252^\circ$, e) $\alpha = 13^h48^m$, $\delta = 4^\circ34\prime$
numericParts: [{"label": {"en": "(a) Eccentricity", "ro": "(a) Excentricitatea"}, "value": 1.414, "toleranceAbs": 0.01}, {"label": {"en": "(a) Semi-major axis (either sign)", "ro": "(a) Semiaxa mare (orice semn)"}, "value": 1, "unit": "AU", "tolerance": 0.02, "acceptAbs": true}, {"label": {"en": "(b) Inclination to the equatorial plane", "ro": "(b) Înclinarea față de planul ecuatorial"}, "value": 9.98, "unit": "°", "toleranceAbs": 0.12}, {"label": {"en": "(b) Longitude of the ascending node", "ro": "(b) Longitudinea nodului ascendent"}, "value": 180, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "(c) Angle between the incoming and outgoing trajectories (below 180°)", "ro": "(c) Unghiul dintre traiectoria de intrare și cea de ieșire (sub 180°)"}, "value": 90, "unit": "°", "toleranceAbs": 1}, {"label": {"en": "(d) Argument of the periapsis", "ro": "(d) Argumentul periapsidei"}, "value": 252.4, "unit": "°", "toleranceAbs": 0.6}, {"label": {"en": "(e) Exit right ascension (decimal degrees)", "ro": "(e) Ascensia dreaptă de ieșire (grade zecimale)"}, "value": 207, "unit": "°", "toleranceAbs": 0.6}, {"label": {"en": "(e) Exit declination (decimal degrees)", "ro": "(e) Declinația de ieșire (grade zecimale)"}, "value": 4.57, "unit": "°", "toleranceAbs": 0.1}, {"label": {"en": "(f) $\\mu_\\alpha$, at the node near Aries", "ro": "(f) $\\mu_\\alpha$, la nodul dinspre Berbec"}, "value": 0.0825, "unit": "'' / s", "tolerance": 0.02}, {"label": {"en": "(f) $\\mu_\\delta$, at the node near Aries", "ro": "(f) $\\mu_\\delta$, la nodul dinspre Berbec"}, "value": -0.0145, "unit": "'' / s", "tolerance": 0.05}]
---

## Problem

A new interstellar comet is about to enter the solar system, and Erez is really excited to calculate some Keplerian elements on its approach and figure out where it is going! The comet, dubbed Scratcher Crab by the astronomical community (for no particular reason), is approaching the solar system with a velocity of 29.8 km/s from the direction of Altair, which has equatorial coordinates $\alpha = 19^h51^m$, $\delta = 8^\circ51\prime$. If the comet were to continue traveling in a straight line with its current velocity, its closest approach to the Sun would be at a distance of 1 au, and on March 21st, the comet would briefly be in superior conjunction.

For reference, here is a diagram of orbital elements. Note that the longitude of the ascending node is measured from Aries and the argument of the periapsis is measured from the ascending node:

![Diagram of the orbital elements relative to a reference plane](/problems/usaaao-23-nao-p-08-elements.png)

(a) What are the eccentricity and semi-major axis of the orbit?

(b) What are the inclination of the orbit and the longitude of the ascending node, both measured with reference to the equatorial plane (not the ecliptic)?

(c) What is the angular distance between the incoming and outgoing trajectories of the comet?

(d) What is the argument of the periapsis?

(e) What are the exit coordinates of the comet (in equatorial coordinates)?

(f) Erez wants to check his calculations by making some observations when the comet crosses the plane of the ecliptic. At this time, what is the proper motion of the comet in the Sun's frame of reference (not the Earth's)? Give your answer in its equatorial components $\mu_\alpha$, $\mu_\delta$.

## Solution

We use $a < 0$ for hyperbolas.

**(a)** From vis-viva at infinity, $\frac{v^2}{2} = -\frac{\mu}{2a}$, so $a = -\frac{\mu}{v^2} \approx -1.495\times10^{11}$ m $\approx -1$ au. The impact parameter equals $|b| = 1$ au, so the semi-latus rectum is $p = -b^2/a \approx 1$ au and $e = \sqrt{1 - p/a} = \sqrt2 \approx 1.41$.

**(b)** The orbit lies in the plane containing the Sun and the straight-line trajectory. On March 21 the line passes behind the Sun, in the direction of Aries, so the plane contains Aries and Altair. The node at Aries is the descending one, so $\Omega = 180^\circ$. The inclination follows from the spherical triangle: $\tan i = \tan\delta/|\sin\alpha|$, giving $i = 9.98^\circ$.

**(c)** The asymptotes satisfy $1 + e\cos\nu = 0$, so $\nu = \pm135^\circ$. The comet sweeps $270^\circ$ around the Sun, and the angle between the incoming and outgoing directions is $90^\circ$ (a rectangular hyperbola). The official solution accepts $270^\circ$ or $90^\circ$.

**(d)** The arc from the ascending node ($\alpha = 180^\circ$) to Altair is $\arccos(\cos\delta\cos(180^\circ - \alpha)) = 117^\circ$. The comet arrives from $\nu = -135^\circ$, so $\omega = 117^\circ + 135^\circ = 252^\circ$.

**(e)** The exit point has argument of latitude $117^\circ + 270^\circ = 387^\circ \equiv 27^\circ$. Then $\sin\delta_X = \sin 27.4^\circ\sin i$ gives $\delta_X = 4^\circ34\prime$, and $\alpha_X = 13^h48^m$.

**(f)** At the node in the direction of Aries, $r = \frac{p}{1 + e\cos(180^\circ - \omega)} \approx 1.048\times10^{11}$ m. Angular momentum gives $v_\perp = v_\infty b/r \approx 42.5$ km/s, so the angular rate is $v_\perp/r \approx 4.06\times10^{-7}$ rad/s. The orbit is inclined by $i$ there and moving southward:

$$\mu_\alpha = 4.00\times10^{-7}\ \text{rad/s} = 0.082\ \text{arcsec/s}, \qquad \mu_\delta = -7.0\times10^{-8}\ \text{rad/s} = -0.015\ \text{arcsec/s}$$

**Note.** The comet also crosses the ecliptic a second time, at the ascending node opposite Aries ($r \approx 1.75$ au), where $\mu_\alpha \approx 0.013$ and $\mu_\delta \approx +0.0023$ arcsec/s. The official solution treats only the crossing near Aries.
