---
id: ioaajr-25-05
title: Ceahlău Mountain
contest: IOAA-jr
year: 2025
round: Theory
topics: [Coordinates, Magnitudes, Instruments]
difficulty: 2
answer: Circumpolar; $D \approx 14 \text{ mm}$; $m = 2.17$; $M = -3.01$ (official key: $-3.04$, a small arithmetic slip)
numericParts: [{"label": {"en": "b) Diameter of the objective", "ro": "b) Diametrul obiectivului"}, "value": 13.84, "unit": "mm", "tolerance": 0.05}, {"label": {"en": "c) Apparent magnitude of the system", "ro": "c) Magnitudinea aparentă a sistemului"}, "value": 2.173, "unit": "mag", "toleranceAbs": 0.03}, {"label": {"en": "d) Absolute magnitude of the whole system", "ro": "d) Magnitudinea absolută a întregului sistem"}, "value": -3.01, "unit": "mag", "toleranceAbs": 0.06}]
---

## Problem

Ceahlău Mountain is located in Neamt County, not far from the city of Piatra Neamt. An observer on the top of the mountain ($\varphi=46^{\circ}53^{\prime}57^{\prime\prime}\text{N}$, $L=26^{\circ}24^{\prime}41^{\prime\prime}\text{E}$, altitude $h=1907\text{ m}$ above sea level), looks at the starry sky, making observations of the star Almach in the constellation Andromeda.

a) Determine whether, from the top of Mount Ceahlău, the star Almach ($\gamma\text{ AND}$, $\alpha=02^{\text{h}}03^{\text{m}}54^{\text{s}}$, $\delta=42^{\circ}19^{\prime}47^{\prime\prime}$) is circumpolar. The radius of the Earth is known to be $R_{\oplus}=6378\text{ km}$.
b) In 1778, it was discovered that $\gamma\text{ AND}$ is a double star. The two stars are separated by an angle of about $10^{\prime\prime}$. What should be the diameter of the objective lens of a telescope to see the two components distinctly (the wavelength is known to be $\lambda=550\text{ nm}$)?
c) It was later discovered that the Almach star is a multiple star system consisting of the primary component $\gamma_{1}$ (A) with apparent magnitude $m_{1}=2.27$ and a subsystem $\gamma_{2}$ with apparent magnitude $m_{2}=4.84$. Calculate the apparent magnitude of the system consisting of the star $\gamma_{1}$ and the subsystem $\gamma_{2}$.
d) What is the absolute magnitude of the star, knowing that it is approximately 355 light-years away?

## Hint



## Solution

a) A circumpolar star is a star that, viewed from a certain latitude on Earth, never sets below the horizon, so when the minimum altitude is 0. It follows that to be circumpolar, the minimum declination
$$\delta_{m}=90^{\circ}-\varphi\Rightarrow\delta_{m}=90^{\circ}-46^{\circ}53^{\prime}57^{\prime\prime}=43^{\circ}6^{\prime}3^{\prime\prime}\text{ at sea level.}$$

Considering atmospheric refraction $\alpha=34^{\prime}$, $\delta_{m}=42^{\circ}32^{\prime}3^{\prime\prime}$, therefore, at the given latitude, the Almach star is not circumpolar.

At an altitude of 1907 meters, the horizon appears to drop.
$$\cos\theta=\frac{R}{R+h}\Rightarrow \arccos\frac{R}{R+h}\approx1.4^{\circ}$$
$$\delta_{m}=90^{\circ}-\varphi-\alpha=41^{\circ}8^{\prime}$$
so from Mount Ceahlău, the star Almach is circumpolar.

b)
$$\theta=\frac{1.22\lambda}{D}\Rightarrow D=\frac{1.22\lambda}{\theta}$$
$$\theta=10^{\prime\prime}=4.84\cdot10^{-5}\text{rad}$$
$$D\approx14\text{mm}$$

c) From Pogson's law $\frac{E_{1}}{E_{2}}=10^{0.4\cdot(m_{2}-m_{1})}$
$$E_{1}=10.537\cdot E_{2}$$
Total brightness (amount of energy per unit time per unit area): $E=E_{1}+E_{2}$
$$E=11.537\cdot E_{2}$$
$$\frac{E_{1}}{E}=2.5^{m-m_{1}}$$
$$m=2.17$$

d)
$$M=m+5-5\cdot \log_{10}(d)$$
$$d=355\text{ ly}=108.896\text{ Pc}$$
$$M=2.17+5-5\cdot \log_{10}(108.896)=-3.01$$

**Note:** The official solution gives $-3.04$, but its own numbers give $-3.01$. The answer box accepts both.

---
