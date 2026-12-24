---
id: onaa-19-s2-p-03
title: Detectarea undelor gravitaționale
contest: ONAA
year: 2019
round: Seniori 2
topics: [Instruments, Optics and Detectors]
difficulty: 4
answer: a) $\mu \approx 4{,}5\cdot10^{-3}\ \text{s}^{-1}$; b) $\omega_{min} \approx 8{,}1\cdot10^3$ rad/s; c) $\Delta l = \dfrac{\rho l^2\Delta g}{2E} \approx 1{,}9\cdot10^{-27}$ m
numericParts: [{"label": {"en": "a. Constant $\\mu$", "ro": "a. Constanta $\\mu$"}, "value": 0.00446, "unit": "\\text{s}^{-1}", "tolerance": 0.03}, {"label": "b. $\\omega_{min}$", "value": 8055, "unit": "rad/s", "tolerance": 0.02}, {"label": {"en": "c. Change in length $\\Delta l$", "ro": "c. Variația lungimii $\\Delta l$"}, "value": 1.9e-27, "unit": "m", "tolerance": 0.05}]
---

## Problem

(20 puncte)

Explozia la distanță a unei supernove, SN, poate produce fluctuații în intensitatea câmpului gravitațional la suprafața Pământului, fluctuații care, evaluate aproximativ, sunt egale cu $\Delta g = 10^{-19}$ N/kg. Un model de detector al acestor unde gravitaționale, reprezentat în desenul din figura 1, constă din două bare metalice, fiecare cu lungimea $l = 1$ m, fixate în unghi drept una față de cealaltă. Fiecare bară are un capăt perfect plan, polizat optic, pentru a putea reflecta un fascicul laser, și un capăt fixat rigid. Pentru reglarea semnalului optic primit de fotocelulă, poziția uneia dintre bare poate fi ajustată, cu ajutorul unui șurub de ajustare. În dispozitiv sunt incluse și două oglinzi semitransparente, fixate în unghi drept una față de cealaltă, ale căror orientări (înclinații cu $45^\circ$ față de direcția fascicolului emis de laser) sunt reprezentate în desen.

![Figura 1: schema detectorului: laserul, două oglinzi semitransparente O1 și O2, două bare metalice (B1 cu șurub de ajustare) și fotocelula; în dreapta, supernova SN](/problems/onaa-19-s2-p-03-detector.png)

a. Ca urmare a unui mic impuls longitudinal, pe care un dispozitiv piezoelectric îl dă capetelor libere ale celor două bare, acestea oscilează longitudinal cu elongațiile $y(t) = a\,e^{-\mu t}\cos(\omega t + \varphi)$, unde $a$, $\mu$, $\omega$ și $\varphi$ sunt constante. Să se determine valoarea constantei $\mu$, dacă, după $t = 50$ s, amplitudinea mișcării capătului liber al fiecărei bare s-a redus cu $\alpha = 20\%$.

b. Cunoscând că viteza undelor longitudinale din fiecare bară, $v = \sqrt{E/\rho}$, să se determine cea mai mică valoare a pulsației luminii din fascicolul laser, $\omega_{min}$, utilizată în experiment, dacă barele sunt făcute din aluminiu, pentru care se cunosc: densitatea, $\rho = 2700$ kg/m$^3$; modulul lui Young, $E = 7{,}1\cdot10^{10}$ N/m$^2$.

c. Pentru bara $B_1$, cu lungimea $l$, să se determine variația $\Delta l$ a lungimii acesteia, provocată de o variație $\Delta g$ a accelerației gravitaționale, rezultat al exploziei unei supernove, SN, în funcție de lungimea $l$ a barei și de constantele de material ale acesteia. Răspunsul detectorului la această schimbare apare numai pe direcția uneia dintre bare, $B_1$.

d. Să se marcheze schematic traseul fascicolului laser de la emisia sa și până la incidența pe fotocelulă.

## Solution

**a)** Amplitudinea scade ca $a\,e^{-\mu t}$; o reducere cu $\alpha = 20\%$ după $t = 50$ s înseamnă $e^{-\mu t} = 1 - \alpha$, deci

$$\mu = -\frac{\ln(1-\alpha)}{t} \approx 4{,}5\cdot10^{-3}\ \text{s}^{-1}.$$

**b)** Pulsația minimă corespunde celei mai mari perioade a oscilațiilor longitudinale ale barei fixate la un capăt (lungimea barei este un sfert de lungime de undă), $\nu_{min} = \dfrac{v}{4l}$:

$$\omega_{min} = 2\pi\nu_{min} = \frac{\pi}{2l}\sqrt{\frac E\rho} \approx 8{,}1\cdot10^{3}\ \frac{\text{rad}}{\text{s}}.$$

**c)** Variația lungimii barei:

$$\Delta l = \frac{\rho\,l^2\,\Delta g}{2E} \approx 1{,}9\cdot10^{-27}\ \text{m}.$$

**d)** Fotocelula primește două semnale luminoase, reflectate de la capetele libere ale ambelor bare (fasciculul emis de laser este împărțit de oglinzile semitransparente $O_1$ și $O_2$, reflectat de capetele libere ale barelor și recombinat înainte de a ajunge la fotocelulă).
