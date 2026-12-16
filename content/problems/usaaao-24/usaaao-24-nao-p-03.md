---
id: usaaao-24-nao-p-03
title: Stars arranged as a dodecahedron around the Earth
contest: USAAAO
year: 2024
round: NAO
topics: [Spherical astronomy, Coordinates]
difficulty: 3
answer: $\delta_Z \approx 37.38^\circ$
---
## Problem
Astronomer Evan noticed that there is a group of stars $\{X_1, X_2, \ldots, X_{12}\}$ which forms a perfect dodecahedron around the Earth.

![A regular dodecahedron](/problems/usaaao-24-nao-p-03-dodecahedron.png)

Evan went outside to observe some of these stars. At a particular moment in time, he computed the angle

$$
\delta_Z = \max(ZX_{a_1}, ZX_{a_2}, ZX_{a_3}, ZX_{a_4}, ZX_{a_5}),
$$

where $Z$ is his zenith and $\{a_1, a_2, \ldots, a_5\}\subset\{1,\ldots,12\}$ are the indices of the five closest stars in angular distance to $Z$. Compute the minimum possible value of $\delta_Z$ that he could have observed.

Note that $\delta_Z$ is not a declination.

## Solution
Note on the statement: a regular dodecahedron has 20 vertices (and 12 faces), so the stars are meant to be at its vertices and the count of 12 is a misprint. The official solution uses the vertices.

$\delta_Z$ is smallest when $Z$ points to the center of a pentagonal face $ABCDE$. Then $\delta_Z = ZA = ZB = ZC = ZD = ZE = X$. Anywhere else, the fifth closest star is farther than $X$.

In the spherical triangle $ZAE$ the angle at $Z$ is $72^\circ$, and since three faces meet at each vertex with angle $120^\circ$ between them, the angles at $A$ and $E$ are $60^\circ$. Halving this triangle gives a right spherical triangle with angles $36^\circ$ at $Z$ and $60^\circ$ at $A$, with hypotenuse $X$. Therefore

$$
\cos X = \cot 36^\circ\cot 60^\circ \implies X \approx 37.38^\circ
$$
