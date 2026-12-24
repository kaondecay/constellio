---
id: ioaajr-25-01
title: Binary System
contest: IOAA Jr.
year: 2025
round: Theory
topics: [Stellar physics, Binaries and Variables, Radiation]
difficulty: 3
answer: a) \Delta M \approx 0.60, b) M_A = 1.10, M_B = 0.49
numericParts: [{"label": "a) $\\Delta M = M_A - M_B$", "value": 0.603, "unit": "mag", "toleranceAbs": 0.03}, {"label": "b) $M_A$", "value": 1.096, "unit": "mag", "toleranceAbs": 0.04}, {"label": "b) $M_B$", "value": 0.492, "unit": "mag", "toleranceAbs": 0.04}]
---

## Problem

Two stars A and B, that form a non-eclipsing binary system, have peaks of their blackbody radiation spectra at 650 nm and 400 nm, respectively. We also know that the radius of star A is twice the radius of star B.

a) Compute the difference between the absolute magnitudes of the stars A and B.
b) If the combined absolute magnitude of the binary system is 0.00, find the absolute magnitude of each star.

## Hint



## Solution

**(a)**
From Wien's law, we have $b = T \cdot \lambda$, where $b$ is Wien's constant, $T$ is the surface temperature of the star, and $\lambda$ is the wavelength corresponding to the maximum peak of radiation. Hence:
$$ b = T_A \cdot \lambda_A = T_B \cdot \lambda_B \implies \frac{T_A}{T_B} = \frac{\lambda_B}{\lambda_A} $$

The luminosity of a star is given by the Stefan-Boltzmann formula:
$$ L = 4\pi R^2 \sigma T^4 $$
Taking the ratio for stars A and B:
$$ \frac{L_A}{L_B} = \frac{4\pi R_A^2 \sigma T_A^4}{4\pi R_B^2 \sigma T_B^4} = \left(\frac{R_A}{R_B}\right)^2 \left(\frac{T_A}{T_B}\right)^4 = \left(\frac{R_A}{R_B}\right)^2 \left(\frac{\lambda_B}{\lambda_A}\right)^4 $$
Substituting the given values ($R_A = 2R_B$, $\lambda_A = 650 \text{ nm}$, $\lambda_B = 400 \text{ nm}$):
$$ \frac{L_A}{L_B} = (2)^2 \left(\frac{400}{650}\right)^4 \approx 0.57 $$

Using the luminosity-absolute magnitude relationship:
$$ \Delta M = M_A - M_B = -\frac{1}{0.4} \log_{10}\left(\frac{L_A}{L_B}\right) = -\frac{1}{0.4} \log_{10}(0.57) \approx 0.60 $$

**(b)**
Let $L = L_A + L_B$ be the total luminosity of the binary system and $M = 0$ be the absolute magnitude of the system. Comparing with the Sun:
$$ \frac{L}{L_\odot} = 10^{0.4(M_\odot - M)} $$
$$ \frac{L}{L_\odot} = \frac{L_A + L_B}{L_\odot} = \frac{L_A}{L_\odot} + \frac{L_B}{L_\odot} = 10^{0.4(M_\odot - M_A)} + 10^{0.4(M_\odot - M_B)} $$
Using algebraic rearrangement and substituting $\Delta M = 0.61$:
$$ M_B = M + \frac{1}{0.4} \log_{10}(10^{-0.4\Delta M} + 1) \approx 0 + \frac{1}{0.4} \log_{10}(10^{-0.4 \times 0.61} + 1) \approx 0.49 $$
$$ M_A = M_B + \Delta M = 0.49 + 0.61 = 1.10 $$
