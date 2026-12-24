---
id: usaaao-19-nao-p-09
title: Great circle route from Boston to Beijing
contest: USAAAO
year: 2019
round: NAO
topics: [Coordinates, Spherical astronomy]
difficulty: 3
answer: a) $\approx 10840$ km, b) $\approx 0.47$
numericParts: [{"label": {"en": "(a) Shortest distance", "ro": "(a) Distanța minimă"}, "value": 10837, "unit": "km", "tolerance": 0.01}, {"label": {"en": "(b) Fraction of the path inside the Arctic circle", "ro": "(b) Fracția din drum aflată în interiorul Cercului Polar"}, "value": 0.473, "toleranceAbs": 0.01}]
---

## Problem
(a) Find the shortest distance from Boston ($42.3601^\circ$ N, $71.0589^\circ$ W) to Beijing ($39.9042^\circ$ N, $116.4074^\circ$ E) traveling along the Earth's surface. Assume that the Earth is a uniform sphere of radius 6371 km.

(b) What fraction of the path lies within the Arctic circle (north of $66.5608^\circ$ N)?

## Solution
**(a)** The difference in longitude is $360^\circ - (116.4074^\circ + 71.0589^\circ) = 172.5337^\circ$. Put Boston in the $xz$ plane, with $z$ along the rotation axis. The unit vectors of the two cities are
$$\vec r_1 = (0.738925,\ 0,\ 0.673788), \qquad \vec r_2 = (-0.760614,\ 0.0996817,\ 0.641506)$$
so $\cos\theta = \vec r_1\cdot\vec r_2 = -0.129798$ and $\theta = 97.458^\circ = 1.701$ rad. The distance is $D = R\theta = 10840$ km.

**(b)** The great circle lies in the plane $(\vec r_1\times\vec r_2)\cdot\vec x = 0$. Intersect it with the unit sphere at the height of the Arctic circle, $z = \sin66.5608^\circ = 0.917483$. The two intersection points have a dot product of $0.6929$, so they are $46.14^\circ$ apart along the path. The fraction is
$$\frac{46.14}{97.458} = 0.47$$
