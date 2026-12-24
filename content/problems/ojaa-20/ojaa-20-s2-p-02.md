---
id: ojaa-20-s2-p-02
title: Caracteristicile unui telescop cu detector CCD
contest: OJAA
year: 2020
round: Seniori 2
topics: [Optics and Detectors, Instruments, Photometry]
difficulty: 3
answer: a) 0,51 arcsec/pixel, b) 2,37 \cdot 10^{12} fotoni, c) Da (d_{pixeli} < 16384)
numericParts: [{"label": {"en": "a) Image scale", "ro": "a) Scala imaginii"}, "value": 0.516, "unit": "'' / pixel", "tolerance": 0.03}, {"label": {"en": "b) Number of photons collected", "ro": "b) Numărul de fotoni colectați"}, "value": 2.38e12, "tolerance": 0.05}, {"label": {"en": "c) Distance between Vega and $\\epsilon_1$ Lyr, in pixels", "ro": "c) Distanța dintre Vega și $\\epsilon_1$ Lyr, în pixeli"}, "value": 11360, "unit": "pixeli", "range": [11130, 11650]}]
---

## Problem

Se consideră un telescop cu detector CCD ($16384 \times 16384$ pixeli, $25 \times 25\ \mu\text{m/pixel}$) având diametrul aperturii $D=2\text{ m}$ și raportul focal 5, care este folosit pentru observații în domeniul $5000-6000\text{ \AA}$. În această bandă, unei stele cu magnitudinea egală cu 0 îi corespunde un flux de fotoni egal cu $F_0 = 10^3\text{ s}^{-1}\text{cm}^{-2}\text{\AA}^{-1}$.

a) Care este scala imaginii pe camera CCD?
b) Dacă se observă o stea cu magnitudinea $m=3$ în banda dată, câți fotoni sunt colectați de telescop într-un timp de expunere $\Delta t=20\text{ min}$?
c) Camera CCD înregistrează o fotografie a stelei Vega, având coordonatele ecuatoriale: $\alpha_1=18^\text{h}38^\text{m}$, $\delta_1=38^\circ 48'$. Este posibil ca în fotografie să fie prins și sistemul de duble $\epsilon$ Lyr? Care este distanța (în pixeli) între Vega și $\epsilon_1$ Lyr ($\alpha_2=18^\text{h}45^\text{m}$, $\delta_2=39^\circ 42'$)?

## Solution

**a)** Distanța focală a telescopului este:
$$ f = D \times 5 = 2\text{ m} \times 5 = 10\text{ m} $$
Scala imaginii (în radiani pe unitate de lungime) este $s = \frac{1}{f}$.
În arcsecunde pe milimetru ($1\text{ rad} = 206265''$):
$$ s = \frac{206265''}{10000\text{ mm}} = 20,6\text{ arcsec/mm} $$
Întrucât un pixel are $25\ \mu\text{m} = 0,025\text{ mm}$:
$$ s_{pix} = 20,6 \times 0,025 = 0,51\text{ arcsec/pixel} $$

**b)** Din legea lui Pogson, fluxul aparent pentru steaua $m=3$:
$$ F = F_0 \cdot 10^{-0,4m} = 10^3 \cdot 10^{-1,2} \approx 63\text{ s}^{-1}\text{cm}^{-2}\text{\AA}^{-1} $$
Numărul total de fotoni este:
$$ N = F \cdot \Delta\lambda \cdot \Delta t \cdot A = F \cdot \Delta\lambda \cdot \Delta t \cdot \frac{\pi D^2}{4} $$
unde $\Delta\lambda = 1000\text{ \AA}$, $\Delta t = 1200\text{ s}$, și $D = 200\text{ cm}$:
$$ N = 63 \cdot 1000 \cdot 1200 \cdot \frac{\pi (200)^2}{4} \approx 2,37 \cdot 10^{12}\text{ fotoni} $$

**c)** Distanța unghiulară $\theta$ se poate determina prin aproximare euclidiană (distanță mică):
$$ \theta = \sqrt{\Delta\delta^2 + \Delta\alpha^2 \cos^2(\delta)} $$
Efectuând calculul (sau folosind teorema cosinusului sferic):
$$ \theta \approx 1,63^\circ $$
În arcsecunde: $\theta = 1,63 \times 3600'' = 5868''$.
Distanța în pixeli pe detector:
$$ d_{pixeli} = \frac{5868''}{0,51\text{ arcsec/pixel}} \approx 11506\text{ pixeli} $$
Deoarece $11506 < 16384$ (dimensiunea maximă a detectorului), fotografia **poate** include ambele sisteme.
