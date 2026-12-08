---
id: ojaa-19-s2-p-03
title: Analiza mișcării unei stații orbitale în jurul lui Marte
contest: OJAA
year: 2019
round: Seniori 2
topics: [Celestial Mechanics, Orbital Dynamics, Planetary Rotation]
difficulty: 4
answer: b) a = 13300 km, c) D_{MIN} = 8 km, D_{MAX} = 18,6 km
---

## Problem

O stație orbitală se rotește în jurul planetei Marte pe orbita ecuatorială și are senzori de mișcare, fotografiind suprafața planetei la fiecare jumătate de oră spre Nadir. Se cunosc: masa lui Marte $M = 6,417 \cdot 10^{23}\text{ kg}$, perioada axială $S = 24,623\text{ h}$ și raza $R = 3389\text{ km}$.
a) Reprezentați grafic longitudinea în funcție de timp;
b) Determinați semiaxa mare a orbitei stației;
c) Determinați cea mai mare și cea mai mică distanță a stației față de centrul planetei Marte.

## Solution

**a)** Reprezentarea grafică corespunde curbei longitudinii în funcție de timp pe baza datelor din tabel (evidențiind zonele de variație lentă și rapidă în apropierea periastrului).

**b)** Din analiza datelor tabelare, momentele de trecere la periheliu în care creșterea longitudinii este rapidă corespund momentelor $4,75\text{ h}$ și $17,75\text{ h}$, de unde rezultă perioada orbitală a stației:
$$ T = 13,0\text{ ore} = 46800\text{ s} $$
Folosind Legea a III-a a lui Kepler, semiaxa mare a orbitei este:
$$ a = \left(\frac{k M T^2}{4\pi^2}\right)^{1/3} \approx 13300\text{ km} $$

**c)** Determinând vitezele unghiulare la periastru ($\omega_P$) și apoastru ($\omega_A$) din variațiile de longitudine corectate cu rotația lui Marte ($S = 24,623\text{ h}$):
$$ \frac{\omega_P}{\omega_A} = \left(\frac{1+e}{1-e}\right)^2 \approx 2,3 \implies e \approx -0,4 $$
Distanțele extreme față de centrul planetei Marte sunt:
$$ D_{MIN} = a(1-e) \approx 8\text{ km} $$
$$ D_{MAX} = a(1+e) \approx 18,6\text{ km} $$
$$ r_{max} = \left[ \frac{k M_P^2 M_S}{L^2} - \sqrt{\frac{k^2 M_P^4 M_S^2}{L^4} + \frac{2 E M_P}{L^2}} \right]^{-1} $$
Semiaxa mare $a$ se poate determina direct din $2a = r_{min} + r_{max}$, dar mai simplu din expresia energiei aplicată pentru elipsă (sau asimilând cu orbita circulară echivalentă energetic):
$$ E = -\frac{k M_S M_P}{2a} \implies a = -\frac{k M_P M_S}{2E} $$
