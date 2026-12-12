---
id: onaa-22-s2-p-01
title: Venus și Pământul
contest: ONAA
year: 2022
round: Seniori 2
topics: [Spherical astronomy, Magnitudes, Planetary science]
difficulty: 5
answer: a) $h_{\max} = r_P\sin i \approx i\,r_P$, $\tan\beta \approx \dfrac{i\,r_P}{r_P - r_V}$; b) $m_P = m_M - 2{,}5\lg\left[\dfrac{\alpha_P D_P^2}{\alpha_M D_M^2}\cdot\dfrac{r_M^2(r_M - r_P)^2}{r_P^2(r_P - r_V)^2}\right]$; c) $\sin\delta_{VS} \approx i\,\dfrac{r_V}{r_P - r_V}$
---

## Problem

(30 puncte)

Dintr-un punct aflat în afara atmosferei lui Venus, un observator privește pe cerul lui Venus și vede Pământul.

a) Să se determine: 1) distanța dintre ecliptica lui Venus și ecliptica Pământului, în momentul în care aceasta are valoarea maximă, $h_{\max}$; 2) înălțimea unghiulară a Pământului, $\beta$, față de planul eclipticii lui Venus. Orbitele celor două planete în jurul Soarelui sunt cercuri concentrice, cu razele $r_V$ și respectiv $r_P > r_V$. Unghiul dintre planele celor două ecliptici este $i = 3^\circ{,}4$, pentru care se poate considera $\cos i \approx 1$. 3) Să se precizeze configurația Pământului pe cerul lui Venus.

b) Să se estimeze magnitudinea aparentă a Pământului, privit de pe Venus, $m_P$, în situația precizată.

Se cunosc: magnitudinea aparentă a lui Marte, văzut de pe Pământ, $m_M$, când Marte este în opoziție; diametrul Pământului, $D_P$; diametrul lui Marte, $D_M$; albedoul suprafeței Pământului, $\alpha_P$; albedoul suprafeței lui Marte, $\alpha_M$.

c) Să se determine distanța unghiulară geocentrică dintre Venus și Soare, $\delta_{VS}$, corespunzătoare momentului precizat.

## Solution

**a)** 1) Distanța maximă dintre ecliptica lui Venus și cea a Pământului se atinge la $90^\circ$ de linia nodurilor (Pământul în punctul cel mai înalt deasupra planului eclipticii lui Venus):
$$h_{\max} = r_P\sin i \approx i\cdot r_P \quad (i \text{ în radiani}).$$
2) Cu distanța în planul eclipticii lui Venus $d_{\min} = r_P\cos i - r_V \approx r_P - r_V$,
$$\tan\beta = \frac{h_{\max}}{r_P\cos i - r_V} \approx \frac{h_{\max}}{r_P - r_V} = \frac{i\,r_P}{r_P - r_V}.$$
3) Configurația: Pământul se află în punctul cel mai înalt deasupra eclipticii lui Venus (la $90^\circ$ de nodurile orbitei), în aceeași direcție față de Soare ca și Venus (longitudinile eclipticale heliocentrice egale, $\lambda_P = \lambda_V$), adică Venus se află la conjuncția inferioară, la distanța minimă $r_P - r_V$ de Pământ.

**b)** Fluxul luminii solare reflectate de Pământ la distanța $r_P - r_V$ de Pământ (privit de pe Venus) este
$$\phi_P = \frac{L_0}{64\pi}\cdot\frac{\alpha_PD_P^2}{r_P^2(r_P - r_V)^2},$$
iar pentru Marte în opoziție, privit de pe Pământ,
$$\phi_M = \frac{L_0}{64\pi}\cdot\frac{\alpha_MD_M^2}{r_M^2(r_M - r_P)^2},$$
cu $L_0$ luminozitatea Soarelui și $r_M$ raza orbitei lui Marte. Din $m_P - m_M = -2{,}5\lg\dfrac{\phi_P}{\phi_M}$:
$$m_P = m_M - 2{,}5\lg\left[\frac{\alpha_PD_P^2}{\alpha_MD_M^2}\cdot\frac{r_M^2(r_M - r_P)^2}{r_P^2(r_P - r_V)^2}\right].$$

**c)** Distanța dintre Pământ și Venus este $PV \approx r_P - r_V$ (din teorema cosinusului, cu unghiul la Soare $\approx i \approx 3{,}4^\circ$, $\cos i \approx 1$). În triunghiul $SPV$, unghiul la $P$ este $\delta_{VS}$ (distanța unghiulară Venus–Soare văzută de pe Pământ), iar teorema sinusurilor $\dfrac{SV}{\sin\delta_{VS}} = \dfrac{PV}{\sin i}$ dă
$$\sin\delta_{VS} = \frac{r_V\sin i}{r_P - r_V} \approx i\,\frac{r_V}{r_P - r_V}.$$
