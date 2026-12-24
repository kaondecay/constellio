---
id: usaaao-15-nao-p-11
title: Parallax from an exoplanet orbit
contest: USAAAO
year: 2015
round: NAO
topics: [Distance Ladder, Celestial mechanics]
difficulty: 4
answer: $d \approx 39$ pc
numericAnswer: 38.7
numericUnit: pc
numericTolerance: 0.05
---
## Problem
Planet A orbits around Star A of mass $M = 0.54\,M_\odot$ with a period of $P = 6$ Earth years. Astronomers on this planet want to measure the distance of a distant Star B which happens to lie along the semi-major axis of Planet A's orbit, on the side of perihelion. They choose to do so using parallax, by noting the position of Star B with respect to the background stars at two different points in the orbit. These two points, X and Y, are located such that XY is perpendicular to the semi-major axis, and intersects it at the focus, i.e. where Star A is located. Astronomers measure the angle that Star B appears to change from X to Y as $\theta = 0.05''$. If Planet A is 0.537 AU from Star A at perihelion, what is the distance to Star B in parsecs?

## Solution
**Note:** The official solution gives $49.0$ pc, which is wrong: it takes $2.135$ AU as the aphelion distance and finds $e = 0.3$, while the aphelion is at $2a - 0.537 = 4.84$ AU and $e = 0.80$. The answer box accepts only the correct value, $\approx 38.7$ pc.

The baseline XY is the latus rectum of the ellipse.

$$a = (MP^2)^{1/3} = (0.54\times36)^{1/3} = 2.69\text{ AU}$$

$$e = 1 - \frac{0.537}{2.69} = 0.80$$

$$XY = 2a(1-e^2) = 1.93\text{ AU}$$

The angle $\theta$ is the total shift over this baseline, so

$$d = \frac{XY\,(\text{AU})}{\theta\,('')}\text{ pc} = \frac{1.93}{0.05} \approx 39\text{ pc}$$
