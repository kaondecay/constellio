---
id: usaaao-23-nao-p-04
title: A classical estimate of the 21 cm hyperfine line
contest: USAAAO
year: 2023
round: NAO
topics: [Radiation, Spectroscopy]
difficulty: 3
answer: b) $U = \frac{\mu_0}{4\pi a_0^3}\vec m_p\cdot\vec m_e$, c) anti-aligned, d) $\lambda \approx 112$ cm
numericParts: [{"label": {"en": "d) Wavelength $\\lambda$", "ro": "d) Lungimea de undă $\\lambda$"}, "value": 112, "unit": "cm"}]
---

## Problem

The 21 cm spectral line of hydrogen is a result of the interaction between the electron's and proton's quantum mechanical spin (known as hyperfine splitting). The spins can be either aligned or anti-aligned. When a hydrogen atom decays from the higher energy state to the lower energy state, a photon is emitted with energy equal to the energy difference in these two states.

The intrinsic magnetic moment of the electron $\mu_e$ is approximately equal to the Bohr magneton $\mu_B = \frac{e\hbar}{2m_e}$, and the intrinsic magnetic moment of the proton $\mu_p$ is roughly $2.8\frac{e\hbar}{2m_p}$. Electrons and protons (and any particles with spin $\frac12$) have permanent magnetic dipole moments $\vec m$ with magnitude equal to the intrinsic magnetic moment.

(a) Consider two classical magnetic dipoles $\vec m_1, \vec m_2$ separated by a distance $\vec r = r\hat r$. The magnetic field from a perfect magnetic dipole $\vec m$ is

$$\vec B = \frac{\mu_0}{4\pi}\,\frac{3\hat r(\vec m\cdot\hat r) - \vec m}{r^3}$$

The potential energy of a magnetic dipole in an external magnetic field $\vec B$ (e.g. the field created by the other dipole) is $U = -\vec m\cdot\vec B$. Using these two formulas together, what is the energy $U_{int}$ of the interaction between two magnetic dipoles $\vec m_1, \vec m_2$ separated by a distance $\vec r = r\hat r$?

(b) In our case, we can assume that $r$ is the Bohr radius $a_0$, and both $\vec m_1$ and $\vec m_2$ are oriented perpendicularly to $\vec r$. What is the interaction energy $U_{int}$ between the magnetic moments of the proton and the electron? Write your answer in terms of $\vec m_p\cdot\vec m_e$.

(c) Which state is the lower energy state: the state where the spins are aligned, or the state where the spins are anti-aligned?

(d) The energy of the photon emitted by the transition between these two states is equal to the energy difference in the two states. What value would you predict for the wavelength of the 21 cm spectral line? (You should get the right answer to within an order of magnitude, but note that we are treating a quantum mechanical system classically and so there will be large errors.)

## Solution

**(a)**

$$U_{int} = -\vec m_1\cdot\vec B(\vec m_2) = -\frac{\mu_0}{4\pi}\,\frac{3(\vec m_1\cdot\hat r)(\vec m_2\cdot\hat r) - \vec m_1\cdot\vec m_2}{r^3}$$

**(b)** The $\vec m\cdot\hat r$ terms vanish:

$$U_{int} = \frac{\mu_0}{4\pi a_0^3}\,\vec m_p\cdot\vec m_e$$

**(c)** The anti-aligned state is lower (the official solution takes each moment along its spin, so that $U_{int} < 0$ for anti-aligned spins). The electron's moment actually points opposite to its spin; in the real atom the anti-aligned state is lower because of the quantum contact interaction.

**(d)** The two states have $E_\pm = \pm\frac{\mu_0\mu_e\mu_p}{4\pi a_0^3}$, so

$$\Delta E = \frac{\mu_0}{4\pi a_0^3}\,\frac{2.8\,(e\hbar)^2}{2m_em_p} \approx 1.1\times10^{-6}\ \text{eV}$$

and $\lambda = hc/\Delta E \approx 112$ cm. This differs from the true value by a factor of $16/3$, which only quantum mechanics explains: the wavefunctions of the electron and nucleus overlap.
