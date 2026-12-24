---
id: ioaajr-25-02
title: Speed of Asteroid
contest: IOAA-jr
year: 2025
round: Theory
topics: [Celestial mechanics]
difficulty: 2
answer: $e \approx 0.15$; $v(a) \approx 16.31 \text{ km/s}$; $D = 4.06 \text{ au}$
numericParts: [{"label": {"en": "a) Eccentricity $e$", "ro": "a) Excentricitatea $e$"}, "value": 0.1515, "tolerance": 0.03}, {"label": {"en": "b) Speed at the ends of the minor axis", "ro": "b) Viteza la capetele axei mici"}, "value": 16.31, "unit": "km/s", "toleranceAbs": 0.1}, {"label": {"en": "c) Comet–asteroid distance", "ro": "c) Distanța cometă–asteroid"}, "value": 4.06, "unit": "AU", "tolerance": 0.03}]
---

## Problem

An asteroid moves in an elliptical orbit around the Sun. Its maximum orbital speed is $19.00 \text{ km/s}$ and its minimum orbital speed is $14.00 \text{ km/s}$.
a) Compute the eccentricity of the orbit.
b) What is the speed of the asteroid when it is exactly at either of the end points of the minor axis of its orbit?
c) A comet from near the outer edge of our Solar System reaches perihelion with an orbital speed of $90.00 \text{ km/s}$. At this instant, the asteroid is at aphelion and the comet, Sun, and asteroid are aligned (comet-Sun-asteroid). Compute the distance between the comet and the asteroid.

## Hint



## Solution

a) There are some classical formulas regarding the speed of a celestial object at aphelion and perihelion, respectively ($a$ denotes the semi-major axis of the elliptic orbit, $M_S$ is the mass of the Sun, $G$ is the gravitational constant):
$$v_{\text{max}}=\sqrt{\frac{GM_{S}}{a}\cdot\frac{1+e}{1-e}};v_{\text{min}}=\sqrt{\frac{GM_{S}}{a}\cdot\frac{1-e}{1+e}};$$
$$k=\frac{v_{\text{max}}}{v_{\text{min}}}=\frac{1+e}{1-e};k(1-e)=1+e;$$
$$e=\frac{k-1}{k+1}=\frac{v_{\text{max}}-v_{\text{min}}}{v_{\text{max}}+v_{\text{min}}}$$

Numerically, the eccentricity of the asteroid's orbit is:
$$e=(19-14)/(19+14)\approx0.15$$

b) When being at distance $r$ relative to the Sun, the speed of the asteroid is given by the formula:
$$v(r)=\sqrt{GM_{S}\left(\frac{2}{r}-\frac{1}{a}\right)}$$

When being at one of the co-vertices of the orbit, the asteroid is at the intersection between the ellipse and the semi-minor axis, so $r=a$
The orbital speed is, in this case:
$$v(a)=\sqrt{\frac{GM_{S}}{a}}=\sqrt{v_{\text{max}}\cdot v_{\text{min}}}\approx16.31\text{ km/s.}$$

c) Because we are talking about a comet from outer edge of Solar System, we can safely assume its orbit is a parabola. Since the total energy on a parabolic orbit is 0, the speed of the comet is calculated via this formula ($d$ is the Sun-comet distance):
$$v=\sqrt{\frac{2GM_{\odot}}{d}}\Rightarrow d_{\text{min}}=\frac{2GM_{\odot}}{v_{\text{max}}^{2}}$$
$$l_{\text{min}}=\frac{2\times6.673\times10^{-11}\times1.989\times10^{30}}{(9\times10^{4})^{2}}\approx0.22\text{ au}$$

Hence, $a=3.34\text{ au}.$ $r_{\text{max}}=a(1+e)=3.84\text{ au}$ this is the distance Sun-asteroid at aphelion.
Now, the distance comet-asteroid, in the given context, is simply:
$$D=d_{\text{min}}+r_{\text{max}}=0.22+3.84=4.06\text{ au}$$

---
