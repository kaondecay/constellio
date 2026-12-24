---
id: usaaao-15-nao-p-05
title: Time for the universe to cool by 0.2 K
contest: USAAAO
year: 2015
round: NAO
topics: [Cosmology]
difficulty: 3
answer: $\Delta t \approx 0.12\,t_0$, about 1.1 Gyr for $H_0 = 70$ km/s/Mpc
numericParts: [{"label": {"en": "$\\Delta t / t_0$", "ro": "$\\Delta t / t_0$"}, "value": 0.121, "tolerance": 0.05}]
---
## Problem
Assuming that the universe currently is well described by a density parameter $\Omega_0 = 1$, there is no dark energy and the current temperature of the universe is 2.73 K, compute how long from the present it will take for the universe to cool down by 0.2 K. Remember that the temperature of the universe is inversely proportional to its radius (the scale factor).

## Solution
The official solution states that this question was not graded. A derivation follows.

In a flat, matter-only universe $a \propto t^{2/3}$ and $T \propto 1/a$, so $t \propto T^{-3/2}$. Then

$$\frac{t}{t_0} = \left(\frac{2.73}{2.53}\right)^{3/2} = 1.121$$

$$\Delta t = 0.121\,t_0, \qquad t_0 = \frac{2}{3H_0}$$

The paper does not give $H_0$. For $H_0 = 70$ km/s/Mpc, $t_0 = 9.3$ Gyr and $\Delta t \approx 1.1$ Gyr.

**Note:** The time in years depends on $H_0$, which the paper does not give, so the answer box checks only the ratio $\Delta t/t_0$, where $t_0$ is the current age of the universe.
