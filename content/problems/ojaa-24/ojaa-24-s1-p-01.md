---
id: ojaa-24-s1-p-01
title: Sistem binar de stele
contest: OJAA
year: 2024
round: Seniori 1
topics: [Celestial mechanics, Binaries and Variables]
difficulty: 3
answer: b. a \ge 0,272 \text{ UA}
numericParts: [{"label": {"en": "b) Minimum value of $a$", "ro": "b) Valoarea minimă a lui $a$"}, "value": 0.272, "unit": "UA"}]
---

## Problem

Un sistem binar este format din două stele de mase $M_1$ și $M_2$ ce orbitează în jurul centrului de masă pe traiectorii circulare, distanța dintre cele două corpuri fiind $a$.
a. (12 puncte) Arătați că, din punct de vedere al forței de atracție și energiei potențiale, sistemul poate fi aproximat cu unul în care masa redusă $\mu = \frac{M_1 M_2}{M_1+M_2}$ orbitează pe un cerc de rază $a$ în jurul masei totale $M = M_1 + M_2$, aflată în repaus.
b. (8 puncte) Ce condiție trebuie îndeplinită de semiaxa sistemului pentru ca un telescop cu diametrul $D = 0,61\text{ m}$ să poată vedea componentele sistemului ca două entități diferite (aflate la distanța $d = 1\text{ pc}$ de observator) în lungimea de undă $\lambda = 660\text{ nm}$?

## Solution

**a.** Pentru aștrii reali ai sistemului binar, forța de interacțiune respectă legea atracției universale a lui Newton:
$$ F = K \frac{M_1 M_2}{a^2} $$
Pentru modelul teoretic (masa redusă orbitând masa totală), forța de interacțiune este:
$$ F' = K \frac{M \mu}{a^2} = K \frac{(M_1 + M_2)}{a^2} \frac{M_1 M_2}{(M_1 + M_2)} = K \frac{M_1 M_2}{a^2} = F $$
În mod similar, energia potențială de interacție a corpurilor reale este:
$$ E_P = -K \frac{M_1 M_2}{a} $$
Iar pentru sistemul teoretic:
$$ E_P' = -K \frac{M \mu}{a} = -K \frac{(M_1 + M_2)}{a} \frac{M_1 M_2}{(M_1 + M_2)} = -K \frac{M_1 M_2}{a} = E_P $$
Acest lucru demonstrează echivalența celor două sisteme din prisma forței și a energiei potențiale gravitaționale.

**b.** Condiția care trebuie îndeplinită este ca separarea unghiulară a celor două stele ($\delta$) să fie mai mare sau egală cu puterea separatoare (limita de rezoluție) a telescopului ($\theta_{min}$):
$$ \delta = \frac{a}{d} \ge \theta_{min} $$
Conform criteriului lui Rayleigh, rezoluția este:
$$ \theta_{min} = 1,22 \frac{\lambda}{D} $$
Prin urmare:
$$ a \ge 1,22 \frac{d \cdot \lambda}{D} $$
Utilizând $d = 1\text{ pc}$ (echivalent cu $\sim 206265\text{ UA}$), $\lambda = 660 \cdot 10^{-9}\text{ m}$ și $D = 0,61\text{ m}$:
$$ \theta_{min} = 1,22 \cdot \frac{660 \cdot 10^{-9}}{0,61} = 1,32 \cdot 10^{-6} \text{ rad} $$
$$ a \ge 1,32 \cdot 10^{-6} \cdot 206265 \text{ UA} \approx 0,272 \text{ UA} $$
Așadar, semiaxa mare trebuie să respecte condiția $a \ge 0,272 \text{ UA}$.
