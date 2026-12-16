---
id: usaaao-24-r1-g-01
title: Sun at the end of MIT's infinite corridor
contest: USAAAO
year: 2024
round: First Round
topics: [Spherical astronomy, Coordinates, Time]
difficulty: 3
answer: b
---
## Problem
David is walking down MIT's infinite corridor (latitude $42^\circ 21' 33''$) when he suddenly sees the Sun aligning with the window at the end of the corridor. Being the observational master he is, David immediately pulls out his compass and measures the Sun to be at an azimuth of $245.81^\circ$. Forgetting to bring his jacket, he is painfully reminded as he walks outside that it has been less than 6 months since the previous winter solstice. Which of the following choices is closest to the current date? Assume the corridor is parallel to the surface of the Earth.

a) January 15
b) January 30
c) February 15
d) March 20
e) April 1

## Solution
The corridor is horizontal, so the Sun is at altitude $0^\circ$. In the triangle formed by the zenith, the north celestial pole and the Sun, with azimuth $A = 245.81^\circ$ and latitude $l = 42.36^\circ$, the cosine rule gives

$$
\sin\delta = \cos A\,\cos l \implies \delta = -17.63^\circ
$$

The ecliptic longitude of the Sun follows from $\sin\delta = \sin\varepsilon\,\sin\lambda$ with $\varepsilon = 23.44^\circ$. The Sun is between the winter solstice and the vernal equinox, about $49.6^\circ$ before the equinox. This corresponds to

$$
\frac{49.6^\circ}{360^\circ}\times 365.25 \approx 50 \text{ days}
$$

before March 20, so the date is closest to January 30.

(The official solution quotes $47.64^\circ$ and 48 days; the small arithmetic slip does not change the answer.)
