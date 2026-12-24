---

id: ioaajr-24-10

title: Spectroscopic Binary Mass Function and Component Masses

contest: IOAA-jr

year: 2024

round: Theory

topics: [Binaries and Variables]

difficulty: 4

answer: $\frac{m_2^3\sin^3 i}{(m_1+m_2)^2} = \frac{v_{1,\text{obs}}^3 P}{2\pi G}$; $m_1 = 3.2 M_{\odot}$, $m_2 = 4.9 M_{\odot}$ (Lower Limit)
numericParts: [{"label": {"en": "2. Mass $m_1$ (for $\\sin i = 1$)", "ro": "2. Masa $m_1$ (pentru $\\sin i = 1$)"}, "value": 3.24, "unit": "M_\\odot"}, {"label": {"en": "2. Mass $m_2$ (for $\\sin i = 1$)", "ro": "2. Masa $m_2$ (pentru $\\sin i = 1$)"}, "value": 4.86, "unit": "M_\\odot"}]

---



## Problem



Spectroscopic binary star systems are those systems in which individual stars of the system can't be resolved visually due to their low angular separation. But we can detect that the system is binary due to shifts in their spectral line caused by Doppler shift. In double lined spectroscopic binaries, we can detect two spectra, one for each star. From the change in wavelength of the spectrum over a period of time, we can find the radial velocity curve.

Suppose an astronomer observed a hypothetical spectroscopic binary system having a circular orbit. The plane of the orbit makes an angle $i$ w.r.t the plane of the sky. Star 1 (mass $m_{1}$) is located on the outer orbit and Star 2 (mass $m_{2}$) is located in the inner orbit.

![Tux, the Linux mascot](/problems/ioaajr-24-10-pb-1.png)
![Tux, the Linux mascot](/problems/ioaajr-24-10-pb-2.png)
1. The binary mass function is an expression which depends upon only the observable quantities such as radial velocity and period. Find the binary mass function for both star 1 and star 2.
2. Use your expression in (1) to estimate the masses for the stars. Is your estimate exact, a lower-limit or an upper-limit?



## Hint







## Solution



1. We know $v_{1}=\omega a_{1}$ and $v_{2}=\omega a_{2}$.

From Kepler's Third law: $P^{2}=\frac{4\pi^{2}}{GM}a^{3}$ where $M=m_{1}+m_{2}$ and $a=a_{1}+a_{2}$.

We know that $P=\frac{2\pi}{\omega}$, $a_{1}=\frac{m_{2}}{m_{1}+m_{2}}a$, and $a_{2}=\frac{m_{1}}{m_{1}+m_{2}}a$.

Replacing these in Kepler's equation we get:

$$G(m_{1}+m_{2})=4\pi^{2}\frac{\omega^{2}}{4\pi^{2}}\frac{(m_{1}+m_{2})^{3}}{m_{2}^{3}}a_{1}^{3}$$

$$\frac{m_{2}^{3}}{(m_{1}+m_{2})^{2}}=(\omega a_{1})^{3}\frac{P}{2\pi G}$$

When we observe the star we can't measure the real orbital velocity but the component of it as the plane of orbit and astronomer line of sight have angle $i$, thus

$$\frac{m_{2}^{3}}{(m_{1}+m_{2})^{2}}\sin^{3}i=(v_{1,\text{obs}})^{3}\frac{P}{2\pi G}$$

which is the required mass function for star 1, where $v_{1,\text{obs}}$ is maximum observed orbital velocity.

Similarly we can write the mass function for star 2:

$$\frac{m_{1}^{3}}{(m_{1}+m_{2})^{2}}\sin^{3}i=(v_{2,\text{obs}})^{3}\frac{P}{2\pi G}$$

2. We know $\frac{v_{1}}{v_{2}}=\frac{m_{2}}{m_{1}}$.

From the radial velocity graph we see that $\frac{v_{1,\text{obs}}}{v_{2,\text{obs}}}=\frac{75}{50}=1.5$, thus $m_{2}=1.5m_{1}$, period $P=40\text{ days}$ and $v_{1,\text{obs}}=75\text{ km/s}$.

For the minimum mass estimate we consider $\sin i = 1$. Putting these values into the mass function:

$$0.54m_{1}=1.74M_{\odot} \Rightarrow m_{1}=3.2M_{\odot}$$

$$m_{2}=1.5m_{1}=4.9M_{\odot}$$

Since we assumed $\sin i = 1$ (the maximum possible value of $\sin i$), this calculated value represents a **lower limit** for the masses of the stars.

---
