---

id: ioaajr-24-05

title: Geostationary Satellite Altitude from Kathmandu

contest: IOAA-jr

year: 2024

round: Theory

topics: [Celestial Mechanics, Satellites, Spherical Trigonometry]

difficulty: 4

answer: $a_{\text{sat}} = 57.640^{\circ}$

---



## Problem



Nepal has ambitions to launch a geostationary satellite of its own. If the satellite is to maintain a geostationary orbit such that, when viewed from Kathmandu, it is at the prime meridian. What would be its altitude when observed from Kathmandu? You can neglect refraction due to the atmosphere and other smaller effects.



## Hint







## Solution



Firstly, calculate the geocentric orbit height by using Newton's law of gravitation and setting $T=23\text{ hours }56\text{ mins }4\text{ secs}$.

$$\frac{GMm}{d^{2}}=\frac{mv^{2}}{d} \quad \text{and} \quad v=\frac{2\pi d}{T}$$

Solve for $d$ to get:

$$d=\left(\frac{GMT^{2}}{4\pi^{2}}\right)^{1/3}$$

Substitute the correct values to obtain $d=4.216\times10^{7}\text{m}$

Then, construct a triangle, such that from the law of sines we have:

$$\frac{\sin(90+a)}{d}=\frac{\sin(90-(\phi+a))}{r}$$

where $r$ is the radius of the Earth, $a$ is the altitude and $\phi$ is the latitude of Kathmandu.

Simplifying:

$$\cos(a)\frac{r}{d}=\cos(\phi)\cos(a)-\sin(\phi)\sin(a)\Rightarrow1-\tan(\phi)\tan(a)=\frac{r}{d \cos(\phi)}$$

Rearranging and solving for $a$, you get:

$$a=\tan^{-1}\left(\frac{1-\frac{r}{d \cos(\phi)}}{\tan(\phi)}\right)$$

Plugging in the values:

$$a=57.640^{\circ}$$

---
