---
id: usaaao-17-nao-p-07
title: Viscous evolution of a protoplanetary disk
contest: USAAAO
year: 2017
round: NAO
topics: [Planetary science, Stellar physics]
difficulty: 4
answer: b) $\tau \approx 3.4\times10^5$ yr at 1 AU and $3.4\times10^7$ yr at 100 AU
numericParts: [{"label": {"en": "(b) Diffusion timescale at $1$ AU", "ro": "(b) Timpul de difuzie la $1$ UA"}, "value": 343000, "unit": "years", "tolerance": 0.05}, {"label": {"en": "(b) Diffusion timescale at $100$ AU", "ro": "(b) Timpul de difuzie la $100$ UA"}, "value": 3.43e7, "unit": "years", "tolerance": 0.05}]
---
## Problem
The exact source of viscosity for accretion disks is unknown, so astrophysicists often use a parameterization for the viscosity such that the viscosity is $\nu = \alpha c_s^2\Omega^{-1}$, where $\alpha$ is a free parameter, $c_s$ the disk sound speed, and $\Omega$ the disk rotation rate.

(a) For protoplanetary disks around Sun-like stars, it is thought that the temperature profile follows the power-law $T \sim 100\,\mathrm{K}\,(R/1\,\mathrm{AU})^{-1/2}$. Using this, derive an expression for how the disk viscosity depends on $\alpha$, disk temperature, disk radius, and stellar mass. Note that the sound speed is $\sqrt{P/\rho}$, and one can write the ideal gas law $P = k_b/(\mu m_p)\,\rho T$, where $k_b$ is Boltzmann's constant, $\mu$ is the mean molecular weight and $m_p$ the mass of the proton. What interesting property does this solution have?

(b) The evolution timescale of a disk can be approximated by the viscous diffusion timescale, $\tau_{diff} \sim R^2/\nu$. Assuming that $\alpha = 10^{-3}$ and $\mu = 2$, what is the diffusion timescale (in years) at both 1 AU and 100 AU for a disk around a Sun-like star?

(c) How does your answer from part (b) compare with typical protoplanetary disk lifetimes? What does this imply about protoplanetary disk dispersal?

## Solution
(a)

$$\nu = \sqrt{\frac{R^3}{GM}}\,\frac{\alpha k_bT}{\mu m_p} = R\,(GM)^{-1/2}\,\frac{k_b\alpha}{\mu m_p}\,100\,\mathrm{K}\,\sqrt{1.5\times10^{11}\,\mathrm{m}}$$

The viscosity is linear in radius.

(b)

$$\tau_{diff} = \frac{R\sqrt{GM}}{\sqrt{1.5\times10^{11}\,\mathrm{m}}\;100\,\mathrm{K}}\,\frac{\mu m_p}{k_b\alpha}$$

With $\mu = 2$, $m_p = 1.67\times10^{-27}$ kg and $M = 2\times10^{30}$ kg, $\tau_{diff} \approx 344{,}000$ years at 1 AU and about 34 Myr at 100 AU.

(c) Typical disk lifetimes are about 1 to 10 Myr. The inner disk can be efficiently accreted through viscosity, but the outer disk cannot, so another process (for example disk winds or photoevaporation) must disperse the outer part.
