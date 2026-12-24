---
id: usaaao-23-nao-p-05
title: Quantum tunnelling and fusion in the solar core
contest: USAAAO
year: 2023
round: NAO
topics: [Stellar physics]
difficulty: 4
answer: a) $\approx 5.6\times10^9$ K, b) $\approx 650$ fm, d) $\approx 28$ MeV (official key: 29.7 MeV), e) $P \approx 10^{-31}$, f) $\approx 8\times10^7$ K
numericParts: [{"label": "(a) $T_{classical}$", "value": 5.57e9, "unit": "K", "tolerance": 0.03}, {"label": "(b) $\\lambda_{dB}$", "value": 650, "unit": "fm", "tolerance": 0.02}, {"label": {"en": "(d) Energy released per He-4 nucleus", "ro": "(d) Energia eliberată pentru un nucleu de He-4"}, "value": 28.3, "unit": "MeV", "range": [27.2, 29]}, {"label": "(e) $P_{fusion}$", "value": 1.4e-31, "range": [1e-31, 1.7e-31]}, {"label": "(f) $T_{quantum}$", "value": 8.2e7, "unit": "K", "range": [7.8e7, 8.7e7]}]
---

## Problem

Astrophysics studies both the smallest and largest scales of physics. The latter is one of the main focuses of cosmology. Here, we look into the former: the role of quantum mechanics in the astrophysics of stars. For this problem, assume that the Sun's core has a proton number density of $n_c \approx 6\times10^{31}\ \text{m}^{-3}$ and temperature $T_c \approx 15$ million K.

(a) Suppose that two hydrogen nuclei (protons) are flying towards each other in equal and opposite directions, with an impact parameter (distance of closest approach) of $d \approx 1$ fm. If all of this initial kinetic energy came from the average thermal energy of an ideal gas, what would be the requisite temperature $T_{classical}$ for "fusion" to occur?

In quantum mechanics, particles are described by wavefunctions $\psi$, whose squared norms $|\psi|^2$ govern the probability of finding the particle in a particular state (e.g., having a certain position, momentum, or energy). Particles are said to behave as waves with a wavelength given by the de Broglie wavelength $\lambda = h/p$, where $p$ is the particle's momentum and $h$ is Planck's constant. It is also convenient to define $p = \hbar k$, where $k$ is the wavevector and $\hbar = h/(2\pi)$.

(b) Evaluate the de Broglie wavelength $\lambda_{dB}$ in fm (1 fm = $10^{-15}$ m) for a proton with the average thermal energy of an ideal gas at the temperature of the Sun's core, $T_c$.

In Figure 1, we see that it is classically impossible for a nucleus to make it through the potential barrier with $U_0 > E$ (potential energy larger than the total energy). However, quantum mechanics gives a nonzero probability to "tunnel" through the barrier. To solve for $\psi$ in the regions before, inside, and after the barrier, we can use an ansatz $\psi(x) = Ae^{ik(x)x}$, where $A$ is a normalization constant and $k(x) = \sqrt{\frac{2m}{\hbar^2}(E - V(x))}$.

![Figure 1: quantum tunnelling through a rectangular potential barrier](/problems/usaaao-23-nao-p-05-tunneling.png)

(c) In which regions of Figure 1 is $k$ purely real? Purely imaginary?

(d) Modeling the Sun's main fusion reaction as a single process where two protons and two neutrons combine to form a He-4 nucleus, calculate how much energy is released in a single fusion reaction.

(e) Not every proton-proton collision results in fusion. Calculate the probability $P_{fusion}$ of fusion per proton necessary to sustain the Sun's current luminosity. You may assume 1% of the Sun's mass is comprised of protons available for fusion. For this part, treat the fusion reaction as a collision between two protons (i.e. ignore the neutrons). Assume the cross section for collision is given by $\pi\lambda_{dB}^2$ where $\lambda_{dB}$ is the de Broglie wavelength corresponding to being in thermal equilibrium at temperature $T_c$.

(f) Consider one proton (moving) in the potential of the other (at rest) in the simplified 1D model of Figure 1. Suppose that $U_0$ is given by the Coulomb repulsion energy of the two protons at a distance $d \approx 1$ fm and that $b$ is the approximate width of the barrier. Here, $b$ is the impact parameter for a proton repelled by the Coulomb force with initial kinetic energy (outside the barrier) equal to the average thermal energy $E$. Assuming the potential energy $V(x) = 0$ outside the barrier, find the temperature $T_{quantum}$ such that the probability that protons can tunnel through the barrier and fuse is $P_{fusion}$.

## Solution

**(a)** $2K = 3k_BT_{classical} = \frac{e^2}{4\pi\epsilon_0 d}$, so $T_{classical} \approx 5.6\times10^9$ K.

**(b)** $\frac32 k_BT_c = \frac{(h/\lambda_{dB})^2}{2m_p}$ gives $\lambda_{dB} \approx 650$ fm.

**(c)** $k$ is real before and after the barrier and imaginary inside it.

**(d)** The mass defect $2m_p + 2m_n - m_{He}$ is about $28\ \text{MeV}/c^2$, so about $4.5\times10^{-12}$ J is released.

**Note:** the official solution quotes $29.7\ \text{MeV}/c^2$ and $4.75\times10^{-12}$ J, but the masses give $2(938.27) + 2(939.57) - 3727.38 = 28.3\ \text{MeV}/c^2$, the measured binding energy of He-4. The answer box checks this value.

**(e)** The collision rate per proton is $R_c = n_c\pi\lambda_{dB}^2v_{rms} \approx 5\times10^{13}\ \text{s}^{-1}$, with $v_{rms} = \sqrt{3k_BT_c/m_p}$. The number of fusions per second is $N = L_\odot/\Delta E \approx 8\times10^{37}\ \text{s}^{-1}$, which per available proton is $N/(0.01M_\odot/m_p) \approx 6.7\times10^{-18}\ \text{s}^{-1}$. Hence $P_{fusion} \approx 10^{-31}$.

**(f)** The transmission is $e^{-2\alpha b}$ with $\alpha = \sqrt{2m(U_0-E)}/\hbar$, $U_0 \approx 2.31\times10^{-13}$ J and $b = \frac{e^2}{4\pi\epsilon_0E}$. Assuming $U_0 \gg E$,

$$P = \exp\left(-2\sqrt{\frac{2mU_0}{\hbar^2}}\,\frac{e^2}{4\pi\epsilon_0E}\right)$$

With $P = 10^{-31}$ and $E = \frac32k_BT$, $T_{quantum} \approx 8\times10^7$ K. Then $E/U_0 \approx 0.01$, so the assumption holds. A more rigorous treatment would use a realistic potential (for example with the WKB method).
