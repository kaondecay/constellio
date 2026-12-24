---
id: usaaao-25-nao-p-02
title: Limiting magnitude of the eye as a camera
contest: USAAAO
year: 2025
round: NAO
topics: [Optics and Detectors, Magnitudes]
difficulty: 3
answer: limiting magnitude about $7.7$
numericAnswer: 7.62
numericUnit: mag
numericToleranceAbs: 0.2
---
## Problem
Derive the limiting magnitude for naked-eye visibility of a star in a dark-sky environment, by considering an analogy to a CCD camera. Assume that the dominant noise source is $\sqrt{n}$ photon shot noise, and "visibility" requires a signal-to-noise ratio (SNR) greater than 1.

You'll need the following information. The dark-adapted human pupil dilates to an aperture of 6 mm. The quantum efficiency of the rod cells used for night vision is around 5% (averaged across the full visible spectrum), and the effective "exposure time" is roughly 30 ms. For a convenient magnitude reference, the intensity of sunlight within the visible spectrum is $5\times10^2\ \mathrm{W/m^2}$, and the apparent magnitude of the Sun is $-26.7$.

Feel free to approximate all the visible photons as having wavelength $\lambda = 500$ nm, for the purpose of calculating the photon energy. This is near the peak sensitivity for human night vision.

## Solution
The full signal-to-noise expression for a CCD is

$$
\mathrm{SNR} = \frac{IQt}{\sqrt{IQt + N_dt + N_r^2}}
$$

where $I$ is the photon arrival rate, $Q$ the quantum efficiency, $t$ the integration time, and $N_d$, $N_r$ the dark current and read noise. Keeping only shot noise, $\mathrm{SNR} = \sqrt{IQt}$. With $Q = 0.05$ and $t = 0.03$ s, $\mathrm{SNR} = 1$ needs $I = 6.7\times10^2$ photons/s, a power of $Ihc/\lambda = 2.6\times10^{-16}$ W entering the pupil. The corresponding flux is

$$
F_{lim} = \frac{2.6\times10^{-16}}{\pi(3\ \mathrm{mm})^2} = 9\times10^{-12}\ \mathrm{W/m^2}
$$

and with the Sun as reference,

$$
m_{lim} = -26.7 - 2.5\log_{10}\frac{9\times10^{-12}}{5\times10^2}\approx 7.7
$$

In reality the limit under pristine skies is about 6 to 7.
