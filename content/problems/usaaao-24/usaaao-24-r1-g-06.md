---
id: usaaao-24-r1-g-06
title: Angular momenta of two planets at an orbit intersection
contest: USAAAO
year: 2024
round: First Round
topics: [Celestial mechanics]
difficulty: 3
answer: b
---
## Problem
![Orbits of planets CJ and DDP around a star](/problems/usaaao-24-r1-g-06-orbits.png)

Newly discovered planets DDP and CJ are found to orbit a nearby star, as shown in the figure above. Planet CJ has a circular orbit with a radius of $2d$, while planet DDP moves in an elliptical orbit with an aphelion of $d$ and a perihelion of $5d$ (as printed; the closest distance is $d$ and the farthest $5d$). Their orbits intersect at location B in the figure. Additionally, through external analysis, planet DDP is found to be three times more massive than planet CJ. From the perspective of the star, what is the ratio of the angular momentum of planet DDP when it passes through point B to the angular momentum of planet CJ when it passes through point B? You may assume that the masses of both planets are significantly smaller than the mass of the star they orbit.

a) $\dfrac{3\sqrt{3}}{2}$
b) $\sqrt{\dfrac{15}{2}}$
c) $2\sqrt{3}$
d) $\sqrt{30}$
e) $\sqrt{\dfrac{10}{3}}$

## Solution
Angular momentum is constant along each orbit and equals $m\sqrt{GM p}$, where $p$ is the semi-latus rectum. For CJ, $p = 2d$. For DDP, with closest and farthest distances $d$ and $5d$,

$$
p = \frac{2 r_p r_a}{r_p + r_a} = \frac{5d}{3}
$$

Therefore

$$
\frac{L_{DDP}}{L_{CJ}} = 3\sqrt{\frac{5d/3}{2d}} = \sqrt{\frac{15}{2}}
$$
