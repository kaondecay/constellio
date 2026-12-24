---
id: ioaajr-26-04
title: CMB Dipole
contest: IOAA-jr
year: 2026
round: Theory
topics: [Cosmology, Doppler Effect, Blackbody Radiation]
difficulty: 2
answer: $T(\theta) \approx T_{0}(1 - \beta\cos\theta)$; $v_{MW} = 620 \text{ km/s}$; $T_{min} \approx 2.99 \text{ K}$
numericParts: [{"label": "(b) $v_{MW}$", "value": 620, "unit": "km/s", "tolerance": 0.02}, {"label": {"en": "(c) $T_{\\min}$ (at least 3 significant digits)", "ro": "(c) $T_{\\min}$ (cel puțin 3 cifre semnificative)"}, "value": 2.991, "unit": "K", "toleranceAbs": 0.004}]
---

## Problem
![first-image](/problems/ioaajr-26-04-pb-1.png)
The Cosmic Microwave Background (CMB) is the relic thermal radiation from the early Universe. In the CMB rest frame, it has an effective blackbody temperature of $T_{0}=2.725~00~\text{K}$.

(a) Due to the observer's motion relative to the CMB rest frame, the observed temperature $T_{obs}$ is Doppler-shifted. Suppose the observer moves with speed $v$ relative to the CMB, and let $\theta$ be the angle between the observer's velocity and the photon propagation direction. The observed frequency is
$$f_{obs}(\theta)=\frac{f_{emitted}}{\gamma(1+\beta\cos\theta)},$$
where $\gamma=\frac{1}{\sqrt{1-\beta^{2}}}$ is the Lorentz factor and $\beta=\frac{v}{c}$. Assuming the CMB remains a blackbody in the moving frame, show that the observed CMB temperature can be approximated to the first order for $\beta\ll1$ by
$$T(\theta)\approx T_{0}(1-\beta\cos\theta)$$

(b) A space telescope orbiting the Earth measures a maximum CMB temperature of 2.728 36 K. Assume that, at the time of measurement, the Earth's orbital velocity around the Sun is $v_{\oplus}=30\text{ km/s}$, the Sun's orbital velocity around the Milky Way is $v_{\odot}=220\text{ km/s}$, and both motions are exactly opposite to the Milky Way's motion relative to the CMB. Neglecting the telescope's orbital motion about the Earth, estimate the Milky Way's velocity, $v_{MW}$, relative to the CMB rest frame in km/s.

(c) An observer at cosmic redshift $z=0.100$ moves with the same velocity, $v_{MW}$, relative to the CMB rest frame. The CMB radiation reaching us today has been redshifted by this value of $z$ relative to that observer's epoch. Estimate the minimum CMB temperature, $T_{min}$, measured by that observer.

## Hint

## Solution

(a) According to Wien's Law, we have
$$\lambda T=b\iff\frac{f_{obs}}{f_{emitted}}=\frac{T_{obs}}{T_{emitted}},$$
with $T_{obs}=T$ and $T_{emitted}=T_{0}$.
Replacing frequencies in Doppler shift formula by temperatures:
$$T(\theta)=\frac{T_{0}}{\gamma(1+\beta\cos(\theta))}\approx\frac{T_{0}}{1+\beta\cos(\theta)}\approx T_{0}(1-\beta\cos(\theta)),$$
where $\beta\ll1$, $\gamma\rightarrow1$ and binomial expansion is used.

(b) In this case, we have $\theta=\pi$, so $T_{max}=T_{0}(1+v/c)$. Thus,
$$v=c\left(\frac{T_{max}}{T_{0}}-1\right)=(2.99792\times10^{5}\text{ km/s})\left(\frac{2.72836\text{ K}-2.725~00\text{ K}}{2.725~00\text{ K}}\right)=370\text{ km/s}$$
Since the combined motions of the Earth and the Sun oppose the Milky Way's spatial motion,
$$v_{MW}=v+v_{\oplus}+v_{\odot}=(370+30+220)\text{ km/s}=620\text{ km/s}$$

(c) By the definition of $z$, we have
$$z=\frac{\lambda_{obs}-\lambda_{emitted}}{\lambda_{emitted}}.$$
Applying to Wien's Law gives:
$$T_{emitted}\lambda_{emitted}=T_{obs}\lambda_{obs}$$
$$T_{emitted}\lambda_{emitted}=T_{obs}(\lambda_{emitted}+z\lambda_{emitted}),$$
$$T_{emitted}=T_{obs}(1+z).$$
with $T_{emitted}=T_{z}$ and $T_{obs}=T_{0}$.
At $z=0.100$, $T_{z}=T_{0}(1+0.100)=2.998\text{ K}$. The minimum temperature measured is:
$$T_{min}=T_{z}\left(1-\frac{v_{MW}}{c}\right)=(2.998\text{ K})\left(1-\frac{620\text{ km/s}}{2.997~92\times10^{5}\text{ km/s}}\right)\approx2.99\text{ K}.$$
