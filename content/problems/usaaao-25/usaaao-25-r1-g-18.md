---
id: usaaao-25-r1-g-18
title: Latitude from the angle between sunrise and sunset shadows
contest: USAAAO
year: 2025
round: First Round
topics: [Spherical astronomy]
difficulty: 3
answer: e
---
## Problem
Connor is stranded on an island and wishes to determine his latitude, but he only wakes up at sunrise and sunset. He constructs a vertical stick in the ground. On some day, he measures the angle between the shadows made at sunrise and sunset as $105^\circ$. Which of the following intervals of latitudes could Connor be in?

a) $(0^\circ\,\mathrm{N}, 10^\circ\,\mathrm{N})$
b) $(10^\circ\,\mathrm{N}, 20^\circ\,\mathrm{N})$
c) $(20^\circ\,\mathrm{N}, 30^\circ\,\mathrm{N})$
d) $(30^\circ\,\mathrm{N}, 40^\circ\,\mathrm{N})$
e) $(40^\circ\,\mathrm{N}, 50^\circ\,\mathrm{N})$

## Solution
The angle between the shadows equals the change in azimuth of the Sun from sunrise to sunset. In the triangle formed by the pole, the zenith and the Sun, with the Sun on the horizon, the azimuth $A$ from north satisfies

$$
\cos A = \frac{\sin\delta}{\cos\phi}
$$

The angle between the shadows is $2A$ or $360^\circ - 2A$. Setting it to $105^\circ$ gives $|\sin\delta| = \cos 52.5^\circ\cos\phi$. Since $|\delta|\le 23.44^\circ$, this requires $\cos\phi\le 0.654$, that is $\phi\ge 49.2^\circ$. Only the interval $40^\circ$ to $50^\circ$ contains such latitudes.
