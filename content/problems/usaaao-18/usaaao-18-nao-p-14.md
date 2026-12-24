---
id: usaaao-18-nao-p-14
title: Fusing all the hydrogen and helium in the universe
contest: USAAAO
year: 2018
round: NAO
topics: [Cosmology, Radiation]
difficulty: 4
answer: a) $T \approx 4.40$ K, b) $\lambda \approx 0.66$ mm (microwave), c) $t \approx 2.3\times10^{3}$ Gyr, far longer than the age of the universe
numericParts: [{"label": {"en": "(a) Temperature", "ro": "(a) Temperatura"}, "value": 4.4, "unit": "K", "tolerance": 0.02}, {"label": {"en": "(b) Peak wavelength", "ro": "(b) Lungimea de undă a maximului"}, "value": 0.659, "unit": "mm", "tolerance": 0.03}, {"label": {"en": "(c) Time needed", "ro": "(c) Timpul necesar"}, "value": 2290, "unit": "Gyr", "tolerance": 0.05}]
---

## Problem
Suppose that at some time in the very recent past all the hydrogen and helium in the universe (baryon density $\rho_b = 4.2\times10^{-31}$ g/cm$^3$, about $75\%$ hydrogen (1 baryon) by mass and $25\%$ helium (4 baryons) by mass) had been instantly fused into iron in stars, and the released energy thermalized into black body radiation. (The binding energy per nucleon of ${}^{56}_{26}$Fe is $8.8$ MeV and that of ${}^{4}_{2}$He is $7.1$ MeV.)

(a) Calculate the current temperature of this black body radiation.

(b) At what wavelength would the black body spectrum peak, and what region of the electromagnetic spectrum would this be?

(c) The mean bolometric luminosity per unit volume emitted by stars in the universe today is about $3\times10^{8}\,L_\odot$/Mpc$^3$. How long would it take stars at this rate to fuse all the hydrogen and helium in the universe? Compare to the present age of the universe.

## Solution
**(a)** The net reactions are $56\,{}^{1}$H $\to {}^{56}$Fe and $14\,{}^{4}$He $\to {}^{56}$Fe. They release $56\times8.8 = 492.8$ MeV and $56\times8.8 - 56\times7.1 = 95.2$ MeV per iron nucleus. With $n_H = 0.75\rho_b/m_H$ and $n_{He} = 0.25\rho_b/m_{He}$, the released energy density is
$$u = \frac{492.8\text{ MeV}}{56}n_H + \frac{95.2\text{ MeV}}{14}n_{He} = 2.83\times10^{-13}\text{ J m}^{-3}$$
Setting $u = aT^4$, with $a$ the radiation constant, gives $T = 4.40$ K.

**(b)** Wien's law:
$$\lambda = \frac{2.898\times10^{-3}}{4.40}\text{ m} = 6.59\times10^{-2}\text{ cm}$$
which is in the microwave region.

**(c)** $t = u/\ell$, where the luminosity density is $\ell = 3\times10^8\,L_\odot$/Mpc$^3 = 3.9\times10^{-33}$ W m$^{-3}$. This gives $t \approx 7.2\times10^{19}$ s, about $2300$ Gyr (the official solution quotes $7.11\times10^{19}$ s, $2250$ Gyr). This is much longer than the age of the universe, $13.7$ Gyr.
