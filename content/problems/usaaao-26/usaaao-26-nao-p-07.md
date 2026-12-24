---
id: usaaao-26-nao-p-07
title: Interstellar flight through the stars of Crux
contest: USAAAO
year: 2026
round: NAO
topics: [Celestial mechanics, Spherical astronomy, Magnitudes]
difficulty: 4
answer: (a) $\approx 8.22\times10^5$ kg; (b) $\approx 15.2$ km/s; (c) $\approx 68$ h; (d) $m\approx -5.0$ (official key: $-4.89$)
numericParts: [{"label": {"en": "(a) Mass of the fuel", "ro": "(a) Masa combustibilului"}, "value": 822000, "unit": "kg", "tolerance": 0.01}, {"label": {"en": "(b) Smallest $\\Delta v$", "ro": "(b) $\\Delta v$ minim"}, "value": 15.2, "unit": "km/s", "tolerance": 0.015}, {"label": {"en": "(c) Free-fall time from $2R$", "ro": "(c) Timpul de cădere liberă de la $2R$"}, "value": 67.9, "unit": "h", "tolerance": 0.01}, {"label": {"en": "(d) Apparent magnitude of Mimosa", "ro": "(d) Magnitudinea aparentă a lui Mimosa"}, "value": -4.99, "unit": "mag", "toleranceAbs": 0.05}]
---
## Problem
Kirara is traveling to some stars in the constellation Crux, starting from Earth, and then visiting Gacrux (γ Crucis), Ginan (ε Crucis), Acrux (α Crucis), and Mimosa (β Crucis) in that order. To pass the time, she does some astronomy on each leg of the trip.

(a) Suppose Kirara starts at rest in the reference frame of the barycenter of the solar system, and that Gacrux, in the same reference frame, has a radial velocity of 20.6 km/s away from Kirara. She has a magic warp drive that can teleport her rocket straight to Gacrux (and preserves her velocity). However, if she directly teleports, she will have a large velocity relative to Gacrux once she arrives. She plans to use a normal rocket to first accelerate to a point where she has no velocity relative to Gacrux. If her unfueled rocket weighs $1.20\times10^5$ kg, how much fuel would she need? The exhaust velocity of her rocket is 10.0 km/s. The Tsiolkovsky rocket equation says that $\Delta v = v_e\ln(m_0/m_f)$, where $\Delta v$ is the change in velocity, $v_e$ is the exhaust velocity, $m_0$ is the initial mass of the rocket (including fuel), and $m_f$ is its final mass. Ignore the proper motion of Gacrux.

(b) When Kirara gets to Ginan, she takes a break on a (fictional) exoplanet orbiting the star. Ginan has a mass of $1.5\,M_\odot$, and suppose the exoplanet has a mass of $2M_\oplus$, a radius of $1.2R_\oplus$, and a circular orbit with radius 10 AU. She rigs a catapult to give her rocket a one-time boost of $\Delta v$ in any direction. What is the minimum $\Delta v$ required for her to escape the combined gravitational field of both Ginan and the exoplanet?

(c) Kirara arrives at Acrux, which is actually a system of 6 stars. She gets distracted taking measurements of them and does not realize that she is drifting too close to one of the stars, α Crucis Aa, which has a mass of $15.17\,M_\odot$. She is currently at rest at a distance $R$ from it. The free-fall time for an object at distance $R$ to fall into a star of mass $15.17\,M_\odot$ is 24.0 hours. She repositions to a distance of $2R$, again with no velocity relative to the star. What is the free-fall time from distance $2R$? Assume α Crucis Aa is at rest, and ignore the gravitational effects of the other stars in the system.

(d) When Kirara is halfway from Acrux to Mimosa (in linear Euclidean distance), she looks at Mimosa through a telescope. What apparent magnitude does she observe for Mimosa? Assume that Acrux and Mimosa are stationary. The following information will be helpful:

$$
\begin{array}{|c|c|c|c|c|c|} \hline
\text{Designation} & \text{Name} & \text{RA} & \text{Dec} & \text{Apparent magnitude} & \text{Distance to Earth} \\ \hline
\alpha\ \text{Crucis} & \text{Acrux} & 12^\mathrm{h}26^\mathrm{m}36^\mathrm{s} & -63^\circ06' & 0.76 & 321\ \text{ly} \\
\beta\ \text{Crucis} & \text{Mimosa} & 12^\mathrm{h}47^\mathrm{m}43^\mathrm{s} & -59^\circ41' & 1.25 & 352\ \text{ly} \\ \hline
\end{array}
$$

## Solution
(a) From $20.6 = 10.0\ln(m_0/1.20\times10^5\ \mathrm{kg})$,

$$
m_0 = (1.20\times10^5\ \mathrm{kg})\,e^{2.06}\approx 9.42\times10^5\ \mathrm{kg}
$$

so the fuel mass is $8.22\times10^5$ kg.

(b) The escape velocity from Ginan at 10 AU is $\sqrt{2G(1.5M_\odot)/(10\ \mathrm{AU})}\approx 16.3$ km/s, and the planet already moves at $16.3/\sqrt2\approx 11.5$ km/s. Launching along the orbital motion, she needs to retain $16.3 - 11.5 = 4.8$ km/s relative to the planet after leaving its gravity well. Energy conservation in the planet's frame gives

$$
\frac12 v^2 - \frac{G(2M_\oplus)}{1.2R_\oplus} = \frac12(4.8\ \mathrm{km/s})^2
$$

so $v\approx 15.2$ km/s.

(c) Falling from rest is half of an orbit with eccentricity 1, so by Kepler's third law the time scales as $r^{3/2}$:

$$
t = 24\times 2^{3/2}\approx 68\ \text{h}
$$

(d) Let $N$ be the north celestial pole, $A$ Acrux and $M$ Mimosa. Then $NA = 153.1^\circ$, $NM = 149.7^\circ$ and the angle at $N$ is $21^\mathrm{m}7^\mathrm{s} = 5.28^\circ$. The spherical law of cosines gives

$$
\cos AM = \cos NA\cos NM + \sin NA\sin NM\cos\angle ANM \implies AM\approx 4.25^\circ
$$

The planar law of cosines then gives the distance between the stars:

$$
d_{AM} = \sqrt{321^2+352^2-2\cdot321\cdot352\cos 4.25^\circ}\approx 39.8\ \text{ly}
$$

Kirara is $19.9$ ly from Mimosa, so

$$
m = 1.25 - 5\log_{10}\frac{352}{19.9}\approx -4.99
$$

**Note:** the official solution quotes an angular separation of $4.4^\circ$ and a distance of 41.6 ly, which lead to $m = -4.89$. These do not follow from the coordinates in the table; the values above are the recomputed ones, and the answer box checks them.
