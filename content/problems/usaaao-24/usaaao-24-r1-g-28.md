---
id: usaaao-24-r1-g-28
title: Landing site of a flight with a wrong latitude
contest: USAAAO
year: 2024
round: First Round
topics: [Spherical astronomy, Coordinates]
difficulty: 3
answer: d
---
## Problem
Moving into MIT for the start of the spring semester, Austin is flying from Lubbock, Texas $(33.58^\circ\mathrm{N}, 101.84^\circ\mathrm{W})$ to Boston, MA $(42.36^\circ\mathrm{N}, 71.06^\circ\mathrm{W})$. However, when he lands he finds that he is not in Boston. The pilots entered the latitude coordinate incorrectly! But Austin remembers that the plane left Lubbock at a bearing of $63^\circ$. Assume that the flight still took the shortest path to the current destination. Where is Austin now?

a) $(51.46^\circ\mathrm{N}, 71.06^\circ\mathrm{W})$
b) $(48.46^\circ\mathrm{N}, 71.06^\circ\mathrm{W})$
c) $(45.46^\circ\mathrm{N}, 71.06^\circ\mathrm{W})$
d) $(41.46^\circ\mathrm{N}, 71.06^\circ\mathrm{W})$
e) $(39.46^\circ\mathrm{N}, 71.06^\circ\mathrm{W})$

## Solution
Consider the spherical triangle with vertices Lubbock, the new location and the North Pole. The side from Lubbock to the pole is $56.42^\circ$, the angle at the pole is $101.84^\circ - 71.06^\circ = 30.78^\circ$, and the angle at Lubbock is $63^\circ$. With $x$ the side from the pole to the new location, the four-parts formula gives

$$
\cos 56.42^\circ\cos 30.78^\circ = \sin 56.42^\circ\cot x - \sin 30.78^\circ\cot 63^\circ
$$

so $x = 48.54^\circ$ and the latitude is $90^\circ - 48.54^\circ = 41.46^\circ$ N.
