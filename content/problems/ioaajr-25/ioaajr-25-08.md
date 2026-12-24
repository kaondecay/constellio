---
id: ioaajr-25-08
title: Roche Limit, Hill Sphere, Lagrange Points
contest: IOAA-jr
year: 2025
round: Theory
topics: [Celestial mechanics]
difficulty: 4
answer: $x_{L1} = 1.08 \times 10^{6} \text{ km}$; $x_{L2} \approx 16 \text{ km}$; $d_{\text{Roche}} = 6386 \text{ km}$, $\Delta t = 1.67 \times 10^{8} \text{ years}$; $l = 2.64 \text{ AU}$
numericParts: [{"label": {"en": "a) Distance from Mars to $L_1$", "ro": "a) Distanța de la Marte la $L_1$"}, "value": 1083000, "unit": "km", "tolerance": 0.05}, {"label": "a) $d_{Phobos} / x_{L1}$", "value": 0.00866}, {"label": {"en": "b) Distance from Phobos to $L_2$", "ro": "b) Distanța de la Phobos la $L_2$"}, "value": 16.04, "unit": "km"}, {"label": {"en": "c) Roche limit from the centre of Mars", "ro": "c) Limita Roche față de centrul lui Marte"}, "value": 6386, "unit": "km", "tolerance": 0.05}, {"label": {"en": "c) Time to reach the Roche limit", "ro": "c) Timpul până la limita Roche"}, "value": 1.66e8, "unit": "years"}, {"label": {"en": "d) Distance $l$ between $L_4$ and $L_5$", "ro": "d) Distanța $l$ dintre $L_4$ și $L_5$"}, "value": 2.64, "unit": "AU", "tolerance": 0.03}]
---

## Problem

The following astronomical data are given:
• The masses of Mars $M_{M}$ and the Sun $M_{\odot}$ are expressed relative to Earth's mass $M_{\oplus}$: $M_{M}=0.107M_{\oplus}$ and $M_{\odot}=333054M_{\oplus}$.
• The mean Mars-Sun distance is $r_{MS}=1.524\text{ au}$ and we consider that Mars has a circular orbit.
• The mean Earth-Sun distance is $r_{ES}=1\text{ au}=1.496\times 10^{11}\text{ m}$ and we consider that Earth has a circular orbit.
• Mars's moon Phobos has a mass equal to $M_{Phobos}=1.5\times 10^{-8}M_{M}$
• Earth's sidereal period is $P_{Sid\oplus}=1\text{ year}=365.2564\text{ days}$;
• The average radius of the satellite Phobos is approximately $R_{Phobos}=12.5\text{ km}$;
• The radius of its orbit around Mars is $d_{PhobosM}=9380\text{ km}$
• Phobos is spiraling inward towards Mars at the constant rate of $1.8\text{ cm/yr}$.
• You can use the following approximation: $(1+x)^{n}\approx 1+nx$, when $x<<1$
• Roche limit is the boundary inside which the tidal force of the planet on a small mass is more than its self-gravity.

a) Derive the formula for the $L_{1}$ Lagrange point (distance between secondary body and the $L_{1}$ point) and calculate its numerical value for the Sun-Mars system. Find the ratio of Phobos's orbital radius to this distance.

b) Derive the formula for the $L_{2}$ Lagrange point (distance between secondary body and the $L_{2}$ point) and calculate its numerical value for the the Mars-Phobos system.

c) Derive the formula for the Roche limit of the Mars-Phobos system. How long would it take Phobos to reach this limit? It is known that it approaches the surface of the planet during its rotation and will either collide with it or begin to disintegrate, forming a ring. The satellite is considered to be solid.

d) Calculate the distance $l$ between the Lagrange points $L_{4}$ and $L_{5}$ for Sun - Mars system.

## Hint



