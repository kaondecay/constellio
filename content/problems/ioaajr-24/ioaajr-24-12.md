---

id: ioaajr-24-12

title: Blackbody Radiation and Angular Size of an Interstellar Dust Cloud

contest: IOAA-jr

year: 2024

round: Theory

topics: [Stellar physics, Radiation, Instruments]

difficulty: 4

answer: $\lambda_{\max} = 57.96\text{ }\mu\text{m}$; $r_{\text{cloud}} = 120\text{ pc} \approx 5.3 \times 10^{9} R_{\odot}$ (official key: $120 R_{\odot}$, a slip in the unit); $\theta = 0.580''$; $D_{\text{tele}} = 25.4\text{ m}$
numericParts: [{"label": {"en": "1. $\\lambda_{\\max}$ (emitted)", "ro": "1. $\\lambda_{\\max}$ (emisă)"}, "value": 57.96, "unit": "\\mu\\text{m}", "tolerance": 0.02}, {"label": {"en": "2. Radius of the dust cloud", "ro": "2. Raza norului de praf"}, "value": 120.4, "unit": "pc"}, {"label": {"en": "3. $\\theta$, as radius of the cloud over its distance, for $H_0 = 70\\ \\text{km s}^{-1}\\,\\text{Mpc}^{-1}$", "ro": "3. $\\theta$, ca raport între raza norului și distanța lui, pentru $H_0 = 70\\ \\text{km s}^{-1}\\,\\text{Mpc}^{-1}$"}, "value": 0.58, "unit": "''"}, {"label": {"en": "4. Minimum aperture for the $\\theta$ of part 3 (Rayleigh criterion)", "ro": "4. Apertura minimă pentru $\\theta$ de la punctul 3 (criteriul Rayleigh)"}, "value": 25.4, "unit": "m"}]

---



## Problem



Interstellar dust is heated up by hot ionizing radiation from young blue stars. They then re-emit the UV light. A dust cloud in a dusty galaxy was recently studied by a researcher. Make the simplifying approximation that you can treat the dust cloud as a blackbody. Help him to answer the following questions:

1. Find the wavelength where the dust emission peaks ($\lambda_{\max}$) if it has a temperature of $T=50\text{ K}$.
2. The researcher determines that the dust has a total luminosity $L_{\text{dust}}=1.6\times10^{11}L_{\odot}$. Estimate the size of the dust cloud, assuming a spherical distribution.
3. If the cosmological redshift of the galaxy ($z$) is 0.01, estimate the angular size ($\theta$) of the dust cloud.
4. What aperture telescope is minimally needed if we want to resolve the dust cloud?



## Hint







## Solution



1. Using Wien's displacement law $\lambda_{\max}T=2.898\times10^{-3}\text{ m K}$:

$$\lambda_{\max}=\frac{2.898\times10^{-3}}{50}=57.96\times10^{-6}\text{ m}=57.96\text{ }\mu\text{m}$$

2. Using Stefan-Boltzmann Law and comparing to the Sun:

$$R_{\text{dust}}=R_{\odot}\sqrt{\frac{L_{\text{dust}}}{L_{\odot}}\left(\frac{T_{\odot}}{T_{\text{dust}}}\right)^{4}}$$

$$R_{\text{dust}}=R_{\odot}\sqrt{(1.6\times10^{11})\left(\frac{5778}{50}\right)^{4}}\approx5.34\times10^{9} R_{\odot}\approx120\text{ pc}$$

**Note:** The official solution writes this result as $120 R_{\odot}$, but its own formula gives $5.34\times10^{9} R_{\odot}$, which is $120\text{ pc}$. Its angle and aperture below follow from $120\text{ pc}$. The answer box checks the radius in parsecs.

3. Distance to the cloud using Hubble's law $d_{\text{dust}}=\frac{cz}{H_{0}}$:

$$d_{\text{dust}}=\frac{0.01\times2.998\times10^{5}}{70}\text{ Mpc}=42.83\text{ Mpc}$$

Angular size:

$$\theta=\frac{R_{\text{dust}}}{d_{\text{dust}}}\text{ rad}=\frac{120\times 3.086\times10^{16}\text{ m}}{42.83\times3.086\times10^{22}\text{ m}}\text{ rad}=0.580^{\prime\prime}$$

4. Accounting for redshift, the observed peak wavelength is:

$$\lambda_{\max}^{\prime}=(1+z)\lambda_{\max}=(1+0.01)\times57.96\text{ }\mu\text{m}=58.54\text{ }\mu\text{m}$$

Using the Rayleigh criterion for minimum telescope diameter $D$:

$$D \ge 1.22\frac{\lambda_{\max}^{\prime}}{\theta}=1.22\times\frac{58.54\times10^{-6}\text{ m}}{0.580\times\frac{\pi}{180\times3600}\text{ rad}}=25.4\text{ m}$$

---
