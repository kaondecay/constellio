---
id: usaaao-19-nao-p-07
title: Polytropic stars and black holes as blackbodies
contest: USAAAO
year: 2019
round: NAO
topics: [Stellar physics, Black Holes]
difficulty: 4
answer: a) $\alpha = \frac{3\gamma-4}{\gamma-2}$, mass independent of $R$ for $\gamma = 4/3$, b) $\beta = 3$, c) $M \approx 10^{-8}$ kg
numericParts: [{"label": {"en": "(a) Exponent $\\gamma$ for a mass independent of $R$", "ro": "(a) Exponentul $\\gamma$ pentru care masa nu depinde de $R$"}, "value": 1.3333, "toleranceAbs": 0.01}, {"label": {"en": "(b) Exponent $\\beta$", "ro": "(b) Exponentul $\\beta$"}, "value": 3, "toleranceAbs": 0.01}, {"label": {"en": "(c) Smallest mass, order of magnitude", "ro": "(c) Masa minimă, ordin de mărime"}, "value": 9.7e-9, "unit": "kg", "range": [6e-9, 1.5e-8]}]
---

## Problem
(a) Mass-Radius Relation. Stellar physics often involves guessing the equation of state for stars, which is typically a relation between the pressure $P$ and the density $\rho$. A family of such guesses are known as polytropes:
$$P = K\rho^{\gamma}$$
where $K$ is a constant and the exponent $\gamma$ is fixed to match a certain pressure and core temperature of a star. Show that one can obtain a crude power-law scaling between the mass $M$ of a polytropic star and its radius $R$ of the form $M \propto R^{\alpha}$. Find the exponent $\alpha$ for polytropic stars (justify all steps in your argument). Also, indicate the exponent $\gamma$ for which the mass is independent of the radius $R$. Bonus: why is this case interesting?

(b) Black Holes as Blackbodies. The mass-radius relation for ideal non-rotating, uncharged black holes is known from relativity to be
$$R = \frac{2GM}{c^2}$$
Moreover, Stephen Hawking showed that a black hole behaves like a blackbody, with temperature (the Hawking temperature)
$$T = \frac{\hbar c^3}{8\pi k_BGM}$$
Given this information, show that the lifetime of a black hole (justify this phrase!) $t^*$ scales with its mass $M$ as $t^* \propto M^{\beta}$, and find the exponent $\beta$.

(c) Minimal Black Holes. Using the information of the previous part, and Wien's displacement law, estimate the smallest possible mass of a black hole. State any possible flaws with this estimate.

## Solution
**(a)** Hydrostatic equilibrium gives $\frac{dP}{dr} = -\frac{GM\rho}{r^2}$. As a crude estimate replace $\frac{dP}{dr}$ by $-P/R$, with $P$ the core pressure:
$$P \sim \frac{M\rho}{R} \sim \rho^2R^2$$
Combining with $P = K\rho^\gamma$ gives $\rho \sim R^{2/(\gamma-2)}$, and since $M \sim \rho R^3$,
$$M \sim R^{\frac{3\gamma-4}{\gamma-2}}, \qquad \alpha = \frac{3\gamma-4}{\gamma-2}$$
The mass is independent of $R$ for $\gamma = 4/3$. This is the equation of state of a relativistic degenerate fermion gas, used to model white dwarfs, and it is a crude way to understand the Chandrasekhar limit.

**(b)** A black body radiates
$$\frac{dE}{dt} = 4\pi R^2\sigma T^4 = \frac{\hbar^4c^8\sigma}{256\pi^3G^2k_B^4}\,\frac{1}{M^2}$$
This energy comes from the mass-energy of the hole, $\frac{dE}{dt} = -c^2\frac{dM}{dt}$, so the hole loses mass and eventually evaporates, which justifies the word lifetime. Then $M^2\,dM = -K\,dt$, so $t^* \propto M^3$ and $\beta = 3$.

**(c)** Wien's law gives the peak wavelength $\lambda = b/T$. The smallest black hole is one that would disappear by emitting about one such photon:
$$Mc^2 \approx \frac{2\pi\hbar c}{\lambda} \;\Rightarrow\; M \approx \frac{\hbar c}{2\sqrt{Gk_Bb}} \approx 9.7\times10^{-9}\text{ kg} \approx 5\times10^{-39}\,M_\odot$$
Flaws: the emission is a quantum process, so describing it as the radiation of a single photon is not right, and Wien's law in wavelength form does not give the peak of the photon energy spectrum. This is only an order of magnitude estimate.
