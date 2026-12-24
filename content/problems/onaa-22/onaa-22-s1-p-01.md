---
id: onaa-22-s1-p-01
title: Luminozități
contest: ONAA
year: 2022
round: Seniori 1
topics: [Stellar physics, Magnitudes, Distance Ladder]
difficulty: 3
answer: a) $R_\Sigma / R_S = 40$; b) $\Delta \approx 5\cdot 10^8$ pc $\approx 500$ Mpc
numericParts: [{"label": {"en": "a) Ratio $R_\\Sigma / R_S$", "ro": "a) Raportul $R_\\Sigma / R_S$"}, "value": 40, "tolerance": 0.01}, {"label": {"en": "b) Distance to the galaxy", "ro": "b) Distanța până la galaxie"}, "value": 494, "unit": "Mpc", "tolerance": 0.03}]
---

## Problem

(30 puncte)

**A. Luminozitatea unei stele** (10 puncte)

Luminozitatea unei stele $\Sigma$ este $L_\Sigma = 100L_S$, unde $L_S$ este luminozitatea Soarelui, iar temperatura la suprafața stelei $\Sigma$ este $T_\Sigma = \dfrac{1}{2}T_S$, unde $T_S$ este temperatura la suprafața Soarelui.

a) Să se determine relația dintre raza stelei $\Sigma$ și raza Soarelui.

**B. Distanța până la Galaxie** (20 puncte)

b) Să se estimeze valoarea distanței de la Pământ până la Galaxia a cărei luminozitate este $L_G = 10^{11}L_S$, unde $L_S$ este luminozitatea Soarelui, dacă magnitudinea sa aparentă este $m_G = 15{,}7$.

Se știe că magnitudinea absolută a unei stele standard (stea a cărei luminozitate este egală cu luminozitatea Soarelui) este $m_{ab,stea\ standard} = 4{,}73$.

## Solution

**a)** Din $L = 4\pi R^2\sigma T^4$ pentru stea și pentru Soare: $\dfrac{R_\Sigma^2}{R_S^2} = \dfrac{L_\Sigma}{L_S}\cdot\dfrac{T_S^4}{T_\Sigma^4} = 10^2\cdot 2^4$, deci
$$\frac{R_\Sigma}{R_S} = 40.$$

**b)** Diferența magnitudinilor a două surse este $m_2 - m_1 = -2{,}5\lg\dfrac{\Phi_2}{\Phi_1}$. Magnitudinea absolută este magnitudinea aparentă la distanța standard $\Delta_{st} = 10$ pc. Pentru Galaxie, cu fluxul $\Phi_G = \dfrac{10^{11}L_S}{4\pi\Delta^2}$, și pentru steaua standard (de luminozitate $L_S$) la distanța $\Delta_{st}$, cu fluxul $\Phi_{st} = \dfrac{L_S}{4\pi\Delta_{st}^2}$:
$$m_G - m_{ab} = 2{,}5\lg\frac{\Phi_{st}}{\Phi_G} = 2{,}5\lg\frac{\Delta^2}{10^{11}\Delta_{st}^2}.$$
Cu $m_G - m_{ab} = 15{,}7 - 4{,}73 = 10{,}97$:
$$\Delta = \Delta_{st}\sqrt{10^{11}\cdot 10^{10{,}97/2{,}5}} = \Delta_{st}\cdot 10^{7{,}694} \approx 5\cdot 10^{7}\cdot 10\ \text{pc}.$$
Deci $\Delta \approx 5\cdot 10^8$ pc $\approx 500$ Mpc.
