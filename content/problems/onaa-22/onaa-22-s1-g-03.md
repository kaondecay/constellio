---
id: onaa-22-s1-g-03
title: Strălucirea unui asteroid
contest: ONAA
year: 2022
round: Seniori 1
topics: [Celestial mechanics, Photometry]
difficulty: 4
answer: d
---

## Problem

Variația strălucirii unui asteroid, presupus sferic și cu suprafață uniformă, detectată de pe Pământ, depinde de poziția și mișcarea reciprocă a Pământului și a asteroidului. Considerând că atât Pământul cât și asteroidul se mișcă pe orbite circulare în jurul Soarelui, așa cum indică desenul din figura 1, raza orbitei Pământului și raza orbitei asteroidului fiind $r_P$ și respectiv $r_A > r_P$, iar perioadele lor de revoluție fiind $T_P$ și respectiv $T_A$.

![Fig. 1: asteroidul, Pământul și Soarele; unghiul de fază alfa și distanța d_PA dintre Pământ și asteroid](/problems/onaa-22-s1-g-03-asteroid.png)

În aceste condiții perioada de variație a strălucirii asteroidului, este:

a) $T_{aparent} = \dfrac{T_P}{1 - \left(\dfrac{r_A}{r_P}\right)^{3/2}}$
b) $T_{aparent} = \dfrac{T_P}{1 + \left(\dfrac{r_P}{r_A}\right)^{3/2}}$
c) $T_{aparent} = \dfrac{T_P}{1 + \left(\dfrac{r_A}{r_P}\right)^{3/2}}$
d) $T_{aparent} = \dfrac{T_P}{1 - \left(\dfrac{r_P}{r_A}\right)^{3/2}}$

## Solution

Configurația Soare–Pământ–asteroid se repetă după o perioadă sinodică: $\dfrac{1}{T_{aparent}} = \dfrac{1}{T_P} - \dfrac{1}{T_A}$. Din legea a treia a lui Kepler, $T_A = T_P\left(\dfrac{r_A}{r_P}\right)^{3/2}$, deci
$$T_{aparent} = \frac{T_P}{1 - \left(\dfrac{r_P}{r_A}\right)^{3/2}}.$$

Răspuns corect: **d**.
