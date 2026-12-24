---
id: onaa-22-s1-p-02
title: Razele de curbură ale traiectoriei Lunii
contest: ONAA
year: 2022
round: Seniori 1
topics: [Celestial mechanics, Planetary science]
difficulty: 5
answer: a) $r_{LP} \approx 0{,}7$ ua; b) $r_{LN} \approx 1{,}7$ ua (baremul: $\approx 1{,}8$ ua); c) ambele centre de curbură se află pe dreapta Soare–Pământ, înspre Soare
numericParts: [{"label": {"en": "a) Radius of curvature at full moon, for the mean Earth–Moon distance", "ro": "a) Raza de curbură la Lună Plină, pentru distanța medie Pământ–Lună"}, "value": 0.737, "unit": "UA", "range": [0.695, 0.77]}, {"label": {"en": "b) Radius of curvature at new moon, for the mean Earth–Moon distance", "ro": "b) Raza de curbură la Lună Nouă, pentru distanța medie Pământ–Lună"}, "value": 1.7, "unit": "UA", "range": [1.6, 1.85]}]
---

## Problem

(30 puncte)

În raport cu centrul Pământului, traiectoria centrului Lunii este un cerc cu raza $r_L$. În raport cu centrul Soarelui, traiectoria centrului Pământului este un cerc cu raza $r_P = 1$ ua. Ca urmare, traiectoria centrului Lunii, în raport cu centrul Soarelui, este mult mai complicată.

![Fig. 1: orbita Lunii în jurul Pământului și orbita Pământului în jurul Soarelui, cu pozițiile de Lună Plină (LP) și Lună Nouă (LN), razele r_L și r_P](/problems/onaa-22-s1-p-02-luna.png)

Să se determine razele de curbură ale traiectoriei centrului Lunii, în pozițiile indicate de figura 1, corespunzătoare fazelor:

a) Lună Plină;

b) Lună Nouă.

c) Să se localizeze centrele de curbură ale traiectoriei centrului Lunii în cele două cazuri, în raport cu centrul Soarelui. Se cunoaște raportul maselor $M_P / M_S = 3\cdot 10^{-6}$.

## Solution

Raza de curbură în fiecare poziție este $\rho = \dfrac{v_{L,S}^2}{a_n}$, unde $v_{L,S}$ este viteza Lunii față de Soare și $a_n$ accelerația ei normală (față de Soare), egală cu rezultanta forțelor Soarelui și Pământului împărțită la masa Lunii. Vitezele se compun: $\vec v_{L,S} = \vec v_{L,P} + \vec v_{P,S}$, cu $v_{L,P} = \sqrt{\dfrac{KM_P}{r_L}}$ și $v_{P,S} = \sqrt{\dfrac{KM_S}{r_P}}$.

**a) Lună Plină.** Vitezele sunt paralele și de același sens, $v_{LP,S} = v_{L,P} + v_{P,S}$, iar atracțiile Pământului și Soarelui au același sens (spre centrul de curbură):
$$\frac{M_L v_{LP,S}^2}{r_{LP}} = K\frac{M_LM_P}{r_L^2} + K\frac{M_LM_S}{(r_P + r_L)^2},$$
de unde
$$r_{LP} = \frac{\left(\sqrt{\dfrac{1}{r_P}} + \sqrt{\dfrac{M_P}{M_S}\dfrac{1}{r_L}}\right)^2}{\dfrac{M_P}{M_S}\dfrac{1}{r_L^2} + \dfrac{1}{(r_P + r_L)^2}} \approx 0{,}7 \text{ ua}.$$

**b) Lună Nouă.** Vitezele sunt de sensuri opuse, $v_{LN,S} = v_{P,S} - v_{L,P}$, iar atracția Pământului este opusă celei a Soarelui:
$$\frac{M_L v_{LN,S}^2}{r_{LN}} = K\frac{M_LM_S}{(r_P - r_L)^2} - K\frac{M_LM_P}{r_L^2},$$
de unde
$$r_{LN} = \frac{\left(\sqrt{\dfrac{1}{r_P}} - \sqrt{\dfrac{M_P}{M_S}\dfrac{1}{r_L}}\right)^2}{\dfrac{1}{(r_P - r_L)^2} - \dfrac{M_P}{M_S}\dfrac{1}{r_L^2}}.$$
Numeric (cu $r_L \approx 3{,}84\cdot 10^5$ km $\approx 2{,}57\cdot 10^{-3}$ ua, valoare care nu este dată în enunț) se obține $r_{LN} \approx 1{,}7$ ua; baremul oficial indică $\approx 1{,}8$ ua.

**c)** Ambele centre de curbură se află pe dreapta Soare–Pământ–Lună, în direcția Soarelui (rezultanta forțelor este orientată spre Soare în ambele cazuri). Pentru Luna Plină, centrul de curbură $C_{LP}$ se află la $r_{LP} \approx 0{,}7$ ua de Lună, deci între Pământ și Soare, la circa $0{,}3$ ua de Soare. Pentru Luna Nouă, centrul $C_{LN}$ se află la $r_{LN} \approx 1{,}8$ ua de Lună (valoarea din barem), deci de partea opusă a Soarelui față de Pământ, la circa $0{,}8$ ua de Soare.
