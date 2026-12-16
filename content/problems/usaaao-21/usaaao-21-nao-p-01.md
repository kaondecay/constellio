---
id: usaaao-21-nao-p-01
title: Intrinsic temperature of Jupiter
contest: USAAAO
year: 2021
round: NAO
topics: [Planetary science, Radiation]
difficulty: 2
answer: $T_{int} \approx 121$ K
---

## Problem

Jupiter emits more energy to space than it receives from the Sun. The internal heat flux of Jupiter can be quantified by the "intrinsic" temperature of the planet $T_{int}$. The effective temperature $T_{eff}$ of a planet is related to its intrinsic temperature and equilibrium temperature $T_{eq}$ by $T_{eff}^4 = T_{eq}^4 + T_{int}^4$. Given that Jupiter's albedo is 0.5, its emissivity is 1, its average separation from the Sun is 5.2 AU, and its effective temperature is 134 K, estimate its intrinsic temperature in kelvin. You may use the Sun's surface temperature equal to 5777 K.

## Solution

Equating the absorbed solar flux to blackbody emission at the equilibrium temperature gives, with albedo $A$, emissivity $\epsilon$ and Jupiter-Sun separation $a$,

$$T_{eq} = \left(\frac{R_\odot}{a}\right)^{1/2}\left[\frac{1-A}{4\epsilon}\right]^{1/4} T_\odot = \left(\frac{6.96\times10^{8}}{5.2\times1.5\times10^{11}}\right)^{1/2}\left[\frac{1-0.5}{4}\right]^{1/4} 5777\ \text{K} \approx 102\ \text{K}$$

The intrinsic temperature is then

$$T_{int} = \left(T_{eff}^4 - T_{eq}^4\right)^{1/4} = \left[(134\ \text{K})^4 - (102\ \text{K})^4\right]^{1/4} \approx 121\ \text{K}$$
