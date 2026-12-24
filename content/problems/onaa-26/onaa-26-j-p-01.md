---
id: onaa-26-j-p-01
title: Sistemul planetar
contest: ONAA
year: 2026
round: Juniori
topics: [Celestial mechanics]
difficulty: 4
answer: a) $T_1 \approx 0{,}2988$, $T_2 \approx 1{,}111$, $T_3 \approx 3{,}341$ ani; $S_{12} \approx 0{,}235$, $S_{23} \approx 1{,}664$ ani; b) $\approx 15{,}6$ zile; c) $\approx 103{,}5$ zile; d) $\varepsilon_{max} \in [24{,}1^\circ;\,25{,}15^\circ]$; e) $v_{rel} \in [81{,}05;\,83{,}05]$ km/s
numericParts: [{"label": "a) $T_1$", "value": 0.2988, "unit": "ani", "tolerance": 0.01}, {"label": "a) $T_2$", "value": 1.111, "unit": "ani", "tolerance": 0.01}, {"label": "a) $T_3$", "value": 3.341, "unit": "ani", "tolerance": 0.01}, {"label": {"en": "a) Synodic period of $P_1$", "ro": "a) Perioada sinodică a lui $P_1$"}, "value": 0.2355, "unit": "ani", "tolerance": 0.015}, {"label": {"en": "a) Synodic period of $P_3$", "ro": "a) Perioada sinodică a lui $P_3$"}, "value": 1.664, "unit": "ani", "tolerance": 0.015}, {"label": {"en": "b) Time interval", "ro": "b) Intervalul de timp"}, "value": 15.6, "unit": "zile", "tolerance": 0.02}, {"label": {"en": "c) Time interval", "ro": "c) Intervalul de timp"}, "value": 103.5, "unit": "zile", "tolerance": 0.02}, {"label": {"en": "d) Smallest maximum elongation", "ro": "d) Valoarea minimă a elongației maxime"}, "value": 24.1, "unit": "°", "toleranceAbs": 0.2}, {"label": {"en": "d) Largest maximum elongation", "ro": "d) Valoarea maximă a elongației maxime"}, "value": 25.15, "unit": "°", "toleranceAbs": 0.2}, {"label": {"en": "e) Maximum relative speed", "ro": "e) Viteza relativă maximă"}, "value": 83.02, "unit": "km/s", "toleranceAbs": 0.4}, {"label": {"en": "e) Minimum relative speed", "ro": "e) Viteza relativă minimă"}, "value": 81.02, "unit": "km/s", "toleranceAbs": 0.4}]
---

## Problem

În majoritatea sistemelor planetare cunoscute, planetele se rotesc în același sens cu steaua centrală (mișcare progradă). Totuși, considerăm un sistem ipotetic format dintr-o stea centrală de masă $M = 1{,}4\,M_\odot$ și trei planete ale căror orbite sunt coplanare. Planeta a doua ($P_2$) servește drept bază pentru un observator situat pe această planetă.

Datele sistemului sunt următoarele:

- Planeta $P_1$: mișcare retrogradă ($a_1 = 0{,}5$ UA, $e_1 = 0{,}02$);
- Planeta $P_2$: mișcare progradă ($a_2 = 1{,}2$ UA, $e_2 = 0{,}0$);
- Planeta $P_3$: mișcare progradă ($a_3 = 2{,}5$ UA, $e_3 = 0{,}04$).

Presupunând momentan că toate planetele se mișcă pe orbite circulare.

a) [3 p] Calculați perioadele de revoluție siderale ale celor trei planete ($T_1$, $T_2$, $T_3$) în ani terestri și perioadele sinodice ale planetelor $P_1$ și $P_3$ raportate la observatorul de pe $P_2$.

b) [4 p] Determinați intervalul de timp necesar planetei $P_1$ pentru a trece de la poziția de elongație estică maximă la poziția de conjuncție inferioară.

c) [4 p] Calculați intervalul de timp în care planeta $P_3$ se deplasează de la opoziție la prima sa cuadratură vestică.

Ținând cont de valorile excentricităților menționate în datele inițiale,

