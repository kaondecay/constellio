---
id: usaaao-18-nao-p-12
title: Orbit and density of WASP-14b
contest: USAAAO
year: 2018
round: NAO
topics: [Exoplanets, Data analysis]
difficulty: 4
answer: a) $a \approx 5.35\times10^{9}$ m $= 0.0357$ AU, b) $\rho \approx 4.8\times10^{3}$ kg m$^{-3}$, c) $e \approx 0.096$
numericParts: [{"label": {"en": "(a) Semi-major axis", "ro": "(a) Semiaxa mare"}, "value": 0.0357, "unit": "AU", "tolerance": 0.02}, {"label": {"en": "(b) Density of WASP-14b, from the values marked on the plots", "ro": "(b) Densitatea lui WASP-14b, din valorile marcate pe grafice"}, "value": 4850, "unit": "\\text{kg/m}^3", "tolerance": 0.06}, {"label": {"en": "(c) Eccentricity", "ro": "(c) Excentricitatea"}, "value": 0.096, "toleranceAbs": 0.008}]
---

## Problem
In 2008, while observing WASP-14, a main sequence star of mass $1.211\,M_\odot$ and radius $1.306\,R_\odot$, an exoplanet called WASP-14b was discovered via the transit method. Photometry and radial velocity data are shown in the figures. Transits occur once every $2.243753$ days. The radial velocity of the center of mass of WASP-14 and its planet is $-4.99$ km/s. Fitting of the radial velocity curve indicates that the argument of periastron of the orbit of WASP-14b is $254.9^\circ$.

![Transit light curve of WASP-14b in differential magnitude against transit phase](/problems/usaaao-18-nao-p-12-transit.png)

![Radial velocity curve of WASP-14 against transit phase](/problems/usaaao-18-nao-p-12-rv.png)

(a) Determine the length of the semi-major axis of the orbit of WASP-14b.

(b) Determine the density of WASP-14b.

(c) Determine the eccentricity of the orbit of WASP-14b.

## Solution
**(a)** Neglecting the planet's mass and the star's orbit,
$$a_p = \left(\frac{GM_\star}{4\pi^2}P^2\right)^{1/3} = 5.348\times10^{9}\text{ m} = 0.0357\text{ AU}$$

**(b)** Assume a nearly circular orbit, and $i \approx 90^\circ$ since the planet transits. The star's velocity amplitude is
$$v_\star = \frac{(-4.02) - (-6.01)}{2} = 0.995\text{ km/s}$$
With $v_p = 2\pi a_p/P$ and $M_\star v_\star = M_p v_p$:
$$M_p = \frac{M_\star v_\star}{v_p} = 1.38\times10^{28}\text{ kg}$$
The transit depth $\Delta m = 0.0102$ gives the flux drop
$$\Delta F = 1 - 10^{-\Delta m/2.5} = 0.0093$$
so $R_p = R_\star\sqrt{\Delta F} = 8.79\times10^{7}$ m. The density is
$$\rho = \frac{3M_p}{4\pi R_p^3} \approx 4.8\times10^{3}\text{ kg m}^{-3}$$
(the official solution quotes $4844$ kg m$^{-3}$; the difference is rounding).

**(c)** With true anomaly $\theta$, argument of periastron $\omega$ and $i = 90^\circ$, the line-of-sight coordinate is $z = r\sin(\theta+\omega)$. Using the orbit equation $r = a(1-e^2)/(1+e\cos\theta)$ and Kepler's second law, its time derivative is
$$\dot z = \frac{2\pi a}{P\sqrt{1-e^2}}\left[e\cos\omega + \cos(\theta+\omega)\right]$$
The extreme velocities, measured relative to the center of mass, occur at $\cos(\theta+\omega) = \pm1$. Adding and subtracting them,
$$e\cos\omega = \frac{\dot z_{max} + \dot z_{min}}{\dot z_{max} - \dot z_{min}}$$
With $\dot z_{max} = 0.97$ km/s, $\dot z_{min} = -1.02$ km/s and $\cos\omega = -0.2605$:
$$e \approx 0.096$$