## Solution
![first-image](/problems/ioaajr-25-08-sol-1.png)
a) For Mars in orbit around the Sun:
$$M_{M}\omega^{2}r_{MS}=G\frac{M_{M}M_{\odot}}{r_{MS}^{2}}$$
$$\omega=\sqrt{\frac{GM_{\odot}}{r_{MS}^{3}}}$$
For a body of mass $m$ at $L_{1}$:
$$m\omega^{2}(r_{MS}-x_{L1})=G\frac{mM_{\odot}}{(r_{MS}-x_{L1})^{2}}-G\frac{mM_{M}}{x_{L1}^{2}}$$
$$\frac{M_{\odot}}{r_{MS}^{3}}(r_{MS}-x_{L1})=\frac{M_{\odot}}{(r_{MS}-x_{L1})^{2}}-\frac{M_{M}}{x_{L1}^{2}}$$
$$\frac{M_{\odot}}{r_{MS}^{3}}(r_{MS}-x_{L1})^{3}=M_{\odot}-\frac{M_{M}(r_{MS}-x_{L1})^{2}}{x_{L1}^{2}}$$
$$M_{\odot}(1-\frac{x_{L1}}{r_{MS}})^{3}=M_{\odot}-M_{M}(\frac{r_{MS}}{x_{L1}}-1)^{2}$$
Now, $x_{L1}<<r_{MS}$ which means that $\frac{x_{L1}}{r_{MS}}<<1$ and $\frac{r_{MS}}{x_{L1}}>>1$. Thus we can use the following approximations:
$(1-\frac{x_{L1}}{r_{MS}})^{3}\approx 1-3\frac{x_{L1}}{r_{MS}}$
and
$\frac{r_{MS}}{x_{L1}}-1\approx \frac{r_{MS}}{x_{L1}}$
$$M_{\odot}(1-3\frac{x_{L1}}{r_{MS}})=M_{\odot}-M_{M}(\frac{r_{MS}}{x_{L1}})^{2}$$
$$3M_{\odot}\frac{x_{L1}}{r_{MS}}=M_{M}(\frac{r_{MS}}{x_{L1}})^{2}$$
$$x_{L1}^{3}=\frac{M_{M}}{3M_{\odot}}r_{MS}^{3}$$
$$x_{L1}=r_{MS}\sqrt[3]{\frac{M_{M}}{3M_{\odot}}}$$
Numerical value for Sun-Mars system:
$$x_{L1}=1.524\times 1.496\times 10^{11}\times \sqrt[3]{\frac{0.107M_{\oplus}}{3\times 33054M_{\oplus}}}$$
$$x_{L1}=1.08\times 10^{9}\text{ m}=1.08\times 10^{6}\text{ km}$$
Comparing this with Phobos's orbit, $d_{PhobosM}=9380\text{ km}$, we obtain: $\frac{d_{PhobosM}}{x_{L1}}\approx 9\times 10^{-3}$.

b) For a body of mass $m$ at $L_{2}$:
$$m\omega^{2}(r_{MS}+x_{L2})=G\frac{mM_{\odot}}{(r_{MS}+x_{L2})^{2}}+G\frac{mM_{M}}{x_{L2}^{2}}$$
$$\frac{M_{\odot}}{r_{MS}^{3}}(r_{MS}+x_{L2})=\frac{M_{\odot}}{(r_{MS}+x_{L2})^{2}}+\frac{M_{M}}{x_{L2}^{2}}$$
$$\frac{M_{\odot}}{r_{MS}^{3}}(r_{MS}+x_{L2})^{3}=M_{\odot}+\frac{M_{M}(r_{MS}+x_{L2})^{2}}{x_{L2}^{2}}$$
$$M_{\odot}(1+\frac{x_{L2}}{r_{MS}})^{3}=M_{\odot}+M_{M}(\frac{r_{MS}}{x_{L2}}+1)^{2}$$
Now, $x_{L2}<<r_{MS}$ which means that $\frac{x_{L2}}{r_{MS}}<<1$ and $\frac{r_{MS}}{x_{L2}}>>1$. Thus we can use the following approximations:
$(1+\frac{x_{L2}}{r_{MS}})^{3}\approx 1+3\frac{x_{L2}}{r_{MS}}$
and
$\frac{r_{MS}}{x_{L2}}+1\approx \frac{r_{MS}}{x_{L2}}$
$$M_{\odot}(1+3\frac{x_{L2}}{r_{MS}})=M_{\odot}+M_{M}(\frac{r_{MS}}{x_{L2}})^{2}$$
$$3M_{\odot}\frac{x_{L2}}{r_{MS}}=M_{M}(\frac{r_{MS}}{x_{L2}})^{2}$$
$$x_{L2}^{3}=\frac{M_{M}}{3M_{\odot}}r_{MS}^{3}$$
$$x_{L2}=r_{MS}\sqrt[3]{\frac{M_{M}}{3M_{\odot}}}$$
The position of the $L_{2}$ point for the Mars-Phobos system will be at a distance equal to:
$$x_{L2}=d_{PhobosM}\sqrt[3]{\frac{M_{Phobos}}{3M_{M}}}$$
$$x_{L2}=9380\times \sqrt[3]{\frac{1.5\times 10^{-8}M_{M}}{3M_{M}}}$$
$$x_{L2}\approx 16\text{ km}$$
The $L_{2}$ point is close to Phobos's surface $R_{Phobos}=12.5\text{ km}$.

