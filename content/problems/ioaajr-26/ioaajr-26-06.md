---
id: ioaajr-26-06
title: A New Planet
contest: IOAA-jr
year: 2026
round: Theory
topics: [Solar System, Kepler's Laws, Photometry, Planetary Rings]
difficulty: 2
answer: $D = 50.6 \text{ AU}$; $M_{Odin} = 1.12 \times 10^{26} \text{ kg}$ (gas giant); $n = 4.17 \text{ particles/m}^{2}$
numericParts: [{"label": {"en": "(a) Distance of Odin from the Sun", "ro": "(a) Distanța lui Odin față de Soare"}, "value": 50.6, "unit": "AU", "tolerance": 0.03}, {"label": {"en": "(b) Mass of Odin", "ro": "(b) Masa lui Odin"}, "value": 1.125e26, "unit": "kg"}, {"label": {"en": "(c) Number of particles per square metre", "ro": "(c) Numărul de particule pe metru pătrat"}, "value": 4.15, "unit": "\\text{m}^{-2}"}]
---

## Problem

![first-image](/problems/ioaajr-26-06-pb-1.png)

A new Solar System planet is discovered by a space telescope orbiting near the Sun. The image above is a sketch of the planet, which you name 'Odin'. The planet has an angular radius of 0.850 arcsec and is surrounded by a ring, with a moon located beyond the ring. The system is face-on, as shown in Figure 6.1.

The moon, named 'Loki', has an angular radius of 0.100 arcsec and is 10.0 arcsec away from the center of the planet. The ring, named 'Thor', extends from 1.60 arcsec to 1.80 arcsec from the center of the planet.

(a) Odin moves around the Sun at a heliocentric angular rate of 1.00 degrees per year. Assuming a circular orbit, estimate its distance from the Sun in AU.

(b) Loki orbits Odin every 5.90 days. Estimate the mass of Odin. Based on your result, determine whether Odin is more likely to be a terrestrial planet or a gas giant.

(c) Using the ring's surface brightness, and assuming that its particles are perfect spheres, estimate the surface number density of particles (number of particles per square meter) in Thor. Assume that the ring's particles are distributed uniformly and that each particle's reflected radiation is distributed isotropically. In addition, the particles do not shade (overlap) each other when they radiate. The background brightness is negligible.

The table below gives the average particle radius, albedo, and V-band surface brightness of Thor at opposition.

| Ring | Average Radius (mm) | Average Albedo | Surface Brightness ($\text{mag/arcsec}^{2}$) |
| :--- | :---: | :---: | :---: |
| Thor | 5.00 | 0.85 | 20.00 |

## Hint

## Solution

(a) The orbital period $P$ of Odin is 360 years. From Kepler's Third Law,
$$\left(\frac{P}{1\text{ yr}}\right)^{2}=\left(\frac{D}{1\text{ AU}}\right)^{3}.$$
$$D=(360)^{2/3}\text{ AU}$$
$$D=50.6\text{ AU}$$

(b) The angular distance of Loki from Odin is
$$\theta_{Loki}=\frac{10.0}{206~265}=4.85\times10^{-5}\text{ rad}$$
Hence, if Loki is at distance $r$ from Odin, then
$$r=(50.6\text{ AU})(4.85\times10^{-5}),$$
$$r=3.67\times10^{8}\text{ m}.$$
The orbital period of Loki is $5.90\times24\times3600=5.10\times10^{5}$ s. For a moon in a circular orbit, we conclude that the mass of Odin is
$$M_{Odin}=\frac{4\pi^{2}r^{3}}{GP^{2}},$$
$$M_{Odin}=\frac{4\pi^{2}(3.67\times10^{8}\text{ m})^{3}}{(6.674\times10^{-11})(5.10\times10^{5}\text{ s})^{2}},$$
$$M_{Odin}=1.12\times10^{26}\text{ kg}$$
Since Odin has an angular radius of 0.85 arcsec
$$R_{Odin}=(0.850\text{ arcsec})(50.6\text{ AU})=3.12\times10^{7}\text{ m}.$$
Hence, the density of Odin is
$$\rho_{Odin}=\frac{M_{Odin}}{\frac{4\pi}{3}R_{Odin}^{3}}=\frac{1.12\times10^{26}\text{ kg}}{\frac{4\pi}{3}(3.12\times10^{7}\text{ m})^{3}}=8.82\times10^{2}\text{ kg/m}^{3}.$$
From the average density (similar to that of Saturn; less than water), Odin is a gas giant.

(c) The number of particles in the ring can be estimated from the observed surface brightness. We assume that the particles are perfect spheres.
Thor extends from $1.60^{\prime\prime}$ to $1.80^{\prime\prime}$ so its angular area is
$$A=\pi[(1.80^{\prime\prime})^{2}-(1.60^{\prime\prime})^{2}]\approx2.14\text{ arcsec}^{2}.$$
Since the surface brightness of Thor is $\mu=20.00\text{ mag/arcsec}^{2}$, its apparent magnitude is
$$m=20.00-2.5~\log_{10}(2.14)=19.17.$$
We now calculate the flux from each ring's particle. The incident flux $F_{in}$ is given by
$$F_{in}=\frac{L_{V,\odot}}{4\pi D^{2}}.$$
Thus,
$$L_{V,\odot}=4.59\times10^{25}\text{ W}.$$
$$F_{in}=0.0638\text{ W m}^{-2}.$$
The flux $F_{p}$ reflected from a single particle as observed by the observer can be calculated as follows:
$$F_{p}=(0.85\times\pi\times R_{particle}^{2}\times F_{in})\left(\frac{1}{4\pi D^{2}}\right)=5.92\times10^{-33}\text{ W m}^{-2}.$$
Using $m_{1}-m_{2}=-2.5~\log\left(\frac{F_{1}}{F_{2}}\right)=-2.5~\log F_{1}+2.5~\log F_{2}$, if the ring contains $N$ particles, then
$$m-m_{\odot}=-2.5~\log(NF_{p})+2.5~\log\left(\frac{4.59\times10^{25}}{4\pi\times(1.496\times10^{11})^{2}}\right).$$
Therefore,
$$19.17+26.74=-2.5~\log(NF_{p})+5.53,$$
$$-16.15=\log(NF_{p})$$
$$10^{-16.15}=NF_{p}=N(5.92\times10^{-33}),$$
$$N = 1.20 \times 10^{16}\text{ particles}.$$
The area of the ring is
$$A=\pi r_{out}^{2}-\pi r_{in}^{2}=\frac{\pi\times(50.6\times1.496\times10^{11})^{2}}{206265^{2}}(1.80^{2}-1.60^{2})\text{ m}^{2}$$
$$A=2.88\times10^{15}\text{ m}^{2}$$
The surface number density of the particles $n$ is thus
$$n=\frac{N}{A}=4.17\text{ particles/m}^{2}.$$
