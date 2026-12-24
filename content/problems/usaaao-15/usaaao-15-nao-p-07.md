---
id: usaaao-15-nao-p-07
title: CMB temperature as a function of redshift
contest: USAAAO
year: 2015
round: NAO
topics: [Cosmology, Radiation]
difficulty: 2
answer: $T(z) = T_0(1+z)$, $T(10) \approx 30$ K
numericParts: [{"label": {"en": "CMB temperature at $z = 10$", "ro": "Temperatura CMB la $z = 10$"}, "value": 30.03, "unit": "K", "tolerance": 0.03}]
---
## Problem
Assuming that the cosmic microwave background radiation has the spectrum of a blackbody throughout the evolution of the universe, determine how its temperature changes with redshift. In particular, find the temperature of the CMB at the epoch $z \approx 10$, knowing that the current temperature of the CMB is 2.73 K.

## Solution
By Wien's law the peak wavelength is $\lambda = b/T$. A wavelength observed today was shorter by a factor $1+z$ at redshift $z$:

$$\lambda_{em} = \frac{\lambda_{obs}}{1+z}$$

The spectrum remains a blackbody, so

$$T(z) = \frac{b}{\lambda_{em}} = T_0(1+z)$$

Today's peak is at 1.06 mm. At $z = 10$, $T = 2.73\times 11 \approx 30.0$ K.
