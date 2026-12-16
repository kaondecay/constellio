---
id: usaaao-20-nao-p-10
title: Completing a table of stellar properties with extinction
contest: USAAAO
year: 2020
round: NAO
topics: [Magnitudes, Photometry]
difficulty: 3
answer: completed table in the solution
---

## Problem
The following table gives the numerical values of some physical properties of four stars. The quantities that are affected by, i.e. include the effects of, interstellar extinction are marked with a star (*). You may consider that all stars are black bodies. The temperature of a star can be calculated directly from its $B-V$ index using Ballesteros' formula:
$$T_{eff} = f(B-V) = 4600\left(\frac{1}{0.92(B-V) + 1.7} + \frac{1}{0.92(B-V) + 0.62}\right)\text{ K}$$
Determine the numerical values of all the other physical characteristics presented in the table. For full credit, show your full work by writing all the mathematical expressions used in the calculation.

Hint: you might use the empirical relation $\frac{A_V}{E_{B-V}} = 3.2$.

$$\begin{array}{l|cccc}
\text{Star} & \kappa\text{ Vel} & \beta\text{ Tau} & \text{Sirius A} & \text{Sun} \\ \hline
\text{Annual parallax } p^* \text{ (mas)} & 6.05 & 24.89 & 379.2 & - \\
\text{Distance to Sun } \Delta^* \text{ (pc)} &  &  &  & - \\
\text{Extinction } A_V \text{ (mag)} & 0.20 & 0.08 & \text{negligible} & - \\
10^{0.2A_V} &  &  &  & - \\
\text{Distance to Sun } \Delta \text{ (pc)} &  &  &  & 4.85\times10^{-6} \\
\text{Annual parallax } p \text{ (mas)} &  &  &  &  \\
\text{Distance modulus } \mu = m - M &  &  &  &  \\
\text{Apparent magnitude } m^* & 2.86 & 1.68 & -1.47 & -26.73 \\
\text{Apparent magnitude } m &  &  &  &  \\
\text{Absolute magnitude } M_V &  &  &  &  \\
\text{Color index } (B-V)^* & -0.14 & -0.06 & +0.01 & +0.65 \\
\text{Color excess } E_{B-V} &  &  &  &  \\
\text{Color index } (B-V) &  &  &  &  \\
T_{eff} = f(B-V) \text{ (K)} &  &  &  &  \\
\lambda_m \text{ (nm)} &  &  &  &  \\
\text{Radius } (R_\odot) & 9.10 & 4.60 & 1.71 & 1.00 \\
\text{Luminosity } (L_\odot) &  &  &  & 1.00 \\
\text{Bolometric magnitude } M_{bol} &  &  &  & 4.64 \\
\text{Bolometric correction BC (V band)} &  &  &  & -0.20
\end{array}$$

## Solution
The relations used are
$$\Delta^* = \frac{1}{p^*}, \qquad \Delta = \Delta^*\times10^{-0.2A_V}, \qquad p = \frac{1}{\Delta}$$
$$m = m^* - A_V, \qquad \mu = 5\log_{10}\Delta - 5, \qquad M_V = m - \mu$$
$$E_{B-V} = \frac{A_V}{3.2}, \qquad (B-V) = (B-V)^* - E_{B-V}$$
$$\lambda_m T_{eff} = b, \qquad \frac{L}{L_\odot} = \left(\frac{R}{R_\odot}\right)^2\left(\frac{T_{eff}}{T_\odot}\right)^4$$
$$M_{bol} = 4.64 - 2.5\log_{10}\frac{L}{L_\odot}, \qquad BC = M_{bol} - M_V$$
with $T_\odot = 5778$ K from the formula and $b = 2.898\times10^{-3}$ m K. The completed values are:

$$\begin{array}{l|cccc}
\text{Star} & \kappa\text{ Vel} & \beta\text{ Tau} & \text{Sirius A} & \text{Sun} \\ \hline
\Delta^* \text{ (pc)} & 165.3 & 40.18 & 2.637 & - \\
10^{0.2A_V} & 1.096 & 1.038 & 1 & - \\
\Delta \text{ (pc)} & 150.7 & 38.72 & 2.637 & 4.85\times10^{-6} \\
p \text{ (mas)} & 6.63 & 25.82 & 379.2 & 2.06\times10^{8} \\
\mu & 5.89 & 2.94 & -2.89 & -31.57 \\
m & 2.66 & 1.60 & -1.47 & -26.73 \\
M_V & -3.23 & -1.34 & 1.42 & 4.84 \\
E_{B-V} & 0.0625 & 0.025 & 0 & 0 \\
(B-V) & -0.2025 & -0.085 & +0.01 & +0.65 \\
T_{eff} \text{ (K)} & 13645 & 11327 & 10002 & 5778 \\
\lambda_m \text{ (nm)} & 212 & 256 & 290 & 502 \\
L\ (L_\odot) & 2580 & 312 & 26.3 & 1.00 \\
M_{bol} & -3.89 & -1.60 & 1.09 & 4.64 \\
BC & -0.66 & -0.26 & -0.33 & -0.20
\end{array}$$

Several numbers in the official solution table differ from these. It gives $m = 2.26$ and $M_V = -3.63$ for $\kappa$ Velorum (but $2.86 - 0.20 = 2.66$), $m = -27.73$ and a parallax of 286.05 mas for the Sun, and somewhat different values of $\lambda_m$, $L$, $M_{bol}$ and BC.
