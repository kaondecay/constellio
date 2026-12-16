---
id: usaaao-21-r1-g-09
title: Stellar velocities in an open cluster from the virial theorem
contest: USAAAO
year: 2021
round: First Round
topics: [Celestial mechanics, Stellar physics]
difficulty: 3
answer: e (official key: e; disputed, the key uses the angular diameter as the radius)
---

## Problem

A stable open cluster of about $N = 1000$ sun-like stars has an angular diameter of $\theta = 30$ arc minutes and distance of $d = 500$ pc. Assuming the cluster can be approximated by a sphere of uniform density, estimate the average velocities of stars in the cluster.

The gravitational potential energy of a sphere of uniform density and radius $r$ is

$$U_{sphere} = -\frac{3}{5}\frac{G M_{sphere}^2}{r}$$

a) 507 m/s
b) 643 m/s
c) 894 m/s
d) 1021 m/s
e) 771 m/s

## Solution

For a system in equilibrium the virial theorem states $2\langle K\rangle = -\langle U\rangle$. With total mass $M = N M_\odot$,

$$M\langle v^2\rangle = \frac{3}{5}\frac{G M^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{3GM}{5r}}$$

The angular diameter is $30\prime$, so the angular radius is $15\prime$ and $r = (500\ \text{pc})\tan 15\prime \approx 2.18\ \text{pc} \approx 6.7\times10^{16}$ m. This gives

$$v \approx 1.09\times10^{3}\ \text{m/s}$$

which is not exactly among the choices.

**Note on the official key.** The official solution takes $r = \theta d \approx 1.35\times10^{17}$ m, which is the diameter of the cluster, and obtains $771$ m/s (choice e).
