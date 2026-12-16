---
id: ioaajr-26-01
title: Contrast Threshold for Observation
contest: IOAA-jr
year: 2026
round: Theory
topics: [Photometry, Galaxies]
difficulty: 1
answer: $R_{lim} = 2.9 \text{ kpc}$
---

## Problem

The surface brightness of a nearby face-on spiral galaxy follows the profile
$$I(R)=I_{0}e^{-R/h},$$
where $R$ is the distance from the galaxy center, $I_{0}$ is the intensity at the center of the galaxy, and $h=2.0$ kpc is the disk scale length. Its central V-band surface brightness is $\mu_{0}=21.0~\text{mag/arcsec}^{2}$.
The mean night-sky background has a V-band surface brightness of $\mu_{sky}=21.8~\text{mag/arcsec}^{2}$.
Assume that the faintest observable intensity $(I_{lim})$ satisfies the following simplified contrast threshold condition:
$$\frac{I_{lim}}{I_{sky}}\ge C_{thr};$$
where $C_{thr}=0.50$ is the surface brightness contrast threshold. Find the limiting radius $R_{lim}$ in kpc.

## Hint

## Solution

Writing the surface brightness in terms of magnitude, we obtain
$$\mu(R)-\mu_{0}=-2.5~\log_{10}\left(\frac{I(R)}{I_{0}}\right)=-2.5~\log_{10}(e^{-R/h}).$$
As $\log_{10}(e^{-R/h})=-(R/h)\log_{10}e$, so
$$\mu(R)=\mu_{0}+2.5(\log_{10}e)\frac{R}{h}=\mu_{0}+1.086\frac{R}{h}$$
The disk is at threshold when $I_{lim}=C_{thr}I_{sky}$. So
$$\mu(R_{lim})-\mu_{sky}=-2.5~\log_{10}\left(\frac{I_{lim}}{I_{sky}}\right)=-2.5~\log_{10}(C_{thr}).$$
From that is,
$$\mu(R_{lim})=\mu_{sky}-2.5~\log_{10}(C_{thr})=21.8-2.5~\log_{10}(0.50)=22.55~\text{mag/arcsec}^{2}.$$
$$\mu(R)=\mu_{0}+1.086\frac{R}{h}.$$
$$R_{lim}=\frac{h(\mu(R_{lim})-\mu_{0})}{1.086}=\frac{(2.0~\text{kpc})\times(22.55-21.0)}{1.086}=2.9~\text{kpc}$$
