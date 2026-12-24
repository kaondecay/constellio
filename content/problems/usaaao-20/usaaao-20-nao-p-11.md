---
id: usaaao-20-nao-p-11
title: Age, distance and star count of the globular cluster M15
contest: USAAAO
year: 2020
round: NAO
topics: [Stellar physics, Data analysis]
difficulty: 5
answer: a) $\approx 2.7$ Gyr, b) $\approx 20$ kpc, c) $\approx 2.0\,M_\odot$, d) $A \approx 1.7\times10^4$, e) $N_{min} \approx 3.8\times10^5$, f) $\approx 0.1\,M_\odot$
numericParts: [{"label": {"en": "(a) Age of the cluster", "ro": "(a) Vârsta roiului"}, "value": 2.75, "unit": "Gyr", "range": [2.2, 3.4]}, {"label": {"en": "(b) Distance", "ro": "(b) Distanța"}, "value": 20600, "unit": "pc", "range": [18500, 24000]}, {"label": {"en": "(c) Mass of the most massive post-main-sequence star", "ro": "(c) Masa celei mai masive stele ieșite din secvența principală"}, "value": 2.02, "unit": "M_\\odot", "range": [1.8, 2.22]}, {"label": {"en": "(d) Constant $A$", "ro": "(d) Constanta $A$"}, "value": 19000, "range": [16000, 23000]}, {"label": {"en": "(e) Minimum number of stars (at least $2$ in the beam through the centre)", "ro": "(e) Numărul minim de stele (cel puțin $2$ în fasciculul prin centru)"}, "value": 380000, "tolerance": 0.08}, {"label": {"en": "(f) Smallest stellar mass", "ro": "(f) Masa minimă a unei stele"}, "value": 0.11, "unit": "M_\\odot", "range": [0.095, 0.13]}]
---

## Problem
M15 is a globular cluster in the constellation Pegasus. The Hertzsprung-Russell diagram (apparent visual magnitude versus color index) of the cluster is shown in Figure 1. The mass-luminosity relation for main sequence stars is $\frac{L}{M^3} =$ constant. In this problem, ignore interstellar reddening and dust extinction.

![Figure 1: H-R diagram of M15, V magnitude against B-V](/problems/usaaao-20-nao-p-11-hr.png)

(a) Given that all the stars formed at the same time, estimate the age of the globular cluster. The color index of the Sun, $(B-V)_\odot$, is 0.65 and its lifetime on the main sequence is 10 billion years.

(b) Estimate the distance of this globular cluster from the Earth. Give the answer in parsecs. The absolute visual magnitude of the Sun is 4.83.

(c) Given that stars spend about 10% of their main-sequence lifetime in the post main sequence phase, find the mass of the most massive star in the post main sequence stage.

(d) The number of stars in the mass range $(M_1, M_2)$ can be written as
$$N(M_1 \le M \le M_2) = A\left(M_1^{-1.35} - M_2^{-1.35}\right)$$
where $A$ is a constant and $M_1$, $M_2$ are in solar masses. Assuming that the number of stars in the post main sequence phase is 515, calculate the value of the constant $A$.

(e) M15 is one of the most densely packed globular clusters, such that in a visual band ($\lambda \sim 5500$ Å) image of M15 taken by a telescope with a diameter of 10 cm, the stars at the center of the cluster cannot be resolved. Estimate the minimum number of stars in this cluster. The angular diameter of M15 is 12.3 arc minutes. Assume that the number density of stars is constant within the cluster.

(f) Use your answers from parts (d) and (e) to estimate the mass of the lowest possible mass star in this cluster. For this part, assume that the mass of the most massive star in the cluster is $20\,M_\odot$.

## Solution
**(a)** On the diagram a Sun-like star ($B-V = 0.65$) has $V_\odot \approx 21.4$, and the turn-off is at $V_t \approx 19.3$. Then $V_\odot - V_t = 2.5\log_{10}(L_t/L_\odot)$ gives $L_t/L_\odot \approx 7$. The lifetime scales as $M/L \propto L^{-2/3}$, so
$$t = 10\left(\frac{L_t}{L_\odot}\right)^{-2/3}\text{ Gyr} \approx 2.7\text{ Gyr}$$
M15 is very metal poor and its true age is close to that of the universe; the discrepancy comes from the simplified method and the uncertainty in $B-V$.

**(b)** The distance modulus is $21.4 - 4.83 = 16.57$, so $d \approx 20$ kpc. The actual distance is about 10 kpc; the overestimate comes from ignoring extinction and other simplifications.

**(c)** The most massive post main sequence star spent $2.7/1.1 = 2.45$ Gyr on the main sequence. With $t \propto M^{-2}$,
$$M_{max} = \left(\frac{2.45}{10}\right)^{-1/2} = 2.02\,M_\odot$$

**(d)** The turn-off mass is $7^{1/3} = 1.91\,M_\odot$, so
$$A = \frac{515}{1.91^{-1.35} - 2.02^{-1.35}} \approx 1.7\times10^4$$

**(e)** The resolution of the telescope is $1.22\lambda/D = 1.38''$. The central stars are unresolved if a line of sight through the cluster, a cylinder of length $2R$ with the diameter $\delta$ of a resolution element, contains at least two stars:
$$\frac{2}{2R\,\pi\delta^2/4} = \frac{N_{min}}{\frac43\pi R^3} \;\Rightarrow\; N_{min} = \frac{16}{3}\left(\frac{R}{\delta}\right)^2 \approx 3.8\times10^5$$
using $R = 6.15'$.

**(f)**
$$M_{min} = \left(\frac{N_{min}}{A} + 20^{-1.35}\right)^{-1/1.35} \approx 0.1\,M_\odot$$
