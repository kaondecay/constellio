---
id: ojaa-22-s2-g-10
title: Raportul densităților Pământ/Soare
contest: OJAA
year: 2022
round: Seniori 2
topics: [Celestial mechanics, Planetary science]
difficulty: 3
answer: b
---

## Problem

Unghiul sub care se vede Soarele de pe Pământ (diametrul unghiular al Soarelui) este $\alpha=10^{-2}$ radiani. Raza Pământului este $R_P=6400$ km, iar accelerația căderii libere la suprafața Pământului este $g_0=10\text{ m/s}^2$. Să se determine raportul densităților medii ale Pământului și Soarelui, știind că perioada rotației Pământului în jurul Soarelui este $T=1\text{ an} = 3\cdot 10^7\text{ s}$.
a) 3,5
b) 4,4
c) 5.4
d) 7,5

## Solution

Densitatea Pământului:
$$ \rho_P = \frac{M_P}{\frac{4}{3}\pi R_P^3} = \frac{3 g_0}{4\pi G R_P} $$
(folosind $g_0 = \frac{G M_P}{R_P^2}$).

Densitatea Soarelui (masa din mișcarea orbitală $M_S = \frac{4\pi^2 d^3}{G T^2}$, iar raza $R_S = \frac{\alpha d}{2}$):
$$ \rho_S = \frac{M_S}{\frac{4}{3}\pi R_S^3} = \frac{24 \pi}{G T^2 \alpha^3} $$

Raportul celor două:
$$ \frac{\rho_P}{\rho_S} = \frac{g_0 T^2 \alpha^3}{32 \pi^2 R_P} $$
Substituind datele numerice și luând $\pi^2 \approx 10$:
$$ \frac{\rho_P}{\rho_S} = \frac{10 \cdot (3\cdot 10^7)^2 \cdot 10^{-6}}{32 \cdot 10 \cdot 6,4 \cdot 10^6} = \frac{9 \cdot 10^9}{2048 \cdot 10^6} \approx 4,394 $$
Răspuns corect: **b**.
