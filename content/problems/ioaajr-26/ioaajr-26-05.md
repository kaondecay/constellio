---
id: ioaajr-26-05
title: Rotation Measure in Pulsars
contest: IOAA-jr
year: 2026
round: Theory
topics: [Electromagnetism, Interstellar Medium, Pulsars]
difficulty: 2
answer: $RM = 60.9 \text{ rad/m}^{2}$; $B = 9.4 \times 10^{-9} \text{ T}$; $P_{G} \approx \frac{3}{20\pi}\frac{GM^{2}}{R^{4}}$; $M \approx 1.6 \times 10^{5} M_{\odot}$
numericParts: [{"label": "(a) $RM$", "value": 60.7, "unit": "\\text{rad/m}^2", "tolerance": 0.05}, {"label": {"en": "(b) Magnetic field $B$", "ro": "(b) Câmpul magnetic $B$"}, "value": 9.34e-9, "unit": "T"}, {"label": {"en": "(d) Largest cloud mass", "ro": "(d) Masa maximă a norului"}, "value": 158000, "unit": "M_\\odot"}]
---

## Problem

Pulsars are rapidly rotating neutron stars that emit radio waves. Radio waves are electromagnetic waves in which the electric field oscillates perpendicular to the direction of propagation. This oscillation has a particular orientation, known as polarization. As radio waves travel through gas containing free electrons and magnetic fields, the orientation of their polarization rotates due to an effect called Faraday rotation. The rotation angle is given by
$$\Delta\theta=RM\cdot\lambda^{2},$$
where $\Delta\theta$ is in radians, $\lambda$ is the wavelength in meters, and $RM$ is the rotation measure in $\text{rad/m}^{2}$.

Pulsar A and B lie in nearly the same orientation and have the same initial polarization angle. Pulsar A is in front of a spherical molecular cloud of radius $R=10$ pc and mean free-electron density $n_{e}=0.04\text{ cm}^{-3}$. Pulsar B is behind the cloud, and its line of sight passes through the cloud's center. Any difference between the polarization angles of the two pulsars is caused by the cloud.

(a) At 1.60 GHz, the Thai National Radio Telescope measures polarization angles of $80^{\circ}$ for Pulsar A and $202^{\circ}$ for Pulsar B. The extra rotation caused by the cloud is known to be less than $180^{\circ}$. Calculate the rotation measure $RM$ of the cloud.

(b) For a cloud,
$$RM=(2.63\times10^{-13}\text{ rad/T})n_{e}Bd;$$
where $RM$ is in $\text{rad/m}^{2}$, $n_{e}$ is in $\text{m}^{-3}$, $B$ is the line-of-sight magnetic field in tesla (T), and $d$ is the path length through the cloud in m. Find $B$ in tesla (T).

(c) The gravitational binding energy of a uniform spherical cloud of mass $M$ and radius $R$ is
$$U=-\frac{3}{5}\frac{GM^{2}}{R}.$$
Taking the inward gravitational force as $F_{G}\sim|U|/R$ acting over the cloud's surface, show that the gravitational pressure is
$$P_{G}\approx\frac{3}{20\pi}\frac{GM^{2}}{R^{4}}$$

(d) The magnetic field exerts an outward pressure
$$P_{B}=\frac{B^{2}}{2\mu_{0}};$$
where $\mu_{0}$ is the magnetic permeability of free space. Assume that the field found in part (b) is uniform throughout the cloud. Find the largest cloud mass, in solar masses, that the field can support against gravitational collapse.

## Hint

## Solution

(a) Since the two pulsars have the same intrinsic polarization angle, the additional rotation produced by the cloud is
$$\Delta\theta_{cloud}=202^{\circ}-80^{\circ}=122^{\circ}=2.13\text{ rad}.$$
At $f=1.60\text{ GHz}$, the wavelength is
$$\lambda=\frac{c}{f}=0.187\text{ m}.$$
The additional rotation measure produced by the cloud is therefore
$$RM=\frac{\Delta\theta_{cloud}}{\lambda^{2}}=\frac{2.13}{(0.187)^{2}}=60.9\text{ rad/m}^{2}$$

(b) From part (a), the rotation measure produced by the cloud is $\Delta RM=60.9\text{ rad/m}^{2}$. The path through the center of the cloud is $d=2R=20$ pc. Therefore,
$$B=\frac{RM}{(2.63\times10^{-13})n_{e}d}$$
$$=\frac{60.9\text{ rad m}^{-2}}{(2.63\times10^{-13})(0.04\text{ cm}^{-3}\cdot10^{6}\text{ m}^{-3}\text{/cm}^{-3})(20\text{ pc}\cdot3.086\times10^{16}\text{ m/pc})}$$
$$=9.4\times10^{-9}\text{ T}$$

(c) The characteristic inward gravitational force is
$$F_{G}\sim\frac{|U|}{R}=\frac{3}{5}\frac{GM^{2}}{R^{2}}.$$
The surface area of the cloud is $A=4\pi R^{2}$ so the gravitational pressure is
$$P_{G}\sim\frac{F_{G}}{A}=\frac{3}{20\pi}\frac{GM^{2}}{R^{4}}$$

(d) At the largest mass that can be supported, the magnetic and gravitational pressures are equal:
$$\frac{B^{2}}{2\mu_{0}}=\frac{3}{20\pi}\frac{GM^{2}}{R^{4}}$$
Solving for $M$ gives
$$M=\left(\frac{10\pi}{3}\frac{B^{2}R^{4}}{\mu_{0}G}\right)^{1/2}$$
Using $B=9.4\times10^{-9}\text{ T}$ and $R=10\text{ pc}=3.086\times10^{17}\text{ m}$,
$$M\approx3.2\times10^{35}\text{ kg}\approx1.6\times10^{5}M_{\odot}$$
