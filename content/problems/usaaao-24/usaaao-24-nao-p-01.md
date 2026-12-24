---
id: usaaao-24-nao-p-01
title: Why the Boomerang Nebula is so cold
contest: USAAAO
year: 2024
round: NAO
topics: [Radiation, Stellar physics]
difficulty: 2
answer: a) adiabatic, b) $T\propto r^{-4/3}$, c) $T\approx 0.7$ K
numericParts: [{"label": {"en": "c) Temperature now", "ro": "c) Temperatura actuală"}, "value": 0.73, "unit": "K"}]
---
## Problem
The Boomerang Nebula is the coldest known place in the universe (outside of labs on Earth), with a temperature of just 1 K. The nebula is a rapidly expanding cloud of gas ejected from a red giant star, with a radius of 1 light year and an unusually high expansion velocity of 165 km/s. Let's make a highly simplified model to understand why it's so cold.

(a) Observations show that the nebula is gradually warming up near the very edge where it's in thermal contact with the surrounding interstellar medium, but it has not yet had time to reach thermal equilibrium with its environment by exchanging heat. (This is due to the rapid expansion: most such nebulae would take much longer to expand to this size.) However, it has done work on its environment, by pushing the interstellar medium out of the way as it expands. Let's approximate that no heat has been exchanged at all. In thermodynamics, what is the name for this kind of process?

(b) Assume that the nebula is an ideal gas, expanding as a spherical shell which maintains a constant thickness. In this kind of process, an ideal gas follows a relation $PV^\gamma = $ constant, where $\gamma = \frac{5}{3}$. Based on this relation, how does the temperature $T$ of the gas scale with the radius $r$ of the gas as it expands?

(c) At very high temperature (right after ejection from the star) hydrogen is a plasma and so cannot be modeled as an ideal gas. For simplicity, take the initial temperature and radius of the cloud (once it has cooled down enough to no longer be a plasma) to be 10000 K and 50 AU. What should the temperature be now, after the rapid expansion?

## Solution
(a) A process in which a system does work on its environment but exchanges no heat with it is **adiabatic**.

(b) From the ideal gas law $PV = Nk_BT$, so $PV\propto T$. With $PV^\gamma$ constant, $T\propto V^{1-\gamma}$. For a shell of constant thickness $V\propto r^2$, so

$$
T\propto r^{2(1-\gamma)} = r^{-4/3}
$$

(c)

$$
T = T_0\left(\frac{r}{r_0}\right)^{-4/3} = (10000\ \mathrm{K})\left(\frac{1\ \mathrm{ly}}{50\ \mathrm{AU}}\right)^{-4/3} \approx 0.7\ \mathrm{K}
$$
