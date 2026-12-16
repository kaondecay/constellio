---
id: usaaao-15-nao-p-14
title: A spectroscopic eclipsing binary with a hidden companion
contest: USAAAO
year: 2015
round: NAO
topics: [Binaries and Variables, Spectroscopy, Black Holes]
difficulty: 5
answer: a) $R_1/R_2 = 13.7$, $L_1/L_2 \approx 934$, d) $d \approx 5.2$ pc, f) a companion of about $16\,M_\odot$, probably a black hole
---
## Problem
Astronomers use an 8-meter telescope to observe a star with an apparent flux of $3.068\times10^{-9}\ \mathrm{W/m^2}$. A spectral analysis reveals a blackbody spectrum with two apparent peaks, one at 690.5 nm and the other at 461.8 nm. Sustained spectroscopic observations of the hydrogen alpha line (rest wavelength 656.3 nm) results in the following plot, in which two periodic variations have been identified and marked. Note: the x-axis is in days, and the y-axis is in nanometers.

![H-alpha wavelength of both stars against time](/problems/usaaao-15-nao-p-14-spectroscopy.png)

Precision photometry of the system shows what appears to be an eclipsing binary light curve. The primary transit lasts 4 hours 46 minutes total. Maximum transit depth lasts for 4 hours 7 minutes.

(a) Calculate the ratio of the radii and the ratio of the luminosities of the two stars in the system.

(b) Calculate the semi-major axis and mass of each star.

(c) Calculate the actual luminosity and radius of each star.

(d) How far away is the system? The Solar flux at Earth is $1366\ \mathrm{W/m^2}$.

(e) What is the angular size of the stars' orbit? Can the telescope distinguish the two stars? What is the minimum separation the telescope can distinguish at the distance of this system? Assume the telescope observes at a wavelength of 550 nm.

(f) Does the available data indicate any other objects in the system? If so, provide mass, semi-major axis, and a likely type. Justify your identification.

## Solution
(a) The whole eclipse lasts $2(R_1+R_2)/v$ and the flat part $2(R_1-R_2)/v$, so

$$\frac{R_1}{R_2} = \frac{286+247}{286-247} = 13.67$$

Wien's law gives $T_1 = 6275$ K and $T_2 = 4197$ K (the larger, more massive star being the hotter), so

$$\frac{L_1}{L_2} = \left(\frac{R_1}{R_2}\right)^2\left(\frac{T_1}{T_2}\right)^4 = 934$$

(b) The short-period variation has $P \approx 11.3$ days. (The official solution quotes 5.7 days, but its masses correspond to 11.3 days.) The velocity semi-amplitudes follow from $v/c = \Delta\lambda/\lambda$, and $a = vP/2\pi$ gives $a_1 = 0.045$ AU and $a_2 = 0.077$ AU. Kepler's third law gives a total mass of $1.90\,M_\odot$, and $M_1a_1 = M_2a_2$ gives $M_1 = 1.20\,M_\odot$ and $M_2 = 0.70\,M_\odot$.

(c) The relative orbital speed with the eclipse durations gives $R_1 = 1.35\,R_\odot$ and $R_2 = 0.099\,R_\odot$. Then from Stefan-Boltzmann $L_1 = 2.54\,L_\odot$ and $L_2 = 0.0027\,L_\odot$.

(d) Comparing with the solar flux at 1 AU,

$$d = \sqrt{\frac{2.543\times1366}{3.068\times10^{-9}}}\text{ AU} = 1.06\times10^6\text{ AU} \approx 5.2\text{ pc}$$

(The official solution gives 5.94 pc.)

(e) The separation of 0.122 AU subtends $0.024''$. The diffraction limit is

$$\theta = 1.22\,\frac{550\times10^{-9}}{8} = 0.017''$$

so the stars can just be distinguished (ignoring the atmosphere). The smallest resolvable separation at this distance is about 0.09 AU. (With its larger distance the official solution gets $0.021''$ and 0.10 AU.)

(f) Yes. The mean wavelength of both stars oscillates with a period of about 214 days and an amplitude of about 83 km/s, so the binary as a whole orbits a third body. The radius of the binary's orbit is $vP/2\pi \approx 1.62$ AU. Kepler's third law together with $M_{bin}a_{bin} = M_c a_c$ gives $M_c \approx 16\,M_\odot$ and $a_c \approx 0.19$ AU. Such a massive object with no visible light is most likely a stellar-mass black hole.
