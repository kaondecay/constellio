---
id: onaa-21-s-g-10
title: Perioada reapariției satelitului artificial
contest: ONAA
year: 2021
round: Seniori
topics: [Celestial mechanics]
difficulty: 3
answer: d
---

## Problem

Un satelit artificial al Pământului se deplasează cu viteza $v$, pe o orbită circumterestră ecuatorială. Valorile perioadelor reapariției satelitului deasupra unui același punct fix de pe ecuator, considerând că: 1) sensul rotației satelitului este același cu sensul rotației Pământului în jurul propriei axe; 2) sensul rotației satelitului este invers față de sensul rotației Pământului în jurul propriei axe, sunt:

a) $\tau_1 = \dfrac{\pi g_0R^2T_0}{T_0v^3 - 2\pi g_0R^2}$; $\; \tau_2 = \dfrac{\pi g_0R^2T_0}{T_0v^3 + 2\pi g_0R^2}$
b) $\tau_1 = \dfrac{\pi g_0R^2T_0}{T_0v^3 + 2\pi g_0R^2}$; $\; \tau_2 = \dfrac{\pi g_0R^2T_0}{T_0v^3 - 2\pi g_0R^2}$
c) $\tau_1 = \dfrac{2\pi g_0R^2T_0}{T_0v^3 + 2\pi g_0R^2}$; $\; \tau_2 = \dfrac{2\pi g_0R^2T_0}{T_0v^3 - 2\pi g_0R^2}$
d) $\tau_1 = \dfrac{2\pi g_0R^2T_0}{T_0v^3 - 2\pi g_0R^2}$; $\; \tau_2 = \dfrac{2\pi g_0R^2T_0}{T_0v^3 + 2\pi g_0R^2}$

Se cunosc: perioada rotației proprii a Pământului, $T_0$; accelerația gravitațională la sol, $g_0$; raza Pământului la ecuator, $R$.

## Solution

Raza orbitei satelitului este $r = \dfrac{g_0R^2}{v^2}$, deci viteza lui unghiulară este $\omega = \dfrac{v}{r} = \dfrac{v^3}{g_0R^2}$. Viteza unghiulară a Pământului este $\omega_0 = \dfrac{2\pi}{T_0}$.

1) Același sens: viteza unghiulară relativă este $\omega - \omega_0$, deci
$$\tau_1 = \frac{2\pi}{\omega - \omega_0} = \frac{2\pi g_0R^2T_0}{T_0v^3 - 2\pi g_0R^2}.$$
2) Sens invers: viteza unghiulară relativă este $\omega + \omega_0$, deci
$$\tau_2 = \frac{2\pi}{\omega + \omega_0} = \frac{2\pi g_0R^2T_0}{T_0v^3 + 2\pi g_0R^2}.$$

Răspuns corect: **d**.
