---
id: usaaao-20-nao-p-06
title: Observing a massive binary with a small telescope
contest: USAAAO
year: 2020
round: NAO
topics: [Instruments, Binaries and Variables]
difficulty: 3
answer: a) $1.7^\circ$, b) $12.3$ mag, c) $5.16\times10^{-6}$ rad, d) $3.08\times10^{-9}$ rad, e) NO
numericParts: [{"label": {"en": "(a) Field of view of the telescope", "ro": "(a) Câmpul vizual al telescopului"}, "value": 1.73, "unit": "°", "range": [1.68, 1.84]}, {"label": {"en": "(b) Limiting magnitude", "ro": "(b) Magnitudinea limită"}, "value": 12.34, "unit": "mag", "toleranceAbs": 0.08}, {"label": {"en": "(c) Angular resolution", "ro": "(c) Rezoluția unghiulară"}, "value": 5.16e-6, "unit": "rad", "tolerance": 0.02}, {"label": {"en": "(d) Largest angular separation of the stars", "ro": "(d) Separarea unghiulară maximă a stelelor"}, "value": 3.08e-9, "unit": "rad", "tolerance": 0.02}]
---

## Problem
An astronomer used his f/5 telescope with a diameter of 130 mm to observe a binary system. He is using an eyepiece with a field of view of $45^\circ$ and a focal length of 25 mm. In this system, star A has a mass of 18.9 solar masses and an apparent magnitude in the V filter of 9.14. Star B has a mass of 16.2 solar masses and an apparent magnitude in the V filter of 9.60. The period of the system is 108 days, and the distance between the binary stars and the Solar System is 2.29 kpc. The binary system has an edge-on orbit relative to the Solar System.

(a) What is the field of view of the telescope?

(b) What is the limiting magnitude of the telescope?

(c) What is the angular resolution of the telescope?

(d) What is the angular separation between the stars?

(e) Is the astronomer able to observe both stars as distinct points in the telescope? Answer as YES or NO.

The limiting magnitude for the human eye is 6.0, and the diameter of the pupil is equal to 7.0 mm. Also consider that visible light has a wavelength of 550 nm.

## Solution
**(a)** The magnification is $m = f_{tel}/f_{eye} = (130\times5)/25 = 26$, so the true field is
$$\frac{45^\circ}{26} = 1.7^\circ$$

**(b)**
$$m_{lim} = 6.0 + 5\log_{10}\frac{130}{7} = 12.3$$
Both stars are brighter than this, so both can be detected.

**(c)**
$$\theta = \frac{1.22\lambda}{D} = \frac{1.22\times550\times10^{-9}}{0.130} = 5.16\times10^{-6}\text{ rad}$$

**(d)** Kepler's third law gives the separation:
$$a = \left[(18.9+16.2)\left(\tfrac{108}{365.25}\right)^2\right]^{1/3} = 1.45\text{ AU}$$
$$\alpha = \frac{a}{d} = \frac{1.45}{2290\times206265} = 3.08\times10^{-9}\text{ rad}$$

**(e)** NO. The separation is far smaller than the angular resolution, so the two stars appear as a single point.
