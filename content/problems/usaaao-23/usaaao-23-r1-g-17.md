---
id: usaaao-23-r1-g-17
title: Latitude from the area of a polar spherical triangle
contest: USAAAO
year: 2023
round: First Round
topics: [Spherical astronomy]
difficulty: 4
answer: e
---

## Problem

The fictional towns of Baia and Caia are located at $(66.56^\circ N, 67.55^\circ E)$ and $(\delta, 18.95^\circ E)$, respectively. It is known that the spherical triangle with vertices at Baia, Caia, and the North Pole covers 6.75% of Earth's surface. Compute $\delta$.

a) $66.56^\circ$ N
b) $55.25^\circ$ N
c) $23.44^\circ$ N
d) $55.25^\circ$ S
e) $66.56^\circ$ S

## Solution

Let $N$, $B$, $C$ be the pole, Baia and Caia. The area is the spherical excess times $R^2$, so

$$0.0675 = \frac{\angle N + \angle B + \angle C - \pi}{4\pi}$$

With $\angle N = 67.55^\circ - 18.95^\circ = 48.6^\circ \approx 0.848$ rad, this gives $\angle B + \angle C = \pi$. The two angles are supplementary, so $\sin B = \sin C$ and the sine law gives $\sin NC = \sin NB = \sin 23.44^\circ$. The solution with $NC = 180^\circ - 23.44^\circ = 156.56^\circ$ places Caia in the southern hemisphere: $\delta = 66.56^\circ$ S.
