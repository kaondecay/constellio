
---
id: ioaajr-23-12

title: Satellites

contest: IOAA-jr

year: 2023

round: Theory

topics: [Celestial mechanics, Spherical astronomy]

difficulty: 4

answer: A) $\pm81.3^{\circ}$; B) $73179$ km; C) $2.00\times10^9$ J; D) $131.6$
numericParts: [{"label": {"en": "A) Maximum latitude", "ro": "A) Latitudinea maximă"}, "value": 81.3, "unit": "°", "toleranceAbs": 0.3, "acceptAbs": true}, {"label": {"en": "B) Distance from the centre of the Earth (at least 3 significant digits)", "ro": "B) Distanța față de centrul Pământului (cel puțin 3 cifre semnificative)"}, "value": 73180, "unit": "km", "range": [72950, 73450]}, {"label": {"en": "C) Change in total energy $E_B - E_{GEO}$", "ro": "C) Variația energiei totale $E_B - E_{GEO}$"}, "value": 2e9, "unit": "J", "tolerance": 0.05}, {"label": {"en": "D) $g_{\\text{surface}} / g_{\\text{satellite}}$", "ro": "D) $g_{\\text{suprafață}} / g_{\\text{satelit}}$"}, "value": 131.6, "tolerance": 0.03}]

---

## Problem

The term geostationary (GEO) refers to a satellite whose orbit is on the equatorial plane, its orbit is circular, and its orbital period is equal to Earth’s period of revolution around its axis.

For this problem, all orbits around Earth are considered circular. An important characteristic of the orbit of a satellite is the elevation angle of the satellite, which is defined as the angle at which the satellite is visible above the local horizon for an observer on Earth.

A) What is the maximum latitude the geostationary satellite is visible at?

Geostationary satellites, because of their distance from the center of the Earth, observe only a fraction of the Earth’s surface. If a satellite needs to view a larger fraction of the Earth, it must change its orbit using rockets.

B) The satellite moves from its location and observes the Earth having an angular diameter of 10°. What is the distance of the satellite from the center of the Earth?

C) How much does the total (kinetic and potential) energy of the satellite need to change in order to move from the geostationary orbit to the one described in question B? The satellite has a mass of 1000 kg.

D) What is the ratio of the gravitational acceleration g on the Earth’s surface compared to the gravitational acceleration at the location described in question (B)?

## Hint



## Solution

A) We need first to evaluate the radius of the geostationary satellite. The radius of the orbit is found through the relation, using the sidereal period $T=23h\ 56m\ 4s$:

$$T^2=\frac{4\pi^2R_s^3}{GM_E}\Rightarrow R_s=4.2163\times10^7\text{ m}=42163\text{ km}$$

![Tux, the Linux mascot](/problems/ioaajr-23-12-sol-1.png)

Naming all the points and lines in Figure 1:

E: center of Earth, S: satellite, O: observer on Earth, Z: observer’s zenith

$\varphi$: observer’s latitude, $\upsilon$: elevation angle

EO = $R_E$: Earth’s radius, ES = $R_s$: Satellite’s orbital radius, OS = x: observer – satellite distance

From the EOS:

The ends of the range of latitudes the satellite is visible in is when $\upsilon=0$.

Using the sine law:

$$\frac{\sin(EOS)}{R_s}=\frac{\sin(OSE)}{R_E}\Rightarrow\frac{\sin(90^{\circ})}{R_s}=\frac{\sin(180-(90+\varphi))}{R_E}$$

$$\Rightarrow\varphi=\cos^{-1}\left(\frac{R_E}{R_s}\right)$$

$$\therefore\varphi\cong81.3^{\circ}$$

The maximum latitudes the satellite is visible is 81.3° N and 81.3° S.

B) We need to find the location where angle $\widehat{OSE}=5^{\circ}$, while $\upsilon=0$. This means that the triangle SOE is orthogonal, with angle $\widehat{EOS}=90^{\circ}$. From the definition of the sin $\widehat{OSE}=\frac{R_E}{R_s}=\sin5^{\circ}=0.0872$ we obtain

$$R_s=6378/0.0872=73179\text{ km.}$$

C) The total energy of a satellite is given by the following relation:

$$E_{tot}=\frac{1}{2}mv^2-G\frac{M_Em}{r}$$

We obtain the velocity from the centripetal force relation:

$$\frac{v^2}{r}=G\frac{M}{r^2}$$

therefore the relation for the total energy becomes:

$$E_{tot}=-\frac{1}{2}\frac{GM_Em}{r}.$$

We substitute the physical quantities for the two locations, and we obtain:

$$E_{tot,1}=-4.727\times10^9\text{ J},\quad E_{tot,2}=-2.723\times10^9\text{ J}$$

thus energy has increased by $2.00\times10^9$ J.

D) The gravitational acceleration is inversely proportional to the square of the radius:

$$g=\frac{GM}{R^2},$$

thus the ration of the gravitational acceleration is the inverse of the ratio of the squares. Therefore:

$$\frac{g_E}{g_B}=\left(\frac{R_B}{r_E}\right)^2=\left(\frac{73179000}{6378000}\right)^2=131.6.$$
