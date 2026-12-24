---
id: usaaao-20-nao-p-02
title: Dimming of Betelgeuse as a radial pulsation
contest: USAAAO
year: 2020
round: NAO
topics: [Stellar physics, Magnitudes]
difficulty: 3
answer: a) $\approx 547\,R_\odot$, b) $\approx 2.13\times10^{-8}$ rad/s
numericParts: [{"label": {"en": "(a) New radius", "ro": "(a) Raza nouă"}, "value": 547, "unit": "R_\\odot", "tolerance": 0.01}, {"label": {"en": "(b) New angular velocity", "ro": "(b) Noua viteză unghiulară"}, "value": 2.13e-8, "unit": "rad/s", "tolerance": 0.03}]
---

## Problem
The star Betelgeuse has recently made news for its abnormal dimming. Although the dimming has now been attributed to dust, we consider in this problem that it was due to radial pulsations. Suppose that Betelgeuse's mass is 11 solar masses and its radius is 887 solar radii. Furthermore, Betelgeuse is currently rotating such that the tangential velocity of a point on its equator is 5000 m/s (assume Betelgeuse is perfectly spherical). The dimming has increased Betelgeuse's apparent magnitude by 1.05. You may neglect the contribution of pulsation to the surface velocity.

(a) Assuming contraction and expansion are isothermal, find the (new) radius of the star (in solar radii) needed to account for the dimming.

(b) Assuming no mass loss, find the new angular rotation velocity of the star.

## Solution
**(a)** The brightness falls by the factor $100^{-1.05/5} = 0.38$. At fixed temperature $L \propto R^2$, so
$$R_f = 887\sqrt{0.38} = 547\,R_\odot$$

**(b)** The initial angular velocity is $\omega_i = v_T/R_i = 8.10\times10^{-9}$ rad/s. Angular momentum is conserved with $I = \frac25MR^2$, so
$$\omega_f = \omega_i\left(\frac{R_i}{R_f}\right)^2 = 2.13\times10^{-8}\text{ rad/s}$$
