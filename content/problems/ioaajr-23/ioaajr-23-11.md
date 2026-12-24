
---
id: ioaajr-23-11

title: Sirius A and B

contest: IOAA-jr

year: 2023

round: Theory

topics: [Binaries and Variables, Magnitudes, Radiation]

difficulty: 4

answer: $L_A=1.37\times10^{28}\text{ W}$; $L_B=1.41\times10^{24}\text{ W}$; $R_A=1.39\times10^9\text{ m}$; $R_B=2.25\times10^6\text{ m}$; $s=3.00\times10^{12}\text{ m}$; $M_{tot}=3.20M_{\odot}$; $\bar{\rho}=4.4\times10^{10}\text{ kg/m}^3$; closest to star 1
numericParts: [{"label": {"en": "A) Luminosity $L_A$ of Sirius A", "ro": "A) Luminozitatea $L_A$ a lui Sirius A"}, "value": 1.37e28, "unit": "W"}, {"label": {"en": "A) Luminosity $L_B$ of Sirius B", "ro": "A) Luminozitatea $L_B$ a lui Sirius B"}, "value": 1.41e24, "unit": "W"}, {"label": {"en": "A) Radius $R_A$ of Sirius A", "ro": "A) Raza $R_A$ a lui Sirius A"}, "value": 1.39e9, "unit": "m"}, {"label": {"en": "A) Radius $R_B$ of Sirius B", "ro": "A) Raza $R_B$ a lui Sirius B"}, "value": 2250000, "unit": "m"}, {"label": {"en": "B) Orbital separation", "ro": "B) Separarea orbitală"}, "value": 2.99e12, "unit": "m", "tolerance": 0.05}, {"label": {"en": "C) Total mass", "ro": "C) Masa totală"}, "value": 3.2, "unit": "M_\\odot"}, {"label": {"en": "D) Mean density of Sirius B", "ro": "D) Densitatea medie a lui Sirius B"}, "value": 4.45e10, "unit": "\\text{kg/m}^3"}]

---

## Problem

Sirius is the brightest star of the night sky during the winter of the northern hemisphere and the summer of the southern hemisphere. It has an apparent visual magnitude $m_V=-1.47$ mag. Sirius B is the binary companion of Sirius A, its magnitude is $m_V=8.5$ mag. Their orbital period is 50 years and the parallax of the system is 350 milliarcseconds, while their angular separation is 7 arcseconds.

You can assume that Sirius A has a surface temperature of T=10,000 K. The temperature of Sirius B is estimated to be 25,000 K. Both stars have a bolometric correction equal to -0.4 mag. An absolute bolometric magnitude of zero corresponds to a luminosity of $3\times10^{28}$ W. The orbit is assumed to be circular, and the line of sight is perpendicular to the orbital plane of the system.

A) Calculate the luminosity and radius of Sirius A and B.

B) What is the orbital separation of the system in meters?

C) What is the total mass of the system?

D) Assuming that the mass of Sirius A is twice the mass of Sirius B, what is the mean density of Sirius B?

E) In the H-R diagram shown in question 10, which star number (1, 2, 3) will be the closest to star Sirius B?

## Hint



## Solution

A) We will use the relation between the apparent and absolute magnitude of the star:

$$m-M=5\log(d)-5.$$

The distance can be evaluated using the parallax:

$$d=\frac{1}{0.350}=2.86\text{ pc.}$$

Combining this with the above relation we obtain the absolute visual magnitude of Sirius A:

$$M_V=-1.47-5\log 2.86+5=1.25\text{mag.}$$

Taking into account the bolometric correction, the absolute bolometric magnitude is:

$$M_B=1.25-0.4=0.85\text{mag}.$$

Regarding Sirius B, we repeat the same process:

$$M_B=0.85+(8.5+1.47)=10.82.$$

To obtain the luminosity we use the following relation:

$$M_V=-2.5\log\frac{L}{L_0}$$

$$L=L_0\times10^{-0.4M_V}$$

Substituting for Sirius A and B, we obtain, for Sirius A:

$$L_A=1.37\times10^{28}\text{ W},$$

Sirius B

$$L_B=1.41\times10^{24}\text{ W}.$$

Next we apply Stephan-Boltzmann law to get the radius:

$$L=4\pi R^2\sigma T^4,$$

the radius of Sirius A is

$$R_A=1.39\times10^9\text{m}.$$

Whereas the radius of Sirius B is:

$$R_B=2.25\times10^6\text{ m}$$

B) Let us convert the angular separation to radians:

$$\theta_1=\frac{7}{206265}=3.39\times10^{-5}\text{ rad.}$$

Based on the distance found in the previous question, the separation is

$$s_1=3.39\times10^{-5}\times2.86=9.71\times10^{-5}\text{ pc}$$

which converted into meters is:

$$3.00\times10^{12}\text{m.}$$

C) We can evaluate the total mass from the relation:

$$M_{tot}=\frac{a^3}{P^2}$$

where a is the separation in Astronomical Units, P is the period in years and the total mass is given solar masses. Their separation converted to AU is: 20 AU, thus the total mass is:

$$M_{tot}=\frac{20.0^3}{50^2}=3.20M_{\odot}.$$

D) The mass of Sirius B is $\frac{1}{3}3.20=1.07M_{\odot}$. To evaluate the mean density we need to find its radius. As we have already evaluated the luminosity, we now need to evaluate the radius Using part A of this question, the radius is: $R=2.25\times10^6$ m. The mean density is:

$$\bar{\rho}=4.4\times10^{10}kg/m^3.$$

E) Based on the above results (mass radius and density), Sirius B has a radius comparable to the radius of Earth, while its mass is close to the mass of the Sun. Therefore, it is a white dwarf, closer to 1.
