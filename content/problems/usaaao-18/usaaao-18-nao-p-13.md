---
id: usaaao-18-nao-p-13
title: Sualocin and Rotanev seen from another planet
contest: USAAAO
year: 2018
round: NAO
topics: [Spherical astronomy, Magnitudes]
difficulty: 4
answer: a) $\approx 1.41^\circ$, b) $\approx 47.0$ pc, c) $\approx 177.7^\circ$, d) $\approx 54$ times
---

## Problem
The star Sualocin (RA: $20^h39.6^m$, Dec: $15^\circ54.7'$, absolute magnitude $-0.4$) is about $78$ pc away from our solar system, and the star Rotanev (RA: $20^h37.5^m$, Dec: $14^\circ35.7'$, absolute magnitude $1.6$) is about $31$ pc away. An alien astronomer is on a planet with Earth's mass and radius orbiting Rotanev. The planet has a uniform albedo of $0.3$.

(a) What is the angular distance between Sualocin and Rotanev?

(b) What is the distance between these stars in parsecs?

(c) On the alien's planet, what is the angular separation in the sky between Sualocin and our Sun?

(d) How much greater is the flux received by the planet from Sualocin than that received from our Sun?

## Solution
The official solution file gives no answer for this question; the following is a direct calculation.

**(a)** $\Delta\alpha = 2.1^m = 0.525^\circ$ and $\Delta\delta = 1.317^\circ$. The separation is small, so
$$\theta \approx \sqrt{(\Delta\alpha\cos\bar\delta)^2 + (\Delta\delta)^2} = \sqrt{0.507^2 + 1.317^2} = 1.41^\circ$$

**(b)** By the law of cosines,
$$d = \sqrt{78^2 + 31^2 - 2\times78\times31\cos1.41^\circ} = 47.0\text{ pc}$$

**(c)** In the triangle Sun, Rotanev, Sualocin, the angle at Rotanev is opposite the longest side ($78$ pc), so it is obtuse. The law of sines gives
$$\sin\beta = \frac{78\sin1.41^\circ}{47.0} = 0.0409 \;\Rightarrow\; \beta = 180^\circ - 2.34^\circ \approx 177.7^\circ$$

**(d)** Take the absolute magnitude of the Sun as $4.83$. From Rotanev, the apparent magnitudes are
$$m_{Su} = -0.4 + 5\log_{10}\frac{47.0}{10} = 2.96, \qquad m_\odot = 4.83 + 5\log_{10}\frac{31}{10} = 7.29$$
$$\frac{F_{Su}}{F_\odot} = 10^{0.4(7.29 - 2.96)} \approx 54$$
