---
id: usaaao-22-r1-g-24
title: Distance between Deneb and Albireo
contest: USAAAO
year: 2022
round: First Round
topics: [Coordinates, Distance Ladder]
difficulty: 3
answer: d
---

## Problem

Deneb is a very important star in the Northern hemisphere as it is one of the three stars in the Summer Triangle. Deneb ($\alpha$ Cyg) is also the brightest star in the Cygnus constellation. Knowing the following information calculate the distance between Deneb and Albireo ($\beta$ Cyg).

$$\begin{array}{|c|c|c|} \hline & \text{Deneb} & \text{Albireo} \\ \hline \text{Parallax } (\pi) & 2.29\ \text{mas} & 7.51\ \text{mas} \\ \hline \text{Declination } (\delta) & 45^\circ\,17' & 27^\circ\,57' \\ \hline \text{Right ascension } (\alpha) & 20\text{h}\,41\text{min} & 19\text{h}\,31\text{min} \\ \hline \end{array}$$

a) 569 pc
b) 102 pc
c) 432 pc
d) 317 pc
e) 459 pc

## Solution

The angular separation follows from the spherical law of cosines:

$$\cos\theta = \sin\delta_D\sin\delta_A + \cos\delta_D\cos\delta_A\cos\Delta\alpha \quad\Rightarrow\quad \theta \approx 22.2^\circ$$

The distances are $d_D = 1/\pi_D \approx 437$ pc and $d_A = 1/\pi_A \approx 133$ pc. The plane law of cosines gives

$$d = \sqrt{d_D^2 + d_A^2 - 2d_Dd_A\cos\theta} \approx 317\ \text{pc}$$
