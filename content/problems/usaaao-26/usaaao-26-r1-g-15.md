---
id: usaaao-26-r1-g-15
title: Lengthening of the month due to lunar recession
contest: USAAAO
year: 2026
round: First Round
topics: [Celestial mechanics]
difficulty: 2
answer: b
---
## Problem
Lunar laser ranging experiments show that, due to tidal effects, the semi-major axis of the Moon's orbit increases by around 38 mm per year. Assuming that the recession rate is constant, by approximately how much does this recession increase the Moon's sidereal orbital period each year? The mass of the Moon is $7.3\times10^{22}$ kg. Hint: $(1+x)^\beta\approx 1+\beta x$ for $|x|\ll 1$.

a) 230 $\mu$s
b) 350 $\mu$s
c) 380 $\mu$s
d) 690 $\mu$s
e) 230 ms

## Solution
By Kepler's third law $T = \sqrt{4\pi^2a^3/(G(M_\oplus+M_M))}$. Taking $a\to a+\delta a$,

$$
\delta T\approx\frac32\frac{\delta a}{a}T
$$

With $\delta a = 38$ mm, $a = 3.844\times10^8$ m and $T\approx 2.36\times10^6$ s, $\delta T\approx 350\ \mu$s.
