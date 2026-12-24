---
id: usaaao-25-nao-p-03
title: Travel time of a solar sail to Jupiter's orbit
contest: USAAAO
year: 2025
round: NAO
topics: [Celestial mechanics, Radiation]
difficulty: 3
answer: about 16 to 17 days
numericAnswer: 16.6
numericUnit: days
numericRange: [15.5, 17.5]
---
## Problem
Consider a hypothetical solar sail that starts its trajectory just outside the surface of the Sun and aims to reach Jupiter's orbit. This is a square sail with a side length of $l = 50$ m, a mass of $m = 2.0$ kg, and a reflectivity of $\eta = 85\%$. The remaining 15% of the photons are absorbed by the sail. In order to simplify the calculations, only take into account the gravity and radiation pressure from the Sun, and assume that the sail is initially stationary with respect to the Sun. Estimate how long it would take for this sail to reach Jupiter's orbit. Feel free to make reasonable approximations if needed, but be sure to state and justify any approximations you make.

## Solution
A photon of energy $E$ carries momentum $E/c$. Absorbed photons transfer it once and reflected ones twice, so the radiation pressure is $(1+\eta)F/c$. The equation of motion is

$$
ma = (1+\eta)\,l^2\frac{L_\odot}{4\pi r^2 c} - \frac{GM_\odot m}{r^2}
$$

so $a = k/r^2$ with

$$
k = \frac{(1+\eta)l^2L_\odot}{4\pi cm} - GM_\odot \approx 1.0\times10^{20}\ \mathrm{m^3/s^2}
$$

Using $a = v\,dv/dr$ and integrating from rest at $R_\odot$,

$$
v = \sqrt{2k\left(\frac{1}{R_\odot}-\frac1r\right)}
$$

Since Jupiter's orbit is far larger than the Sun, for most of the trip $v\approx\sqrt{2k/R_\odot} = 5.4\times10^5$ m/s. Hence

$$
t\approx\frac{5.2\ \mathrm{AU}}{v}\approx 1.44\times10^6\ \mathrm{s}
$$

which is about 16.6 days. (The official solution rounds to 16 days and accepts answers within a day.) The Sun is treated as a point source, which is an approximation close to its surface.

**Note:** The official solution accepts $16 \pm 1$ days, while the answer box accepts 15.5 to 17.5 days. The range is centered near the recalculated 16.6 days, and it leaves out 15.25 days, the result for a perfectly reflecting sail ($\eta = 1$).
