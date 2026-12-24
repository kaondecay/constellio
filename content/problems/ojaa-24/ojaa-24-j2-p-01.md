---
id: ojaa-24-j2-p-01
title: Planeta Venus cercetată de un satelit
contest: OJAA
year: 2024
round: Juniori 2
topics: [Celestial mechanics]
difficulty: 3
answer: a) 11250 \text{ km}, b) 0,33, c) 3h 36m 23s, d) 1,99 \cdot 10^{30} \text{ kg}
numericParts: [{"label": {"en": "a) Semi-major axis", "ro": "a) Semiaxa mare"}, "value": 11250, "unit": "km", "tolerance": 0.01}, {"label": {"en": "b) Eccentricity", "ro": "b) Excentricitatea"}, "value": 0.3333, "tolerance": 0.02}, {"label": {"en": "c) Orbital period, in hours (decimal)", "ro": "c) Perioada orbitală, în ore (zecimal)"}, "value": 3.606, "unit": "h", "tolerance": 0.02}, {"label": {"en": "d) Mass of the Sun", "ro": "d) Masa Soarelui"}, "value": 1.99e30, "unit": "kg", "tolerance": 0.05}]
---

## Problem

Se trimite un satelit pentru a explora Venus, acesta orbitând planeta pe o traiectorie eliptică. Datele experimentale arată că satelitul atinge distanța minimă $d_{min}=1500 \text{ km}$ și distanța maximă $d_{max}=9000 \text{ km}$ de suprafața planetei (a cărei rază și masă sunt $R=6000 \text{ km}$ și $M=5\cdot10^{24}\text{kg}$). Să se afle:
a) (4 puncte) Semiaxa mare a orbitei.
b) (4 puncte) Excentricitatea elipsei.
c) (4 puncte) Perioada orbitală, cunoscându-se: $K=6,67\cdot10^{-11}\text{N m}^2/\text{kg}^2$.
d) (8 puncte) Cunoscând semiaxa și perioada de orbită a Pământului ($a_P=1 \text{ UA}$, $T_P=1 \text{ an}$), să se estimeze masa Soarelui.

## Solution

**a)** Axa mare a orbitei ($2a$) este suma distanțelor minimă și maximă față de centrul planetei (focarul elipsei):
$$ (d_{min} + R) + (d_{max} + R) = 2a $$
Semiaxa mare este:
$$ a = R + \frac{d_{min} + d_{max}}{2} $$
Înlocuind valorile:
$$ a = 6000 + \frac{1500 + 9000}{2} = 11250 \text{ km} $$

**b)** Distanța maximă de la centrul planetei la satelit (la apoapsidă) este legată de excentricitate prin formula:
$$ d_{max} + R = a \cdot (1 + e) $$
Rezultă:
$$ e = \frac{d_{max} + R}{a} - 1 = \frac{9000 + 6000}{11250} - 1 = \frac{15000}{11250} - 1 \approx 0,33 $$

**c)** Conform legii a III-a a lui Kepler (forma exactă):
$$ T^2 = \frac{4\pi^2 a^3}{KM} $$
De unde perioada orbitală este:
$$ T = 2\pi a \sqrt{\frac{a}{KM}} $$
Calculând cu datele problemei (transformând distanțele în metri), obținem:
$$ T \approx 3\text{h } 36\text{m } 23\text{s} $$

**d)** Comparând sistemul Pământ-Soare cu sistemul Satelit-Venus folosind legea a III-a a lui Kepler, avem proporționalitatea dictată de masele corpurilor centrale:
$$ \left(\frac{T}{T_P}\right)^2 = \left(\frac{a}{a_P}\right)^3 \cdot \frac{M_S}{M} $$
*(Notă: Baremul utilizează această formă a relației pentru a deduce $M_S$)*
Masa Soarelui se obține astfel:
$$ M_S = M \cdot \left(\frac{T}{T_P}\right)^2 \cdot \left(\frac{a_P}{a}\right)^3 $$
Introducând valorile și convertind unitățile corespunzător, obținem o estimare a masei solare:
$$ M_S \approx 1,99 \cdot 10^{30} \text{ kg} $$
