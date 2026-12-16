---
id: usaaao-24-r1-g-30
title: Brightest apparent magnitude of the LARES satellite
contest: USAAAO
year: 2024
round: First Round
topics: [Magnitudes, Photometry]
difficulty: 3
answer: none of the choices (official key: b; question voided)
---
## Problem
This question was voided in the official paper.

Austin is observing LARES, a ball of diameter 36.4 cm made out of THA-18N which orbits 1450 km above the surface of the Earth, but now he is allowed to observe it at any declination. Assume that LARES is a uniform spherical ball, and for the purposes of this problem, assume that LARES is a perfect blackbody; i.e. THA-18N has an albedo of 0. What is the brightest apparent magnitude Austin can observe LARES? You can use the fact that the Sun's apparent magnitude is $-26.74$.

a) 6.78
b) 7.77
c) 8.76
d) 9.75
e) 10.74

## Solution
The intended model is that LARES re-radiates all the sunlight it absorbs isotropically and is closest, $d = 1450$ km, when overhead. With radius $r$, it receives $P = L_\odot r^2/(4\,\mathrm{AU}^2)$ and produces a flux $F = P/(4\pi d^2)$, so

$$
\frac{F_\odot}{F} = \frac{4d^2}{r^2}, \qquad m = m_\odot + 5\log_{10}\frac{2d}{r}
$$

With $r = 0.182$ m this gives $m\approx 9.3$ (bolometric), which is not among the choices. The official answer 7.77 results from using the diameter in place of the radius. In addition, a body with zero albedo would emit this power as thermal infrared radiation rather than visible light.
