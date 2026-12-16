---
id: usaaao-25-r1-g-25
title: Temperature of a resolved star
contest: USAAAO
year: 2025
round: First Round
topics: [Radiation, Magnitudes, Instruments]
difficulty: 3
answer: a
---
## Problem
Evan uses a telescope of focal distance $f = 1000$ mm to observe a star known to have a parallax $p = 50$ mas. Observing the CCD of the telescope, Evan notices that the star has a diameter $D = 0.1\ \mu\mathrm{m}$. Furthermore, he measures its apparent magnitude to be $m = 1$. What is the approximate temperature of this star? Please neglect the atmospheric seeing in your calculations.

a) 3000 K
b) 3500 K
c) 4000 K
d) 4500 K
e) 5000 K

## Solution
The distance is $d = 1/p = 20$ pc $= 6.17\times10^{17}$ m. The angular radius is $\theta = D/(2f) = 5\times10^{-8}$ rad, so $R = \theta d = 3.09\times10^{10}$ m. With $m_\odot = -26.74$, Pogson's equation gives

$$
\frac{4\pi R^2\sigma T^4}{4\pi d^2} = \frac{L_\odot}{4\pi a_\oplus^2}\,10^{0.4(m_\odot - m)}
$$

Solving for the temperature gives $T\approx 3000$ K.
