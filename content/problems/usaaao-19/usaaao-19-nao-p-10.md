---
id: usaaao-19-nao-p-10
title: Magnetic moments and angular momentum of planets
contest: USAAAO
year: 2019
round: NAO
topics: [Planetary science, Data analysis]
difficulty: 4
answer: b) $\mu = \frac{e}{2m}L$, c) $8.79\times10^{10}$ C kg$^{-1}$ (electron), $0$ (neutron), f) $\kappa \approx 5\times10^{-18}$ (Mercury), $3\times10^{-19}$ (Sun) T m s kg$^{-1}$, g) $\alpha \approx 0.8$
numericParts: [{"label": {"en": "(c) Gyromagnetic ratio of the electron (magnitude)", "ro": "(c) Raportul giromagnetic al electronului (în modul)"}, "value": 8.79e10, "unit": "\\text{C kg}^{-1}", "tolerance": 0.02, "acceptAbs": true}, {"label": {"en": "(c) Gyromagnetic ratio of the neutron", "ro": "(c) Raportul giromagnetic al neutronului"}, "value": 0, "unit": "\\text{C kg}^{-1}", "toleranceAbs": 1}, {"label": {"en": "(f) $\\kappa$ for Mercury", "ro": "(f) $\\kappa$ pentru Mercur"}, "value": 5e-18, "unit": "\\text{T m s kg}^{-1}", "range": [4.5e-18, 6.5e-18]}, {"label": {"en": "(f) $\\kappa$ for the Sun", "ro": "(f) $\\kappa$ pentru Soare"}, "value": 3e-19, "unit": "\\text{T m s kg}^{-1}", "range": [2.4e-19, 3.5e-19]}, {"label": {"en": "(g) $\\alpha$ from the figure", "ro": "(g) $\\alpha$ din figură"}, "value": 0.82, "range": [0.75, 0.92]}, {"label": {"en": "(g) $\\alpha$ expected from the model", "ro": "(g) $\\alpha$ prezis de model"}, "value": 1, "toleranceAbs": 0.01}]
---

## Problem
In this problem, we will try to understand the relationship between magnetic moments and angular momenta, first for charged particles and then how this can be extended to planetary objects.

(a) Consider a charge $e$ of mass $m$ moving in a circular orbit of radius $r$ with constant speed $v$. Write down the angular momentum $L$ of the charge and the magnetic moment $\mu$ of the effective current loop. Recall that the magnetic moment of a current loop with current $I$ is $\mu = IA$, where $A$ is the area of the loop.

(b) Use the above results to find a relationship between the magnetic moment $\mu$ and angular momentum $L$ in terms of intrinsic properties of the particle (charge, mass).

(c) The relationship from part (b) can be expressed as $\mu = \gamma L$, where $\gamma$ is usually referred to as the classical gyromagnetic ratio of a particle. Evaluate the classical gyromagnetic ratio for an electron and for a neutron in SI units.

(d) For extended objects such as planets, the magnetic dipole moment is not directly accessible whereas the surface magnetic field can be measured. Assuming a magnetic dipole of moment $\mu$ located at the center of a sphere of radius $r$, write down the expression for the surface magnetic field $B_{surf}$ and for the surface magnetic moment, defined as $\mathcal{M}_{surf} = B_{surf}r^3$. You may use the value of the angular dependence at the magnetic equator for the following parts.

(e) Assuming a gyromagnetic relationship exists between the magnetic moment $\mu$ and angular momentum $L$ of an extended object, write down the relationship between the surface magnetic moment and angular momentum as $\mathcal{M}_{surf} = \kappa L$. You will observe that $\kappa$ depends only on fundamental constants and intrinsic properties of the extended object.

(f) The surface magnetic moments for Mercury and the Sun are $5\times10^{12}$ T m$^3$ and $3\times10^{23}$ T m$^3$ respectively. Assuming the bodies are perfect spheres, evaluate the constant $\kappa$ for Mercury and the Sun. Comment on the values obtained and whether they fit into the model developed in parts (c) and (d).

(g) The surface magnetic moments $\mathcal{M}_{surf}$ and angular momenta $L$ of various solar system bodies are plotted in Figure 3. Justify that the data imply $\mathcal{M}_{surf} \sim L^{\alpha}$ and calculate the constant $\alpha$. What is the expected value of $\alpha$ from the model developed in parts (c) and (d)?

![Figure 3: surface magnetic moment against angular momentum for solar system bodies (Vallee 1998)](/problems/usaaao-19-nao-p-10-magnetism.png)

(h) Certain bodies such as Venus, Mars and the Moon are remarkably separated from the trend observed for other bodies. What can you say about magnetism in these bodies compared to the others?

## Solution
**(a)** $L = mvr$ and $\mu = IA = \frac{ev}{2\pi r}\,\pi r^2 = \frac{evr}{2}$.

**(b)** $\mu = \frac{e}{2m}L$.

**(c)** For the electron $\gamma = \frac{e}{2m_e} = 8.794\times10^{10}$ C kg$^{-1}$ in magnitude. For the neutron $\gamma = 0$, since its charge is zero.

**(d)** The dipole field is
$$\vec B_{surf} = \frac{\mu_0}{4\pi}\frac{\mu}{r^3}\left(2\cos\theta\,\hat r + \sin\theta\,\hat\theta\right)$$
so $\mathcal{M}_{surf} = B_{surf}r^3 = \frac{\mu_0}{4\pi}\mu$ at the magnetic equator.

**(e)** $\mathcal{M}_{surf} = \frac{\mu_0}{4\pi}\gamma L = \kappa L$.

**(f)** With $L \approx 10^{30}$ kg m$^2$ s$^{-1}$ for Mercury, $\kappa \approx 5\times10^{-18}$ T m s kg$^{-1}$. With $L \approx 10^{42}$ kg m$^2$ s$^{-1}$ for the Sun, $\kappa \approx 3\times10^{-19}$ T m s kg$^{-1}$. The two values are within about an order of magnitude of each other, suggesting similar field generation mechanisms. Both are vastly smaller than the value for a single charged particle, as expected for bodies that are almost neutral.

**(g)** The plot is log-log and the points follow a straight line, so there is a power law. The slope of the trend line is $\alpha \approx 0.8$. The simple model predicts $\alpha = 1$.

**(h)** Venus, Mars and the Moon have no active dynamo. Their magnetism is a remnant of a past dynamo that has since died down.
