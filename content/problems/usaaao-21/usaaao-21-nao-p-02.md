---
id: usaaao-21-nao-p-02
title: Temperature bound in the solar convection zone
contest: USAAAO
year: 2021
round: NAO
topics: [Stellar physics]
difficulty: 3
answer: $T \lesssim 6.6\times10^{4}$ K
numericAnswer: 6.6e4
numericUnit: K
---

## Problem

The convection zone of the Sun is the major region of the solar interior that is closest to the surface. It is characterized by convection currents that quickly carry heat to the surface. As a pocket of gas rises, it expands and becomes less and less dense. For it to continue to rise, the temperature gradient in the Sun must be steeper than the adiabatic gradient, which is the temperature that the gas would have if it were allowed to expand without any heat input.

In the Sun, the adiabatic gradient satisfies $T \propto p^{0.4}$, where $T$ is the temperature and $p$ is the pressure at any given point.

The bottom of the convection zone is about 200,000 kilometers beneath the surface of the Sun, and has a temperature of about $2\times10^{6}$ K and a density of about 200 $\text{kg/m}^3$. Estimate an upper bound for the temperature of the convection zone where the density is 1.2 $\text{kg/m}^3$ (the density of air). You may assume the ideal gas law holds in the convective zone.

## Solution

Since the temperature gradient is steeper than the adiabatic one, an upper bound follows from assuming the gas follows the adiabatic relation exactly.

For a fixed number of gas molecules the ideal gas law gives $p \propto T/V \propto \rho T$. Combined with $T \propto p^{0.4}$ this gives $T \propto T^{0.4}\rho^{0.4}$, so $T^{0.6} \propto \rho^{0.4}$ and

$$T \propto \rho^{2/3}$$

Therefore

$$T = (2\times10^{6}\ \text{K})\left(\frac{1.2}{200}\right)^{2/3} \approx 6.6\times10^{4}\ \text{K}$$
