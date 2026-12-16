---
id: usaaao-25-r1-g-05
title: Eccentricity from the semi-latus rectum
contest: USAAAO
year: 2025
round: First Round
topics: [Celestial mechanics]
difficulty: 2
answer: b
---
## Problem
It may be useful to know that the semi-latus rectum of an ellipse is the distance between one of its foci and the point on the ellipse immediately above or below it, as shown in the diagram below.

![Ellipse with its axes and semi-latus rectum](/problems/usaaao-25-r1-g-05-ellipse.png)

Consider a highly eccentric planet with a semi-latus rectum that is nearly a hundred times smaller than its semi-major axis. What is its eccentricity?

a) 0.99
b) 0.995
c) 0.9999
d) 0.99995
e) 0.999999

## Solution
Take the right triangle formed by the two foci and the end of the semi-latus rectum $\ell$. If $y$ is the distance from that point to the other focus, then $y^2 - \ell^2 = 4a^2e^2$ and, by the definition of the ellipse, $y+\ell = 2a$. Dividing the first by the second, $y - \ell = 2ae^2$, so $\ell = a(1-e^2)$. Hence

$$
e = \sqrt{1-\frac{\ell}{a}} \approx 1-\frac{\ell}{2a} = 0.995
$$

(The official solution misprints the first equation as $y^2 = \ell^2 = 4a^2e^2$.)
