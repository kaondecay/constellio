---
id: usaaao-25-r1-g-26
title: When two inclined exoplanets next share an ecliptic longitude
contest: USAAAO
year: 2025
round: First Round
topics: [Celestial mechanics, Coordinates]
difficulty: 4
answer: e
---
## Problem
Two exoplanets, A and B, have circular orbits around the same central star. Suppose that the ascending nodes of the orbits are located at the same ecliptic longitude, defined analogously to the one for the solar system, and that both planets are at that point in the beginning. How long will it take for the planets to have an equal, common ecliptic longitude again, knowing that the inclinations of their orbits are $i_1 = 30^\circ$ and $i_2 = 70^\circ$, and that their periods are $T_1 = 2$ yr and $T_2 = 1$ yr?

a) 42 days
b) 44 days
c) 46 days
d) 48 days
e) 50 days

## Solution
For a planet with angular velocity $\omega$, spherical trigonometry gives its ecliptic longitude $\lambda$ through $\tan\lambda = \cos i\,\tan\omega t$. So we need

$$
\cos i_1\tan\omega_1 t = \cos i_2\tan\omega_2 t
$$

With $\omega_2 = 2\omega_1$ and the double angle formula,

$$
\tan\omega_1 t = \sqrt{1-\frac{2\cos i_2}{\cos i_1}}
$$

so

$$
t = \frac{T_1}{2\pi}\arctan\sqrt{1-\frac{2\cos i_2}{\cos i_1}}\approx 0.137\ \mathrm{yr}\approx 50\ \text{days}
$$
