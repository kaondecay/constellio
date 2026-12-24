---
id: onaa-26-s-p-01
title: Rachetă și satelit
contest: ONAA
year: 2026
round: Seniori
topics: [Celestial mechanics]
difficulty: 5
answer: $m/M \approx 0{,}05$ (pentru $k = 10$) sau $m/M \approx 0{,}15$ (pentru $k = 11$)
numericParts: [{"label": {"en": "Smaller value of $m/M$", "ro": "Valoarea mai mică a raportului $m/M$"}, "value": 0.0476, "range": [0.045, 0.051]}, {"label": {"en": "Larger value of $m/M$", "ro": "Valoarea mai mare a raportului $m/M$"}, "value": 0.1526, "tolerance": 0.03}]
---

## Problem

O rachetă a cărei masă este $M$ se mișcă uniform pe o orbită circulară de rază $1{,}25R$ în jurul Pământului (unde $R$ este raza Pământului).

Un satelit de masă $m$, aflat inițial pe rachetă, se desprinde de aceasta, fiind catapultat pe direcția și în sensul mișcării rachetei, continuându-și apoi mișcarea pe o orbită eliptică cu apogeul la distanța $10R$ față de centrul Pământului.

Pentru ce valori ale raportului $\dfrac{m}{M}$ satelitul întâlnește racheta după o rotație completă a satelitului în jurul Pământului?

## Solution

Notații: $v_0$ — viteza ansamblului înainte de desprindere; $v_1$, $v_2$ — vitezele satelitului, respectiv ale rachetei imediat după desprindere; $u_1$, $u_2$ — vitezele la apogeu ($10R$, respectiv $nR$, cu $n$ real); $T_1$, $T_2$ — perioadele după desprindere.

Satelitul întâlnește racheta după o rotație completă a lui doar dacă raportul perioadelor este un număr întreg supraunitar, $\dfrac{T_1}{T_2} = k$, $k \in \mathbb Z$, $k > 1$, iar racheta nu cade pe Pământ după desprindere, adică $n > 1$.

Din a treia lege a lui Kepler, $\left(\dfrac{T_1}{T_2}\right)^2 = \left(\dfrac{a_1}{a_2}\right)^3$, cu semiaxele
$$a_1 = \frac12\left(\frac{5R}{4} + 10R\right) = \frac{45R}{8},\qquad a_2 = \frac12\left(\frac{5R}{4} + nR\right) = \frac{5 + 4n}{8}R.$$

Viteza inițială din echilibrul pe orbita circulară de rază $\dfrac{5R}{4}$: $v_0 = 2\sqrt{\dfrac{g_0 R}{5}}$. Conservarea impulsului: $(M + m)v_0 = m v_1 + M v_2$.

Pentru fiecare corp se conservă energia și momentul cinetic între desprindere și apogeu (relațiile $mv_1\cdot\frac{5R}{4} = mu_1\cdot 10R$, deci $u_1 = v_1/8$, și $u_2 = \dfrac{5v_2}{4n}$). Rezultă
$$v_1 = \frac{4v_0}{3},\qquad v_2 = 2v_0\sqrt{\frac{2n}{4n + 5}}.$$

Înlocuind în conservarea impulsului: $\dfrac{2n}{4n+5} = \left(\dfrac12 - \dfrac{m}{6M}\right)^2$. Notând $x = \left(\dfrac12 - \dfrac{m}{6M}\right)^2$, $n = \dfrac{5x}{2(1 - 2x)}$, iar condiția $n > 1$ dă $x > \dfrac{2}{9}$, adică $0 < \dfrac{m}{M} < 3 - 2\sqrt2$.

Din $k = \left(\dfrac{45}{5 + 4n}\right)^{3/2}$ se obține $n = \dfrac54\left(\dfrac{9}{k^{2/3}} - 1\right)$, de unde
$$\frac{m}{M} = 3 - \sqrt{2\left(9 - k^{2/3}\right)}.$$
Dubla inegalitate impune $9{,}53 < k < 11{,}2$, deci $k = 10$ sau $k = 11$:
$$k = 10:\ \frac{m}{M} \approx 0{,}05;\qquad k = 11:\ \frac{m}{M} \approx 0{,}15.$$
