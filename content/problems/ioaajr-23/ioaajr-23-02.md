
---
id: ioaajr-23-02

title: Planet Orbits

contest: IOAA-jr

year: 2023

round: Theory

topics: [Kepler's Laws, Orbital Mechanics, Transits]

difficulty: 3

answer: 6 October 2023, 7:14 pm

---

## Problem

Two planets, A and B, orbit a star S in circular, coplanar orbits, in the same direction. The orbital radius of planet A is 9 times smaller than the orbital radius of planet B. The orbital period of planet A is 10 Earth days. An astronomer on Earth realizes that at 10:00 am on 26/9/2023, an observer on planet B would observe a transit of planet A in front of star S. When is the next transit due to planet A to be seen by an observer on planet B?

(All dates/times are given on Earth times).

The masses of planets A and B are very small compared to the mass of star S.

## Hint



## Solution

![Tux, the Linux mascot](/problems/ioaajr-23-02-sol-1.png)


The ratio of the orbits is 9, therefore, according to Kepler’s law is the ratio of the squares of the periods is equal to the ratio of the cubes of the radii of the orbits:

$$(r_1/r_2)^3=(P_1/P_2)^2$$

Substituting the numbers, we obtain the period of planet 2:

$$P_2=P_1(r_2/r_1)^{3/2}=10\cdot3^3=270\text{ days.}$$

The angular velocity is defined as $\omega=2\pi/P$ and the orbital phase is $\varphi=\omega t$.

A transit will occur when $\varphi_1-\varphi_2=2k\pi$, with $k$ being an integer. The first one will occur for $k=1$. Therefore:

$$2\pi t(1/10-1/270)=2\pi,\quad t=10.3846\text{ days}=10\text{ days }9\text{ hours and }14\text{ minutes}$$

after the original one, thus on 6 October 2023, 7:14 pm.
