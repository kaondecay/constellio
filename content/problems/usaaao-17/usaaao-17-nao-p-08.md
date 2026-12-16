---
id: usaaao-17-nao-p-08
title: Mass transfer from a star to a neutron star
contest: USAAAO
year: 2017
round: NAO
topics: [Binaries and Variables, Celestial mechanics]
difficulty: 4
answer: $r_{min} = \frac{r_0}{1+v_0\sqrt{r_0/GM}}$, $r_{max} = \frac{r_0}{1-v_0\sqrt{r_0/GM}}$
---
## Problem
Many of the stars in our Universe are in binary systems. A particular type of binary star consists of a regular star with mass $m_0$ and radius $R$ and a neutron star, with a much higher mass $M$ (but far more compact). The two stars will move around their common center of mass.

Assume that the neutron star is much more massive than the regular star ($M \gg m_0$) such that the regular star is rotating around the neutron star on a circular orbit with radius $r_0$ and speed $v$. The regular star starts to lose gas (with mass $\Delta m$) towards the neutron star with a relative velocity $v_0$ with respect to the regular star (see the figure).

![Gas leaving the regular star towards the neutron star](/problems/usaaao-17-nao-p-08-binary.png)

(a) Approximating that the neutron star is dominating the gravitational potential of the binary system and neglecting any changes in the orbit of the regular star, determine the minimum distance $r_{min}$ that the gas will reach with respect to the neutron star.

(b) Find the maximum distance $r_{max}$ of the gas with respect to the neutron star.

## Solution
The gas has velocity $v_0$ radially with respect to the regular star, which moves tangentially at speed $v = \sqrt{GM/r_0}$. Its speed $u$ about the neutron star satisfies

$$u^2 = v^2 + v_0^2 = \frac{GM}{r_0} + v_0^2$$

Angular momentum conservation, with pericentre and apocentre of the gas orbit:

$$r_{min}v_{max} = r_{max}v_{min} = r_0v$$

Energy conservation:

$$-\frac{GM}{r_0} + \frac{u^2}{2} = -\frac{GM}{r_{min}+r_{max}}$$

So the semi-major axis of the gas orbit about the neutron star is

$$a = \frac{r_{min}+r_{max}}{2} = \frac{GMr_0}{GM - v_0^2r_0}$$

Combining the two conservation laws gives $2r_{max}r_{min} = 2ar_0$, so both distances are roots of

$$r^2 - 2ar + ar_0 = 0, \qquad r = a \pm\sqrt{a^2 - ar_0}$$

The smaller and larger roots are

$$r_{min} = \frac{r_0}{1 + v_0\sqrt{\frac{r_0}{GM}}}, \qquad r_{max} = \frac{r_0}{1 - v_0\sqrt{\frac{r_0}{GM}}}$$

with $r_{min} < r_0 < r_{max}$.
