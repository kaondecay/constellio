---
id: usaaao-16-nao-p-03
title: Eccentricity from an asymmetric radial velocity curve
contest: USAAAO
year: 2016
round: NAO
topics: [Exoplanets, Celestial mechanics]
difficulty: 4
answer: $e\cos\omega = 0.55$, so $e \geq 0.55$ ($e = 0.55$ if $\omega = 0$)
numericParts: [{"label": {"en": "$e\\cos\\omega$", "ro": "$e\\cos\\omega$"}, "value": 0.551, "tolerance": 0.03}]
---
## Problem
A star displays a variation in radial velocity with a period of 297 days. The radial velocity curve has a maximum of 1289 m/s above baseline and a minimum of 373 m/s below baseline. If the variation is due to the presence of a planet, determine the eccentricity of the planet.

## Solution
For a Keplerian orbit the radial velocity relative to the systemic velocity is $K[\cos(\nu+\omega) + e\cos\omega]$, so

$$v_{max} = K(1 + e\cos\omega), \qquad v_{min} = -K(1 - e\cos\omega)$$

Therefore

$$e\cos\omega = \frac{1289 - 373}{1289 + 373} = 0.55$$

The two extremes alone fix only $e\cos\omega$. If the line of apsides lies along the direction in which $\omega = 0$, then $e = 0.55$; otherwise $e$ is larger.
