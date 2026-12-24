---
id: ioaajr-26-09
title: Expanding Photosphere of SN 1987A
contest: IOAA-jr
year: 2026
round: Theory
topics: [Supernovae, Spectroscopy, Doppler Effect, Distance Scale]
difficulty: 3
answer: $v_t = [8577, 5724, 3644, 2819, 2444] \text{ km/s}$; $\psi(\theta, v_{t}) = \frac{\theta}{v_{t}}$; $D \approx 48.0 \text{ kpc}$, $t_{0} \approx 1.00 \text{ d}$
numericParts: [{"label": {"en": "(a) $v_t$ at $t = 5.8$ d", "ro": "(a) $v_t$ la $t = 5.8$ d"}, "value": 8577, "unit": "km/s", "tolerance": 0.02}, {"label": {"en": "(a) $v_t$ at $t = 11.7$ d", "ro": "(a) $v_t$ la $t = 11.7$ d"}, "value": 5724, "unit": "km/s", "tolerance": 0.02}, {"label": {"en": "(a) $v_t$ at $t = 21.4$ d", "ro": "(a) $v_t$ la $t = 21.4$ d"}, "value": 3644, "unit": "km/s", "tolerance": 0.02}, {"label": {"en": "(a) $v_t$ at $t = 32.4$ d", "ro": "(a) $v_t$ la $t = 32.4$ d"}, "value": 2819, "unit": "km/s", "tolerance": 0.02}, {"label": {"en": "(a) $v_t$ at $t = 42.5$ d", "ro": "(a) $v_t$ la $t = 42.5$ d"}, "value": 2444, "unit": "km/s", "tolerance": 0.02}, {"label": {"en": "(c) Distance $D$, from the line", "ro": "(c) Distanța $D$, din dreaptă"}, "value": 48, "unit": "kpc", "tolerance": 0.03}, {"label": {"en": "(c) $t_0$, from the line", "ro": "(c) $t_0$, din dreaptă"}, "value": 1, "unit": "d", "range": [0.2, 1.7]}]
---

## Problem

SN 1987A was a Type II supernova in the Large Magellanic Cloud (LMC). Its progenitor (the original star before it exploded) was the compact blue supergiant named Sanduleak $-69^{\circ}202$. A neutrino burst from SN 1987A, produced during stellar core collapse, reached the Earth roughly two to three hours before the supernova became optically visible. Some of the neutrino energy is transferred to the surrounding material and helps drive the explosion, which begins shortly afterward. Let $t=0$ denote the time of the neutrino burst.

The expanding-photosphere method (EPM), developed by Robert Kirshner and John Kwan in 1974, measures distances to Type II supernovae by comparing the physical and angular radii of the ejecta's photosphere. Assume that:
- The photosphere is spherical;
- Each ejecta layer moves radially outward at a constant speed;
- Inner ejecta layers expand more slowly than outer layers;
- The layer containing the photosphere at time $t$ expands at speed $v_{t}$;
- The progenitor's radius is negligible.

![first-image](/problems/ioaajr-26-09-pb-1.png)

As the ejecta expand, their density decreases and each layer cools, causing hydrogen to recombine. The decreasing density and free-electron fraction reduce the optical depth, so the outer layers become transparent and radiation escapes from progressively deeper, slower-moving layers. Thus, the photosphere recedes to a layer closer to the core, as the ejecta expand, even though the photosphere's radius may still increase.

Near-infrared JHK photometry was used to infer the angular radius $\theta$ of the layer containing the photosphere. The wavelengths $\lambda_{1}$ and $\lambda_{2}$ of two Fe II absorption lines, with laboratory-frame wavelengths $\lambda_{1}^{lab}=5169.0\text{ \AA}$ and $\lambda_{2}^{lab}=5018.4\text{ \AA}$, were measured.

| $t$ (d) | $\lambda_{1}$ ($\text{\AA}$) | $\lambda_{2}$ ($\text{\AA}$) | $\theta$ (mas) |
| :---: | :---: | :---: | :---: |
| 5.8 | 5028.4 | 4877.3 | 0.560 |
| 11.7 | 5076.6 | 4926.0 | 0.680 |
| 21.4 | 5112.6 | 4960.7 | 0.896 |
| 32.4 | 5125.4 | 4975.9 | 1.074 |
| 42.5 | 5130.3 | 4983.7 | 1.217 |

The LMC is moving away from the Sun at a line-of-sight speed of $v_{LMC}=285\text{ km/s}$. Assume that the progenitor of SN 1987A has negligible line-of-sight motion relative to the LMC, and ignore the motion of the Earth around the Sun.

(a) Determine the expansion speed of the layer containing the photosphere from each FeII line. At each epoch, estimate $v_{t}$ by averaging the two calculated speeds.

(b) Let $t_{0}$ be the time when the explosion started, and let $D$ be the distance from the observer to SN 1987A. Neglecting the progenitor radius, suppose that the observation time $t$, angular radius $\theta$, and the speed $v_{t}$ of the layer containing the photosphere satisfy
$$t=D~\psi(\theta,v_{t})+t_{0},$$
for some function $\psi(\theta,v_{t})$. Express $\psi(\theta,v_{t})$ in terms of $\theta$ and $v_{t}$.