d) [5 p] Determinați intervalul (valorile minimă și maximă) al unghiului de elongație maximă ($\varepsilon_{max}$) sub care este văzută planeta $P_1$ de către observatorul de pe $P_2$.

e) [4 p] Calculați viteza relativă maximă și minimă ($v_{rel}$) a planetei $P_1$ față de planeta $P_2$ în momentele în care aceasta se află în conjuncție inferioară.

## Solution

**a)** Din a treia lege a lui Kepler generalizată, $T = \sqrt{a^3/M}$ (în ani și UA):
$$T_1 = \sqrt{0{,}5^3/1{,}4} \approx 0{,}2988\ \text{ani},\quad T_2 = \sqrt{1{,}2^3/1{,}4} \approx 1{,}111\ \text{ani},\quad T_3 = \sqrt{2{,}5^3/1{,}4} \approx 3{,}341\ \text{ani}.$$
$P_1$ este retrogradă, deci $S_{12} = \dfrac{T_1 T_2}{T_1 + T_2} \approx 0{,}235$ ani, iar $P_3$ este progradă: $S_{23} = \dfrac{T_2 T_3}{T_3 - T_2} \approx 1{,}664$ ani.

**b)** La elongația maximă, triunghiul Stea–$P_1$–$P_2$ este dreptunghic în $P_1$: $\sin\alpha = \dfrac{a_1}{a_2} = \dfrac{0{,}5}{1{,}2}$, deci $\alpha \approx 24{,}62^\circ$. Unghiul heliocentric dintre razele spre $P_1$ și $P_2$ este $\beta = 90^\circ - \alpha \approx 65{,}38^\circ$. Deoarece $P_1$ este retrogradă, se mișcă „în întâmpinarea” lui $P_2$:
$$\Delta t = \frac{\beta}{360^\circ}\,S_{12} \approx \frac{65{,}38}{360}\cdot 0{,}235 \approx 0{,}0427\ \text{ani} \approx 15{,}6\ \text{zile}.$$

**c)** La cuadratură, unghiul $P_2$–$P_3$–Stea este $90^\circ$, deci $\cos\beta = \dfrac{a_2}{a_3} = 0{,}48$ și $\beta \approx 61{,}31^\circ$. Timpul scurs:
$$\Delta t = \frac{\beta}{360^\circ}\,S_{23} \approx \frac{61{,}31}{360}\cdot 1{,}664 \approx 0{,}283\ \text{ani} \approx 103{,}5\ \text{zile}.$$

**d)** Distanța $r_1$ variază între periastru și apoastru: $r_{1,min} = a_1(1-e_1) = 0{,}49$ UA și $r_{1,max} = a_1(1+e_1) = 0{,}51$ UA. Atunci
$$\sin\varepsilon_{min} = \frac{0{,}49}{1{,}2} \approx 0{,}4083 \Rightarrow \varepsilon_{min} \approx 24{,}1^\circ,\qquad \sin\varepsilon_{max} = \frac{0{,}51}{1{,}2} = 0{,}425 \Rightarrow \varepsilon_{max} \approx 25{,}15^\circ.$$

**e)** Pentru valorile extreme, conjuncția inferioară coincide cu periastrul, respectiv cu apoastrul orbitei lui $P_1$. La conjuncția inferioară mișcările sunt în sensuri opuse, deci vitezele se însumează: $v_{rel} = v_1 + v_2$.

$$v_2 = \sqrt{\frac{GM}{a_2}} \approx 29{,}78\sqrt{\frac{1{,}4}{1{,}2}} \approx 32{,}17\ \text{km/s}.$$
$$v_{1,max} = \sqrt{\frac{GM(1+e_1)}{a_1(1-e_1)}} \approx 50{,}88\ \text{km/s},\qquad v_{1,min} = \sqrt{\frac{GM(1-e_1)}{a_1(1+e_1)}} \approx 48{,}88\ \text{km/s}.$$
Deci $v_{rel,max} \approx 83{,}05$ km/s și $v_{rel,min} \approx 81{,}05$ km/s.
