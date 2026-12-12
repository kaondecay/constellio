---
id: ojaa-22-s1-g-10
title: Raportul densităților Pământ/Soare
contest: OJAA
year: 2022
round: Seniori 1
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

Pentru Pământ, densitatea medie este masa raportată la volum:
$$ \rho_P = \frac{M_P}{\frac{4}{3}\pi R_P^3} $$
Accelerația gravitațională la suprafață este $g_0 = \frac{G M_P}{R_P^2} \implies M_P = \frac{g_0 R_P^2}{G}$. Înlocuind $M_P$:
$$ \rho_P = \frac{3 g_0}{4\pi G R_P} $$

Pentru Soare, masa se determină din mișcarea orbitală a Pământului la distanța $d$. Viteza unghiulară $\omega = \frac{2\pi}{T}$. Din $F_{cp} = F_G$:
$$ \omega^2 d = \frac{G M_S}{d^2} \implies M_S = \frac{4\pi^2 d^3}{G T^2} $$
Diametrul unghiular $\alpha = \frac{2 R_S}{d} \implies R_S = \frac{\alpha d}{2}$.
Densitatea Soarelui devine:
$$ \rho_S = \frac{M_S}{\frac{4}{3}\pi R_S^3} = \frac{\frac{4\pi^2 d^3}{G T^2}}{\frac{4}{3}\pi \left(\frac{\alpha d}{2}\right)^3} = \frac{3 \pi d^3}{G T^2 \frac{\alpha^3 d^3}{8}} = \frac{24 \pi}{G T^2 \alpha^3} $$

Raportul densităților este:
$$ \frac{\rho_P}{\rho_S} = \frac{3 g_0}{4\pi G R_P} \cdot \frac{G T^2 \alpha^3}{24 \pi} = \frac{3 g_0 T^2 \alpha^3}{96 \pi^2 R_P} = \frac{g_0 T^2 \alpha^3}{32 \pi^2 R_P} $$
Înlocuim datele numerice ($g_0 = 10$, $T^2 = (3\cdot 10^7)^2 = 9\cdot 10^{14}$, $\alpha^3 = (10^{-2})^3 = 10^{-6}$, $R_P = 6,4 \cdot 10^6\text{ m}$ și folosim aproximația $\pi^2 \approx 10$):
$$ \frac{\rho_P}{\rho_S} = \frac{10 \cdot 9 \cdot 10^{14} \cdot 10^{-6}}{32 \cdot 10 \cdot 6,4 \cdot 10^6} = \frac{9 \cdot 10^9}{320 \cdot 6,4 \cdot 10^6} = \frac{9000}{2048} \approx 4,394 $$
Cea mai apropiată valoare este 4,4.
Răspuns corect: **b**.
