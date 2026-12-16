---
id: usaaao-22-nao-p-07
title: Meteorite colliding with a space station
contest: USAAAO
year: 2022
round: NAO
topics: [Celestial mechanics]
difficulty: 5
answer: a) $v = \frac{\sqrt{3m_2^2-2(m_1+m_2)^2}}{m_1}\sqrt{\frac{GM}{R}}$, b) $v = \frac{\sqrt{2(m_1+m_2)^2-m_2^2}}{m_1}\sqrt{\frac{GM}{R}}$, $\theta = 2\arccos\frac{m_2}{\sqrt2(m_1+m_2)}$
---

## Problem

A meteorite that is radially approaching the Earth collides with a space station that revolves around the Earth in a circular orbit with radius $R$. For all parts of the question, express your results in terms of the mass $M$ of the Earth, the gravitational constant $G$, the mass $m_1$ of the meteorite, and the mass $m_2$ of the space station.

(a) Assume that, after the impact, the meteorite and the space station form a conglomerate that moves in a closed orbit which approaches the center of the Earth at a minimum distance $R/2$. State what the shape of the orbit of the conglomerate is and determine: (i) the speed of the meteorite just before the collision, (ii) the minimum and maximum speeds of the conglomerate, (iii) the maximum distance of the conglomerate from the center of the Earth. Determine the condition that $m_1$ and $m_2$ must obey so that the aforementioned scenario is possible.

(b) Determine the minimum speed that the meteorite should have just before the collision so that the conglomerate moves in an open orbit after the impact. For this minimum value of the speed of the meteorite, state what the shape of the orbit of the conglomerate would be and determine (i) the maximum speed of the conglomerate, (ii) its minimum distance from the center of the Earth, (iii) the angle traversed by the orbital radius from the moment of the collision until the moment when the conglomerate approaches the center of the Earth to minimum distance.

## Solution

**(a)** The orbit is an ellipse. Momentum conservation gives the radial and tangential velocity components of the conglomerate just after the collision, where $v$ is the meteorite speed:

$$v_r = \frac{m_1}{m_1+m_2}\,v, \qquad v_t = \frac{m_2}{m_1+m_2}\sqrt{\frac{GM}{R}}$$

Angular momentum conservation, $v_tR = v_{max}R/2$, gives

$$v_{max} = \frac{2m_2}{m_1+m_2}\sqrt{\frac{GM}{R}}$$

Energy conservation per unit mass,

$$\frac12 v_{max}^2 - \frac{GM}{R/2} = \frac12(v_r^2+v_t^2) - \frac{GM}{R}$$

then yields

$$v = \frac{\sqrt{3m_2^2 - 2(m_1+m_2)^2}}{m_1}\sqrt{\frac{GM}{R}}$$

which requires $\sqrt3\,m_2 > \sqrt2\,(m_1+m_2)$, that is $m_1 < \left(\sqrt{3/2}-1\right)m_2$.

The semi-major axis follows from $\frac1a = \frac{2}{r_{min}} - \frac{v_{max}^2}{GM}$:

$$a = \frac{R}{4}\,\frac{(m_1+m_2)^2}{(m_1+m_2)^2 - m_2^2}$$

so

$$r_{max} = 2a - \frac R2 = \frac R2\,\frac{m_2^2}{(m_1+m_2)^2 - m_2^2}$$

and, from $v_{min}r_{max} = v_{max}r_{min}$,

$$v_{min} = \frac{2m_1(m_1+2m_2)}{m_2(m_1+m_2)}\sqrt{\frac{GM}{R}}$$

**(b)** The limiting open orbit is a parabola, $v_r^2+v_t^2 = 2GM/R$, so

$$v = \frac{\sqrt{2(m_1+m_2)^2 - m_2^2}}{m_1}\sqrt{\frac{GM}{R}}$$

From $v_{max}^2 = 2GM/r_{min}$ and $v_{max}r_{min} = v_tR$:

$$v_{max} = \frac{2(m_1+m_2)}{m_2}\sqrt{\frac{GM}{R}}, \qquad r_{min} = \frac{m_2^2}{2(m_1+m_2)^2}\,R$$

For a parabola $r = \frac{2r_{min}}{1+\cos\theta}$, so $\cos^2\frac\theta2 = \frac{r_{min}}{r}$, and at $r = R$

$$\theta = 2\arccos\sqrt{\frac{r_{min}}{R}} = 2\arccos\frac{m_2}{\sqrt2\,(m_1+m_2)}$$
