---
id: usaaao-25-r1-g-04
title: Total delta-v of a Hohmann transfer to eight times the radius
contest: USAAAO
year: 2025
round: First Round
topics: [Celestial mechanics]
difficulty: 2
answer: c
---
## Problem
Suppose a rocket around a star of mass $M$ wishes to execute an orbital transfer from a circular orbit with radius $R$ to a larger one with radius $8R$. One common way to do this is known as a Hohmann transfer, which has an intermediate elliptical orbit. This process requires two burns, with total delta-v $\Delta v = k\sqrt{\dfrac{GM}{R}}$ for some $k$. Assuming instantaneous burns, compute $k$.

a) $1-\frac{1}{2\sqrt{2}}$
b) $\frac{1}{2}-\frac{1}{2\sqrt{2}}$
c) $\frac{1}{6}+\frac{1}{2\sqrt{2}}$
d) $\frac{3}{\sqrt{10}}-\frac{1}{2}$
e) $\frac{3}{\sqrt{10}}-\frac{1}{4}$

## Solution
Solve generally for a final radius $\alpha R$ and then set $\alpha = 8$. The vis-viva equation is

$$
v = \sqrt{GM\left(\frac{2}{r}-\frac{1}{a}\right)}
$$

The transfer ellipse has $a = (\alpha+1)R/2$. The first burn at $r = R$ is

$$
\Delta v_1 = \sqrt{\frac{GM}{R}}\left(\sqrt{\frac{2\alpha}{\alpha+1}}-1\right)
$$

and the second at $r = \alpha R$ is

$$
\Delta v_2 = \sqrt{\frac{GM}{R}}\,\frac{1}{\sqrt{\alpha}}\left(1-\sqrt{\frac{2}{\alpha+1}}\right)
$$

Adding them and setting $\alpha = 8$ gives $k = \frac16 + \frac{1}{2\sqrt2}$.
