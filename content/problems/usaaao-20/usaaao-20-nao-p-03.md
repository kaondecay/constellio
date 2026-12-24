---
id: usaaao-20-nao-p-03
title: Lyman-break galaxies in the V band
contest: USAAAO
year: 2020
round: NAO
topics: [Cosmology, Spectroscopy]
difficulty: 3
answer: a) $z \approx 4.50$ to $5.58$, b) $v \approx 281000$ to $286000$ km/s, $d \approx 4010$ to $4090$ Mpc
numericParts: [{"label": {"en": "(a) Lowest redshift", "ro": "(a) Deplasarea spre roșu minimă"}, "value": 4.5, "toleranceAbs": 0.03}, {"label": {"en": "(a) Highest redshift", "ro": "(a) Deplasarea spre roșu maximă"}, "value": 5.58, "toleranceAbs": 0.03}, {"label": {"en": "(b) Lowest velocity (relativistic Doppler formula)", "ro": "(b) Viteza minimă (formula Doppler relativistă)"}, "value": 280600, "unit": "km/s", "tolerance": 0.005}, {"label": {"en": "(b) Highest velocity (relativistic Doppler formula)", "ro": "(b) Viteza maximă (formula Doppler relativistă)"}, "value": 286300, "unit": "km/s", "tolerance": 0.005}, {"label": {"en": "(b) Smallest distance, $v/H_0$ with $H_0 = 70$ km/s/Mpc", "ro": "(b) Distanța minimă, $v/H_0$ cu $H_0 = 70$ km/s/Mpc"}, "value": 4009, "unit": "Mpc", "tolerance": 0.007}, {"label": {"en": "(b) Largest distance, $v/H_0$ with $H_0 = 70$ km/s/Mpc", "ro": "(b) Distanța maximă, $v/H_0$ cu $H_0 = 70$ km/s/Mpc"}, "value": 4090, "unit": "Mpc", "tolerance": 0.007}]
---

## Problem
The Lyman-break galaxy selection technique makes use of the fact that any light from galaxies with wavelength shorter than the Lyman limit (the shortest wavelength in the Lyman series) is essentially totally absorbed by neutral gas surrounding the galaxies. The ionization energy of hydrogen is 13.6 eV. Suppose that we are observing galaxies in the V band, whose effective midpoint is 551 nm and bandwidth is 99 nm.

(a) At what range of redshifts would we begin to see galaxies "disappear" (break) from images in the V band?

(b) What range of recessional velocities (km/s) and distances (Mpc) does this correspond to? Assume only Hubble expansion contributes to the radial velocity and redshift.

## Solution
**(a)** The Lyman limit is $\lambda_L = hc/13.6\text{ eV} = 91.2$ nm. The V band runs from $501.5$ to $600.5$ nm, so with $z = \lambda/\lambda_L - 1$ the break crosses the band for
$$z = 4.50 \text{ to } 5.58$$

**(b)** The official solution uses the relativistic Doppler relation
$$v = \frac{(1+z)^2-1}{(1+z)^2+1}\,c$$
giving $v = 281{,}000$ to $286{,}000$ km/s. Hubble's law with $H_0 = 70$ km s$^{-1}$ Mpc$^{-1}$ (a value the exam question does not state) then gives distances of $4010$ to $4090$ Mpc.

This is the intended simplified treatment. At such high redshift a proper cosmological distance calculation gives different values.
