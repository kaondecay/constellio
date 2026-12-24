---
id: onaa-23-s2-p-02
title: Un sistem stea-exoplanetă
contest: ONAA
year: 2023
round: Seniori 2
topics: [Exoplanets, Stellar physics, Magnitudes]
difficulty: 4
answer: a) $L \approx 0{,}0153\,L_\odot$; b) $m = M \approx 9{,}37^m$ (baremul scrie $21{,}91^m$), $T \approx 3519$ K; c) $\delta \approx 0{,}00463$; d) $S/N \approx 217$
numericParts: [{"label": {"en": "a) Luminosity of the star", "ro": "a) Luminozitatea stelei"}, "value": 0.01538, "unit": "L_\\odot", "tolerance": 0.03}, {"label": {"en": "b) Apparent magnitude", "ro": "b) Magnitudinea aparentă"}, "value": 9.36, "unit": "mag", "toleranceAbs": 0.04}, {"label": {"en": "b) Surface temperature", "ro": "b) Temperatura la suprafață"}, "value": 3524, "unit": "K", "tolerance": 0.02}, {"label": {"en": "c) Transit depth (fraction of the flux)", "ro": "c) Adâncimea tranzitului (fracțiune din flux)"}, "value": 0.00463, "tolerance": 0.03}, {"label": {"en": "d) Minimum S/N, for noise equal to the transit signal", "ro": "d) S/N minim, cu zgomotul egal cu semnalul tranzitului"}, "value": 216, "tolerance": 0.03}]
---

## Problem

(8 puncte)

Un astronom a descoperit o exoplanetă la o distanță de 10 pc de Pământ. După o observare mai atentă a sistemului stea-exoplanetă a aflat că steaua în jurul căreia orbitează exoplaneta are masa și raza de trei ori mai mici decât masa și raza Soarelui. Raportul dintre raza stelei și raza exoplanetei este 14,7. Steaua centrală se află pe secvența principală. Se cunosc: masa Soarelui $M_S = 2\cdot 10^{30}$ kg, viteza de propagare a luminii în vid $c = 3\cdot 10^8$ m/s, luminozitatea Soarelui $L_S = 3{,}828\cdot 10^{26}$ W, temperatura la suprafața Soarelui $T_S = 5777$ K, magnitudinea absolută a Soarelui $M_S = +4{,}83$.

Să se afle:

a) (1 punct) luminozitatea stelei (în luminozități solare), în relația masă-luminozitate se va lua $\alpha = 3{,}8$

b) (2 puncte) magnitudinea aparentă a stelei și temperatura la suprafața stelei

Pentru observarea tranzitelor, astronomul a folosit un telescop dotat cu o cameră CCD. Se cere:

c) (2 puncte) adâncimea tranzitului

d) (3 puncte) raportul semnal/zgomot minim pentru obsevarea tranzitului.

## Solution

**a)** Relația masă-luminozitate: $\dfrac{L}{L_S} = \left(\dfrac{M}{M_S}\right)^{3{,}8} = \left(\dfrac13\right)^{3{,}8} \Rightarrow L = 0{,}0153\,L_S$.

**b)** Magnitudinea absolută: $M - M_S = -2{,}5\lg\dfrac{L}{L_S}$, deci $M = 4{,}83 - 2{,}5\lg 0{,}0153 \approx 9{,}37$. Steaua fiind la 10 pc, magnitudinea aparentă este egală cu cea absolută, $m = M \approx 9{,}37$.

**Notă:** Baremul scrie $21{,}91$, valoare care nu rezultă din relația indicată: $4{,}83 - 2{,}5\lg 0{,}0153 \approx 9{,}37$.

Temperatura: $\dfrac{L}{L_S} = \dfrac{4\pi R^2\sigma T^4}{4\pi R_S^2\sigma T_S^4}$, deci
$$T = \sqrt[4]{\frac{L}{L_S}}\sqrt{\frac{R_S}{R}}\,T_S = 0{,}3517\cdot\sqrt3\cdot 5777\ \text{K} \approx 3519\ \text{K}.$$

**c)** Adâncimea tranzitului: $\delta = \left(\dfrac{R_{planetă}}{R_{stea}}\right)^2 = \dfrac{1}{14{,}7^2} \approx 0{,}00463$.

**d)** Variația magnitudinii aparente pe durata tranzitului: $\Delta m = -2{,}5\lg\dfrac{1-\delta}{1} \approx 0{,}005$. Pentru $\Delta m = 2{,}5\lg\dfrac{S+N}{S} = 2{,}5\lg\left(1 + \dfrac{N}{S}\right) \approx 1{,}0857\,\dfrac{N}{S}$:
$$\frac{S}{N} \approx \frac{1{,}0857}{0{,}005} \approx 217.$$
