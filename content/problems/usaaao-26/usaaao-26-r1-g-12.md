---
id: usaaao-26-r1-g-12
title: Light curve of a central transit of Jupiter
contest: USAAAO
year: 2026
round: First Round
topics: [Exoplanets, Photometry]
difficulty: 3
answer: a
---
## Problem
An extraterrestrial form of life from a distant planetary system observed a transit of Jupiter across the Sun. The transit was central, which means that the center of Jupiter's disk intersected with the center of the Sun's disk throughout the transit. Neglecting the effect of limb darkening, which of the light curves below could correspond to the transit of Jupiter seen by the extraterrestrial?

The $x$-axis on the plots corresponds to the time difference in hours from the middle of the transit, and the $y$-axis corresponds to the apparent bolometric magnitude of the star.

**Light curve A**

![Light curve A](/problems/usaaao-26-r1-g-12-curve-a.png)

**Light curve B**

![Light curve B](/problems/usaaao-26-r1-g-12-curve-b.png)

**Light curve C**

![Light curve C](/problems/usaaao-26-r1-g-12-curve-c.png)

**Light curve D**

![Light curve D](/problems/usaaao-26-r1-g-12-curve-d.png)

**Light curve E**

![Light curve E](/problems/usaaao-26-r1-g-12-curve-e.png)

a) Light curve A
b) Light curve B
c) Light curve C
d) Light curve D
e) Light curve E

## Solution
The depth of the transit is

$$
\Delta m = -2.5\log\frac{R_\odot^2-R_J^2}{R_\odot^2} = 1.15\times10^{-2}
$$

(The absolute magnitudes depend on the distance of the observer; only the change matters.)

Jupiter's orbital speed is $v = \sqrt{GM_\odot/a}\approx 1.3\times10^4$ m/s, so the time from first to fourth contact is

$$
\Delta t_{14} = \frac{2(R_\odot+R_J)}{v}\approx 1.2\times10^5\ \mathrm{s}\approx 33\ \mathrm{h}
$$

and from first to second contact $\Delta t_{12} = 2R_J/v\approx 3$ h. Only light curve A has the correct depth, duration and contact intervals.