c) For the Roche limit:
![first-image](/problems/ioaajr-25-08-sol-2.png)
We calculate the tidal force experienced by Phobos due to Mars's gravitational influence. That is, the difference in gravitational attractions exerted by Mars on a material point of mass $m$, located on the surface of the satellite, and the same mass $m$ located at the center of Phobos:
$$F_{tidal}=G\frac{mM_{M}}{(d_{PhobosM}-R_{Phobos})^{2}}-G\frac{mM_{M}}{d_{PhobosM}^{2}}$$
$$F_{tidal}=G\frac{mM_{M}}{d_{PhobosM}^{2}(1-\frac{R_{Phobos}}{d_{PhobosM}})^{2}}-G\frac{mM_{M}}{d_{PhobosM}^{2}}$$
We take into account the relationship $R_{Phobos}<<d_{PhobosM}$, which means we can use the approximation given in the problem: $\frac{R_{Phobos}}{d_{PhobosM}}<<1$ and $(1-\frac{R_{Phobos}}{d_{PhobosM}})^{-2}\approx 1+2\frac{R_{Phobos}}{d_{PhobosM}}$
$$F_{tidal}=G\frac{mM_{M}}{d_{PhobosM}^{2}}(1+2\frac{R_{Phobos}}{d_{PhobosM}}-1)$$
$$F_{tidal}=2G\frac{mM_{M}R_{Phobos}}{d_{PhobosM}^{3}}$$
The gravitational attraction felt by the point of mass $m$ due to Phobos's influence is:
$$F_{grav}=G\frac{mM_{Phobos}}{R_{Phobos}^{2}}$$
The Roche limit corresponds to the equality of the two forces:
$$F_{tidal}=F_{grav}$$
$$G\frac{mM_{Phobos}}{R_{Phobos}^{2}}=2G\frac{mM_{M}R_{Phobos}}{d_{PhobosM\_Roche}^{3}}$$
$$d_{PhobosM\_Roche}^{3}=2\frac{M_{M}}{M_{Phobos}}R_{Phobos}^{3}$$
$$d_{PhobosM\_Roche}=R_{Phobos}\sqrt[3]{2\frac{M_{M}}{M_{Phobos}}}$$
$$d_{PhobosM\_Roche}=12.5\sqrt[3]{2\frac{M_{M}}{1.5\times 10^{-8}M_{M}}}$$
$$d_{PhobosM\_Roche}=6386\text{ km}$$
To calculate the time it would take Phobos to reach that radius around Mars, we need to compute the difference in radii:
$$\Delta d=d_{PhobosM}-d_{PhobosM\_Roche}=9380-6386=2994\text{ km}$$
$$\Delta t=\frac{\Delta d}{v}=\frac{2994000}{1.8\times 10^{-2}}\text{ years}=1.67\times 10^{8}\text{ years}$$

d) Determining the CM of the Mars-Sun system: Let $d_{S}$ be the distance from the center of the Sun to the center of mass CM, and $d$ the distance from the CM to the Lagrange point $L_{4}$.
![first-image](/problems/ioaajr-25-08-sol-3.png)
Distance $l$ calculation between Lagrange points $L_{4}$ and $L_{5}$:
$$h^{2}=d_{MS}^{2}-\frac{d_{MS}^{2}}{4}\Rightarrow h=1.32\text{ AU}$$
$$l=2h=2.64\text{ AU}$$
