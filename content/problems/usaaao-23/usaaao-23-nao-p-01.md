---
id: usaaao-23-nao-p-01
title: Density of a white dwarf from electron degeneracy
contest: USAAAO
year: 2023
round: NAO
topics: [Stellar physics]
difficulty: 3
answer: a) $\rho = \frac{4G^3M^2m_e^3}{27\pi^3\hbar^6}\left(\frac{Am_p}{Z}\right)^5$, b) $k = -1$
---

## Problem

White Dwarfs are stars in their last stage of life that are prevented from collapsing only by the electron degeneracy pressure. This pressure is an outward one exerted by the electrons inside the star, which are fermions subject to the Pauli exclusion principle. We can find its value by the following formula, which is derived from the theory of fermion gases:

$$p_{electron} = \frac23 u = \frac{\hbar^2}{5m_e}(3\pi^2)^{2/3}n^{5/3}$$

where $n$ is the number density of electrons in the star. This pressure balances the inward gravitational pressure, which is given by

$$p_{grav} = -\frac{\Omega}{3V}, \qquad \Omega = -\frac{3GM^2}{5R}$$

where $\Omega$ is the value of the total potential energy of the star.

(a) If the star contains nuclei with atomic number $Z$ and mass number $A$, what is the density value of the white dwarf as a function of its total mass $M$, $A$, $Z$, and other fundamental constants?

(b) Find what is the value of $k$ in the relation $M \propto V^k$, where $V$ is the volume of the star.

## Solution

**(a)** The number of nuclei is $M/(Am_p)$, so $n = \frac{Z\rho}{Am_p}$. Also $R = \left(\frac{3M}{4\pi\rho}\right)^{1/3}$. Equating the pressures,

$$\frac{\hbar^2}{5m_e}(3\pi^2)^{2/3}\left(\frac{Z\rho}{Am_p}\right)^{5/3} = \frac{3GM^2}{20\pi R^4} = \frac G5\left(\frac{4\pi}{3}\right)^{1/3}M^{2/3}\rho^{4/3}$$

which gives

$$\rho = \frac{4G^3M^2m_e^3}{27\pi^3\hbar^6}\left(\frac{Am_p}{Z}\right)^5$$

**(b)** Since $\rho \propto M^2$ and $\rho = M/V$, we have $M/V \propto M^2$, so $M \propto V^{-1}$ and $k = -1$.
