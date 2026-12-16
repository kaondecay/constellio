---
id: usaaao-14-nao-p-02
title: Circumpolar stars and maximum azimuth
contest: USAAAO
year: 2014
round: NAO
topics: [Spherical astronomy]
difficulty: 3
answer: b) $\delta > 90^\circ - \Phi$, c) $A_{max} = \arcsin\left(\cos\delta/\cos\Phi\right)$
---
## Problem
Circumpolar stars are stars that never set below the horizon. Consider such a star with declination $\delta$, as seen by a northern observer at latitude $\Phi$.

(a) Draw a figure that illustrates the motion of such a star in the sky. Label all relevant angles.

(b) Find the condition $\delta$ and $\Phi$ must fulfill for the star to be circumpolar.

(c) Write an expression (in terms of $\delta$ and $\Phi$) for the maximum azimuth of a circumpolar star that cannot reach 180 degrees. (The azimuth of a star is its angle from north.)

## Solution
(a) The star moves on a small circle centred on the north celestial pole $P$, with angular radius $90^\circ - \delta$. The pole stands at an altitude $\Phi$ above the north point of the horizon, an angle $90^\circ - \Phi$ from the zenith $Z$. The whole circle lies above the horizon, and the star goes around it counterclockwise as seen facing north.

(b) The lower culmination must be above the horizon, so the polar distance must be smaller than the altitude of the pole: $90^\circ - \delta < \Phi$, that is

$$\delta + \Phi > 90^\circ$$

(c) The azimuth cannot reach $180^\circ$ if the star culminates north of the zenith, which means $\delta > \Phi$. The azimuth is greatest when the vertical circle through the star $S$ is tangent to its diurnal circle, so the angle $ZSP$ is $90^\circ$. The spherical sine rule in triangle $ZPS$ gives

$$\frac{\sin A_{max}}{\sin(90^\circ - \delta)} = \frac{\sin 90^\circ}{\sin(90^\circ - \Phi)}$$

$$A_{max} = \arcsin\left(\frac{\cos\delta}{\cos\Phi}\right)$$
