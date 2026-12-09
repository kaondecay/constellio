---
id: ojaa-20-s2-p-03
title: Interacțiunea mareică Pământ-Lună
contest: OJAA
year: 2020
round: Seniori 2
topics: [Celestial Mechanics, Tidal Forces, Eclipses]
difficulty: 2
answer: 564 \cdot 10^6 ani
---

## Problem

Luna se depărtează cu $3\text{ cm/an}$ de Pământ din cauza interacțiunii mareice. Când nu se vor mai putea vedeea eclipsele totale de Soare? Se cunosc: raza Lunii $1738\text{ km}$, raza Soarelui $696 \cdot 10^3\text{ km}$, cea mai mică distanță Pământ-Lună astăzi $363 \cdot 10^3\text{ km}$, semiaxa mare a Pământului $1,496 \cdot 10^8\text{ km}$, excentricitatea orbitei Pământului 0,017.

## Solution

O eclipsă totală devine imposibilă dacă, în condițiile cele mai favorabile (Lună la perigeu și Soare la afeliu - unde discul solar pare cel mai mic), discul aparent al Lunii nu poate acoperi discul solar. Condiția limită este egalitatea diametrelor unghiulare:
$$ \tan \alpha = \frac{R_L}{d_{minPL}} = \frac{R_S}{d_{maxPS}} $$
Distanța maximă Pământ-Soare este:
$$ d_{maxPS} = a_P(1+e_P) = 1,496 \cdot 10^8 \cdot (1 + 0,017) \approx 1,521432 \cdot 10^8\text{ km} $$
Distanța Pământ-Lună limită ($d_{minPL}$) devine:
$$ d_{minPL} = \frac{d_{maxPS} R_L}{R_S} = \frac{1,521432 \cdot 10^8 \cdot 1738}{696000} \approx 379921\text{ km} $$
Timpul necesar pentru ca perigeul să ajungă la această distanță, având rata de $v = 3\text{ cm/an} = 3 \cdot 10^{-5}\text{ km/an}$:
$$ \Delta t = \frac{d_{minPL} - d_{minPL(t_0)}}{v} = \frac{379921 - 363000}{3 \cdot 10^{-5}} = \frac{16921}{3 \cdot 10^{-5}} \approx 564 \cdot 10^6\text{ ani} $$
