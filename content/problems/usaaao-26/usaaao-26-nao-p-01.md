---
id: usaaao-26-nao-p-01
title: Radius of a gravitational atom
contest: USAAAO
year: 2026
round: NAO
topics: [Celestial mechanics, Radiation]
difficulty: 2
answer: $r = \hbar^2/(G m_n m_e^2) \approx 1.2\times10^{29}$ m, about $1.3\times10^{13}$ light years
numericParts: [{"label": {"en": "Radius $r$", "ro": "Raza $r$"}, "value": 1.2e29, "unit": "m"}]
---
## Problem
Bohr's semiclassical model of the hydrogen atom assumed that the ground state angular momentum of the electron is $\hbar = h/(2\pi)$. While this model is incorrect, the Bohr radius does give the correct lengthscale of the hydrogen atom. By analogy to the Bohr model, consider a bound system consisting of a neutron and an electron interacting purely gravitationally. If the orbital angular momentum is $\hbar$, what would be the radius of this "atom"?

## Solution
The electron is much lighter than the neutron, so we treat the neutron as stationary (the reduced mass could be used instead). Set the gravitational force equal to the centripetal force and use $L = m_e v r = \hbar$:

$$
\frac{G m_n m_e}{r^2} = \frac{m_e v^2}{r} = \frac{\hbar^2}{m_e r^3}
$$

so

$$
r = \frac{\hbar^2}{G m_n m_e^2} \approx 1.2\times10^{29}\ \mathrm{m} \approx 1.3\times10^{13}\ \text{light years}
$$

This is far larger than the observable universe, which shows how weak gravity is compared with electromagnetism.
