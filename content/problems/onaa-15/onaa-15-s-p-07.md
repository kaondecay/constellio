---
id: onaa-15-s-p-07
title: Răsăritul și apusul sateliților
contest: ONAA
year: 2015
round: Seniori
topics: [Spherical astronomy, Celestial mechanics]
difficulty: 5
answer: a) $t = \dfrac{2\arccos(R/r_i)}{\omega_i \mp \omega}$, $S_2$ rămâne vizibil mai mult, apusul: $S_1$ apoi $S_2$; b) $\Delta t_{acelasi\ sens} > \Delta t_{sens\ opus}$; c) $\dfrac{\pi+\beta_1}{\omega_1\mp\omega} = \dfrac{\beta_2}{\omega_2\mp\omega}$
---

## Problem

(10 puncte)

**Răsăritul și apusul sateliților.** Doi sateliți artificiali ai Pământului, $S_1$ și $S_2$, care evoluează pe orbite circulare ecuatoriale diferite, răsar simultan pentru un același observator $O$ aflat în repaus într-un punct de pe ecuator.

Pentru fiecare dintre următoarele situații:

1. Sensurile rotațiilor sateliților sunt aceleași cu sensul rotației proprii a Pământului;
2. Sensurile rotațiilor sateliților sunt opuse sensului rotației proprii a Pământului

Se cere:

a) Să se determine durata vizibilității satelitului $S_1$ și respectiv durata vizibilității satelitului $S_2$ și să se compare aceste durate în cazurile 1. și 2. și precizați ordinea apusului celor doi sateliți în cazul 1 și respectiv 2.

b) Să se determine intervalul de timp dintre momentele apusurilor celor doi sateliți în situațiile 1. și 2. Comparați aceste durate

c) Determinați pentru fiecare din situațiile 1 și respectiv 2 condiția ca după răsăritul simultan al celor doi sateliți, în raport cu același observator, sateliții să apună simultan.

Se cunosc: $R$ – raza ecuatorială a Pământului; $r_1$ și $r_2$ – razele orbitelor celor doi sateliți ($r_2 > r_1$); $\omega$ – viteza unghiulară a rotației Pământului în jurul axei proprii; $\omega_1$ și $\omega_2$ – vitezele unghiulare ale celor doi sateliți ($\omega_1 > \omega;\ \omega_2 > \omega$).

## Solution

Notăm $\beta_i = \arccos\dfrac{R}{r_i}$ (unghiul la centru dintre observator și punctul de orizont al satelitului $i$). Între răsărit și apus raza satelitului descrie față de centru unghiul $\alpha_i = \alpha + 2\beta_i$ sau $2\beta_i - \alpha$, unde $\alpha = \omega t$ este unghiul descris de observator.

**a)** Situația 1 (același sens): $\omega_it - \omega t = 2\beta_i$, deci

$$t_{i,1} = \frac{2\arccos(R/r_i)}{\omega_i - \omega}.$$

Situația 2 (sensuri opuse): $\omega_it + \omega t = 2\beta_i$, deci

$$t_{i,2} = \frac{2\arccos(R/r_i)}{\omega_i + \omega}.$$

Cum $r_2 > r_1$ avem $\omega_2 < \omega_1$ și $\beta_2 > \beta_1$, de unde $t_{2,1} > t_{1,1}$ și $t_{2,2} > t_{1,2}$: în ambele situații $S_2$ este vizibil mai mult, deci ordinea apusului este $S_1$, apoi $S_2$.

**b)** Intervalele dintre apusuri:

$$(\Delta t)_{1} = 2\left[\frac{\arccos(R/r_2)}{\omega_2-\omega} - \frac{\arccos(R/r_1)}{\omega_1-\omega}\right],\qquad (\Delta t)_{2} = 2\left[\frac{\arccos(R/r_2)}{\omega_2+\omega} - \frac{\arccos(R/r_1)}{\omega_1+\omega}\right].$$

Se arată că $(\Delta t)_1 > (\Delta t)_2$: intervalul dintre apusuri este mai mare când sateliții se rotesc în sensul rotației Pământului.

**c)** Condiția de apus simultan: $S_1$ face în plus o rotație completă în raport cu observatorul. Situația 1: $\omega_1t = 2\pi + 2\beta_1 + \omega t$ și $\omega_2t = 2\beta_2 + \omega t$; situația 2: $\omega_1t = 2\pi + 2\beta_1 - \omega t$ și $\omega_2t = 2\beta_2 - \omega t$. Eliminând $t$:

$$\text{(1)}\ \ \frac{\pi+\beta_1}{\omega_1-\omega} = \frac{\beta_2}{\omega_2-\omega},\qquad \text{(2)}\ \ \frac{\pi+\beta_1}{\omega_1+\omega} = \frac{\beta_2}{\omega_2+\omega}.$$
