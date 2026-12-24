---
id: usaaao-25-nao-p-04
title: Orbital decay of a neutron star binary by gravitational waves
contest: USAAAO
year: 2025
round: NAO
topics: [Binaries and Variables, Black Holes, Celestial mechanics]
difficulty: 4
answer: a) $L = \frac{2G^4M^5}{5c^5R^5}$, b) $\frac{dR}{dt} = -\frac{8G^3M^3}{5c^5R^3}$, c) $1.50\,M_\odot$, d) $-1.1\times10^{-18}$, e) $7.6\times10^{24}$ s $\approx 2.4\times10^{17}$ yr
numericParts: [{"label": {"en": "(c) Mass of each star", "ro": "(c) Masa fiecărei stele"}, "value": 1.5, "unit": "M_\\odot", "tolerance": 0.02}, {"label": "(d) $\\frac{dR/dt}{R/P}$", "value": -1.1e-18, "tolerance": 0.05, "acceptAbs": true}, {"label": {"en": "(e) Time to merger, in seconds", "ro": "(e) Timpul până la contopire, în secunde"}, "value": 7.57e24, "unit": "s", "tolerance": 0.04}, {"label": {"en": "(e) Time to merger, in years", "ro": "(e) Timpul până la contopire, în ani"}, "value": 2.4e17, "unit": "yr", "tolerance": 0.04}]
---
## Problem
In a binary neutron star system, two identical neutron stars of mass $M$ each undergo a circular orbit of radius $R$ around their center of mass. This problem explores the general relativistic effect of gravitational waves on this system, but the system can be approximated as Newtonian circular orbits which radiate energy but remain very nearly circular even though the radius is changing very slowly over time.

(a) The total gravitational wave luminosity of the system, $L_{GW}$, can be approximated according to general relativity by a single term which includes only a dimensionless constant, the physical constants $G$ and $c$, and $M$ and $R$. Furthermore, $c$ and $R$ are raised to the same power. Using the fact that the dimensionless constant from general relativistic calculations is $\frac25$, determine the expression for $L_{GW}$. Use the given value of the dimensionless constant for the remainder of this problem.

(b) Using the expression from part (a), find an expression for $\frac{dR}{dt}$, the rate of change of the radius $R$ of the circular orbit with respect to time, using the same constants and variables. Hint: $\frac{d}{dt}(x^\alpha) = \alpha x^{\alpha-1}\frac{dx}{dt}$.

(c) Astronomers measure $R = 0.750$ AU and the orbital period $P = 387$ days. Calculate $M$, the mass of each neutron star, in solar masses.

(d) Verify the assumption that each orbit can be approximated as circular is valid by calculating the dimensionless parameter $\frac{dR/dt}{R/P}$ and commenting on what your calculated value means.

(e) In seconds and years, calculate $t_m$, the time until a merger between the two neutron stars, under the assumptions that the expression from part (b) is always true and that the merger occurs when $R = 0$ since the radii of the neutron stars are negligible compared to the size of the orbit. Hint: $\int_a^b x^\beta\,dx = \frac{1}{\beta+1}\left(b^{\beta+1}-a^{\beta+1}\right)$.

## Solution
(a) Write $L_{GW} = \frac25 G^\alpha (cR)^\beta M^\gamma$. Matching the dimensions of power gives $1 = -\alpha+\gamma$, $2 = 3\alpha+2\beta$ and $-3 = -2\alpha-\beta$, so $\alpha = 4$, $\beta = -5$, $\gamma = 5$:

$$
L_{GW} = \frac{2G^4M^5}{5c^5R^5}
$$

(b) The energy of the orbit, with separation $2R$, is $E = -\frac{GM^2}{4R}$. Setting $L_{GW} = -\frac{dE}{dt} = -\frac{GM^2}{4R^2}\frac{dR}{dt}$ gives

$$
\frac{dR}{dt} = -\frac{8G^3M^3}{5R^3c^5}
$$

(c) Kepler's third law, $G(2M)P^2 = 4\pi^2(2R)^3$, gives

$$
M = \frac{16\pi^2R^3}{GP^2} = 1.50\,M_\odot
$$

(d)

$$
\frac{dR/dt}{R/P} = -\frac{8G^3M^3P}{5R^4c^5}\approx -1.1\times10^{-18}
$$

This is the fractional change of the radius in one orbit. It is much smaller than 1 in magnitude, so the orbit is very nearly circular (the negative sign means it is shrinking).

(e) Separating variables and integrating from $R$ to 0,

$$
t_m = \frac{5c^5R^4}{32G^3M^3}\approx 7.6\times10^{24}\ \mathrm{s}\approx 2.4\times10^{17}\ \mathrm{yr}
$$

This is far longer than the age of the universe, so neutron stars observed to merge must have started much closer together.