(c) Plot $t$ against $\psi(\theta,v_{t})$ using Table 9.2 and the $v_{t}$ values from part (a). Draw a straight line to estimate $D$ (in kpc) and $t_{0}$ (in d).

## Hint

## Solution

(a) Let $u^{obs}$ be the line-of-sight velocity inferred in the observer's frame with the following sign convention:
- $u^{obs}>0$ if SN 1987A moves away from the observer;
- $u^{obs}<0$ if SN 1987A moves towards the observer.

Then, using the nonrelativistic Doppler approximation,
$$\frac{u^{obs}}{c}\approx\frac{\lambda^{obs}-\lambda^{lab}}{\lambda^{lab}}$$
where $\lambda^{obs}$ is the observed wavelength corresponding to the spectral line of laboratory wavelength $\lambda^{lab}$.

The observed velocity combines the recession of the LMC with the approaching velocity of the absorbing ejecta. If $v_{line}$ is the speed of the absorbing ejecta, then
$$u^{obs}=v_{LMC}-v_{line}$$
Hence, for either Fe II line,
$$v_{line}=\left(\frac{\lambda^{lab}-\lambda^{obs}}{\lambda^{lab}}\right)c+v_{LMC}.$$
The resulting velocities are given below.

| $t$ (d) | $v_{5169.0\text{\AA}}$ (km/s) | $v_{5018.4\text{\AA}}$ (km/s) | $v_{t}$ (km/s) |
| :---: | :---: | :---: | :---: |
| 5.8 | 8440 | 8714 | 8577 |
| 11.7 | 5644 | 5805 | 5724 |
| 21.4 | 3556 | 3732 | 3644 |
| 32.4 | 2814 | 2824 | 2819 |
| 42.5 | 2530 | 2358 | 2444 |

(b) The physical radius $R(t)$ is given by $R(t)=v_{t}(t-t_{0})$. Since $\theta=\frac{R(t)}{D}$, we obtain
$$t=D\frac{\theta}{v_{t}}+t_{0}.$$
In other words, $\psi(\theta,v_{t})=\frac{\theta}{v_{t}}$.

(c) From part (b), $t=D~\psi(\theta,v_{t})+t_{0}$ where $\psi(\theta,v_{t})=\frac{\theta}{v_{t}}$. Note that
$$\frac{\psi(\theta,v_{t})}{1\text{ d/kpc}}=\frac{\left(\frac{1\text{ kpc}}{1\text{ km}}\right)}{\left(\frac{1\text{ rad}}{1\text{ mas}}\right)\left(\frac{1\text{ d}}{1\text{ s}}\right)}\frac{\left(\frac{\theta}{1\text{ mas}}\right)}{\left(\frac{v_{t}}{1\text{ km/s}}\right)}$$
$$=\frac{3.08567758\times10^{16}}{\left(\frac{180}{\pi}\cdot60\cdot60\cdot1000\right)(24\cdot60\cdot60)}\frac{\left(\frac{\theta}{1\text{ mas}}\right)}{\left(\frac{v_{t}}{1\text{ km/s}}\right)}$$
$$\approx1731.46\frac{\left(\frac{\theta}{1\text{ mas}}\right)}{\left(\frac{v_{t}}{1\text{ km/s}}\right)}=1731.46\frac{\psi(\theta,v_{t})}{1\text{ mas}\cdot\text{s/km}}.$$

We create the data table below.

| $t$ (d) | $\theta$ (mas) | $v_{t}$ (km/s) | $\psi(\theta,v_{t})$ ($\text{mas}\cdot\text{s/km}$) | $\psi(\theta,v_{t})$ (d/kpc) |
| :---: | :---: | :---: | :---: | :---: |
| 5.8 | 0.560 | 8577 | $6.529\times10^{-5}$ | 0.1130 |
| 11.7 | 0.680 | 5724 | $1.188\times10^{-4}$ | 0.2057 |
| 21.4 | 0.896 | 3644 | $2.459\times10^{-4}$ | 0.4257 |
| 32.4 | 1.074 | 2819 | $3.810\times10^{-4}$ | 0.6597 |
| 42.5 | 1.217 | 2444 | $4.980\times10^{-4}$ | 0.8622 |

![first-image](/problems/ioaajr-26-09-sol-1.png)

A linear least-squares fit gives
$$t\approx(48.01\text{ kpc})\left(\frac{\psi(\theta,v_{t})}{1\text{ d/kpc}}\right)+(1.00\text{ d}).$$
Comparing this with $t=D~\psi(\theta,v_{t})+t_{0}$, the slope and vertical intercept give
$$D\approx48.0\text{ kpc}\text{ and }t_{0}\approx1.00\text{ d}$$
Thus, the EPM diagram gives a distance of approximately 48 kpc and an explosion time approximately 1.0 d after the neutrino burst. These are the values obtained from the simplified EPM relation. In reality, the explosion began almost immediately after the neutrino burst.
