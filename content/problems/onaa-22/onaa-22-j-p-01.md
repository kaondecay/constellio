---
id: onaa-22-j-p-01
title: Nemesidis și Centura Oort
contest: ONAA
year: 2022
round: Juniori
topics: [Celestial mechanics]
difficulty: 4
answer: a) $T_N \approx 27$ milioane de ani; b) $a \approx 9\cdot 10^4$ UA $= 13{,}5\cdot 10^{12}$ km
numericParts: [{"label": {"en": "a) Orbital period", "ro": "a) Perioada mișcării"}, "value": 2.7e7, "unit": "ani", "tolerance": 0.03}, {"label": {"en": "b) Semi-major axis", "ro": "b) Semiaxa mare"}, "value": 90000, "unit": "UA", "tolerance": 0.03}]
---

## Problem

(30 puncte)

Se știe că Soarele are un satelit, numit *Nemesidis*, o stea foarte slabă și deci invizibilă de pe Pământ, din a cărei orbită eliptică jumătate se află în „centura Oort" din jurul Soarelui, acolo unde există numeroase roiuri de comete așa cum indică desenul din figura 1.

Trecerea lui Nemesidis prin centura Oort perturbă mișcările cometelor, ceea ce generează pe Pământ fenomenul denumit „*ploaie de stele*". Durata acestui fenomen, $T \approx 6{,}2$ milioane ani, este egală cu durata călătoriei lui Nemesidis în interiorul centurii Oort.

S-a stabilit, de asemenea, că dispariția unor specii de viețuitoare de pe Pământ a coincis în timp cu „ploaia de stele".

![Fig. 1: orbita eliptică a lui Nemesidis, cu periheliul Ph și afeliul Ah, o jumătate din ea aflându-se în centura Oort; Soarele se află în focar, la 0,15a de periheliu; punctele A și B marchează intrarea și ieșirea din centură](/problems/onaa-22-j-p-01-centura-oort.png)

Să se determine:

a) perioada mișcării lui Nemesidis în jurul Soarelui;

b) semiaxa mare a orbitei sale eliptice, în al cărei focar se află Soarele.

Se știe că distanța minimă dintre Nemesidis și Soare este $r_{\min} = 0{,}15\,a$.

Se cunosc: perioada rotației Pământului în jurul Soarelui, $T_P = 1$ an, raza orbitei circulare a Pământului în jurul Soarelui, $R = 1$ UA $= 150$ milioane km.

## Solution

**a)** Din legea a doua a lui Kepler (legea ariilor), durata parcurgerii unei porțiuni din orbită este proporțională cu aria măturată de raza vectoare. Porțiunea din interiorul centurii Oort (de la $A$ la $B$, prin periheliu) mătură aria
$$\Delta S = \frac{1}{2}S_{elipsa} - S_{\triangle ASB} = \frac{1}{2}\pi ab - 0{,}85\,ab = \left(\frac{\pi}{2} - 0{,}85\right)ab,$$
unde $\triangle ASB$ are baza $AB = 2b$ și înălțimea $0{,}85a$ (Soarele se află la $0{,}15a$ de periheliu, iar $AB$ la distanța $a$ de el). Fracțiunea din aria elipsei este
$$\eta = \frac{\Delta S}{\pi ab} = \frac{\dfrac{\pi}{2} - 0{,}85}{\pi} \approx 0{,}23.$$
Durata călătoriei în centură este aceeași fracțiune din perioada orbitală: $T = \eta T_N$, deci
$$T_N = \frac{T}{\eta} \approx \frac{6{,}2}{0{,}23} \approx 27 \text{ milioane de ani}.$$

**b)** Din legea a treia a lui Kepler, scrisă pentru Pământ și pentru Nemesidis, $\dfrac{T_P^2}{R^3} = \dfrac{T_N^2}{a^3}$:
$$a = R\sqrt[3]{\left(\frac{T_N}{T_P}\right)^2} = 1\ \mathrm{UA}\cdot\sqrt[3]{(2{,}7\cdot 10^7)^2} \approx 9\cdot 10^4\ \mathrm{UA} \approx 13{,}5\cdot 10^{12}\ \mathrm{km}.$$
