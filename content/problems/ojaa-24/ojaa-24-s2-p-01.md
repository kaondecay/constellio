---
id: ojaa-24-s2-p-01
title: Pulsar în domeniul razelor X
contest: OJAA
year: 2024
round: Seniori 2
topics: [Celestial mechanics, Binaries and Variables]
difficulty: 3
answer: M_c = 0,02 M_S
---

## Problem

Un pulsar în domeniul razelor X, format din două corpuri cerești, are o perioadă orbitală de 42 de minute. Steaua neutronică se mișcă pe o orbită circulară în jurul centrului de masă cu o viteză de $11\text{ km/s}$, în timp ce companionul său nevăzut are o viteză de $770\text{ km/s}$. Determinați masa companionului exprimată în mase solare. (20 de puncte)

## Solution

Notăm componentele sistemului: pulsarul (steaua neutronică) $X$ cu masa $M_x$ și viteza orbitală $v_x$, și companionul $C$ cu masa $M_c$ și viteza $v_c$. 
Semiaxele elipselor din jurul centrului comun de masă se determină din relația vitezelor orbitale:
$$ v_x = \frac{2\pi a_x}{T} \implies a_x = \frac{v_x T}{2\pi} \approx \frac{11 \cdot (42 \cdot 60)}{2\pi} \approx 4414\text{ km} $$
$$ v_c = \frac{2\pi a_c}{T} \implies a_c = \frac{v_c T}{2\pi} \approx \frac{770 \cdot (42 \cdot 60)}{2\pi} \approx 308980\text{ km} $$
Distanța de separare totală dintre stele este suma semiaxelor: $a = a_x + a_c$.
Folosind legea a III-a a lui Kepler, masa totală a sistemului $M_t = M_c + M_x$ este:
$$ M_t = \left(\frac{2\pi}{T}\right)^2 \frac{a^3}{G} \approx 2,87 \cdot 10^{30}\text{ kg} = 1,435 M_S $$
Deoarece poziția centrului de masă dictează conservarea impulsurilor $M_x a_x = M_c a_c$, rezultă proporția:
$$ \frac{M_x}{M_c} = \frac{a_c}{a_x} $$
Exprimăm masa totală în funcție de masa companionului:
$$ M_t = M_c + M_x = M_c \left(1 + \frac{a_c}{a_x}\right) $$
Izolând $M_c$:
$$ M_c = \frac{M_t}{1 + \frac{a_c}{a_x}} = \frac{1,435 M_S}{1 + \frac{308980}{4414}} \approx \frac{1,435 M_S}{1 + 70} \approx 0,02 M_S $$
