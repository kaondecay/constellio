---
id: onaa-24-j1-p-03
title: Marte și Pământul
contest: ONAA
year: 2024
round: Juniori 1
topics: [Planetary science, Celestial mechanics]
difficulty: 2
answer: a) $M \approx 6{,}07\cdot 10^{24}$ kg; b) $\rho \approx 5614$ kg/m³; c) $g_{Marte} \approx 3{,}92$ m/s²
numericParts: [{"label": {"en": "a) Mass of the Earth", "ro": "a) Masa Pământului"}, "value": 6.07e24, "unit": "kg", "tolerance": 0.015}, {"label": {"en": "b) Mean density of the Earth", "ro": "b) Densitatea medie a Pământului"}, "value": 5610, "unit": "kg/m^3", "tolerance": 0.015}, {"label": {"en": "c) Gravitational acceleration on Mars", "ro": "c) Accelerația gravitațională pe Marte"}, "value": 3.92, "unit": "m/s^2", "tolerance": 0.015}]
---

## Problem

(15 puncte)

Raza planetei Marte reprezintă $0{,}53$ din raza globului pământesc, iar masa ei $0{,}11$ din masa Pământului. Se consideră accelerația în căderea liberă pe Pământ $g = 10\ \text{m/s}^2$, raza medie a Pământului $R = 6370$ km și constanta de atracție gravitațională $k = 6{,}68\cdot 10^{-8}\ \text{cm}^3/\text{g}\cdot\text{s}^2$. Determinați:

a) (5 puncte) masa Pământului;

b) (5 puncte) densitatea medie a Pământului;

c) (5 puncte) valoarea accelerației în căderea liberă pe planeta Marte.

## Solution

**a)** Forța de atracție dintre Pământ și un corp aflat la suprafața sa este $F = k\dfrac{mM}{R^2}$ (distanța dintre centre este $R + r \approx R$, deoarece corpul este mic față de Pământ). Această forță este chiar greutatea corpului: $mg = k\dfrac{mM}{R^2}$, de unde
$$M = \frac{gR^2}{k} = \frac{10\cdot 6370^2\cdot 10^6}{6{,}68\cdot 10^{-11}} \approx 6{,}074\cdot 10^{24}\ \text{kg}.$$
(Barem: $6{,}074\cdot 10^{21}$ t, cu $k = 6{,}68\cdot 10^{-11}\ \text{N m}^2/\text{kg}^2$.)

**b)** Pământul este considerat sferic:
$$V = \frac{4\pi R^3}{3} = \frac{4\cdot 3{,}14\cdot 6370^3\cdot 10^9}{3} \approx 1{,}082\cdot 10^{21}\ \text{m}^3,$$
$$\rho = \frac{M}{V} = \frac{6{,}074\cdot 10^{24}}{1{,}082\cdot 10^{21}} \approx 5613{,}7\ \text{kg/m}^3.$$

**c)** Pe Pământ $g_1 = k\dfrac{M_1}{R_1^2}$, pe Marte $g_2 = k\dfrac{M_2}{R_2^2}$. Împărțind relațiile:
$$g_2 = \frac{M_2}{M_1}\left(\frac{R_1}{R_2}\right)^2 g_1 = 0{,}11\cdot\left(\frac{1}{0{,}53}\right)^2\cdot 10 \approx 3{,}92\ \text{m/s}^2.$$
