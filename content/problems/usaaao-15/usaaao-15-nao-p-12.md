---
id: usaaao-15-nao-p-12
title: Days for the Sun to reach right ascension 4 h
contest: USAAAO
year: 2015
round: NAO
topics: [Spherical astronomy, Coordinates]
difficulty: 3
answer: 63.0 days
numericToleranceAbs: 0.2
---
## Problem
On the vernal equinox, the Sun has a right ascension of 0 hours and a declination of $0^\circ$. Starting from the equinox, calculate the number of days, to the nearest tenth, that it takes for the Sun to have a right ascension of 4 hours. Assume a perfectly circular orbit and that the Earth is inclined $23.5^\circ$ to the ecliptic plane.

## Solution
Dividing the year by 6 is wrong: the Sun moves uniformly along the ecliptic, not along the equator. Spherical trigonometry gives the ecliptic longitude $\lambda$ for right ascension $\alpha = 60^\circ$:

$$\tan\lambda = \frac{\tan\alpha}{\cos\varepsilon} = \frac{\tan60^\circ}{\cos23.5^\circ} \Rightarrow \lambda = 62.1^\circ$$

$$t = \frac{62.1}{360}\times365 = 63.0\text{ days}$$
