---
id: usaaao-24-nao-p-02
title: Density of the dust causing the gegenschein
contest: USAAAO
year: 2024
round: NAO
topics: [Photometry, Planetary science, Magnitudes]
difficulty: 3
answer: about $9.7\times10^{12}$ particles per square arcsecond
numericAnswer: 9.71e12
numericUnit: \text{particles}/\text{arcsec}^2
numericRange: [4.4e12, 1.07e13]
---
## Problem
David the astronomy enthusiast loves looking at stars! Specifically, he particularly enjoys looking at stars on the ecliptic. One day, he is out stargazing at midnight (local solar time) and looks at the antisolar point (the point on the celestial sphere exactly opposite to the Sun). He notices a faint glow of magnitude $12\ \mathrm{mag/arcsec^2}$, and after some research he concludes that this is caused by a phenomenon known as gegenschein, where Solar System dust is lit up by the Sun and reflects some light back towards Earth. These particles are in an orbit of 2.06 AU around the Sun. Assuming the radii of these particles are around 1 cm and their albedo is 0.14, estimate the density of these particles. Express your answer in particles per square arcsecond.

## Solution
The luminosity of one square arcsecond of the source follows from

$$
M - M_\odot = -2.5\log_{10}\frac{L}{L_\odot}, \qquad m - M = 5\log_{10}\frac{r}{10\ \mathrm{pc}}
$$

so that

$$
L = L_\odot\left(\frac{r}{10\ \mathrm{pc}}\right)^2 10^{(M_\odot - m)/2.5} = 1.37\times10^{11}\ \mathrm{W}
$$

where $r = 1.06$ AU, since the particles are directly opposite to the Sun.

One particle reflects the solar flux falling on its cross section times its albedo $a$:

$$
L_p = \frac{L_\odot}{4\pi R^2}\,a\pi r_p^2 = 0.0141\ \mathrm{W}
$$

with $R = 2.06$ AU and $r_p = 1$ cm. Dividing,

$$
\frac{1.37\times10^{11}}{0.0141} = 9.71\times10^{12}\ \mathrm{particles/arcsec^2}
$$

One could reasonably divide this by two because the light is not scattered isotropically but mostly back towards the Earth. This and other reasonable assumptions are accepted.
