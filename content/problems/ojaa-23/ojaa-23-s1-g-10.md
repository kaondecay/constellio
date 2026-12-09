---
id: ojaa-23-s1-g-10
title: Perioada de rotație a unui pulsar
contest: OJAA
year: 2023
round: Seniori 1
topics: [Stellar Astrophysics, Angular Momentum]
difficulty: 3
answer: c
---

## Problem

O stea de rază $R_1=28\times 10^5\text{ km}$ se rotește în jurul axei proprii cu perioada $T_1=3,05\text{ zile}$. Dacă steaua se transformă într-un pulsar cu raza $R_2=12\text{ km}$ care ar fi perioada de rotație în jurul axei proprii $T_2$, știind că masa a rămas constantă?
a) 2,6 $\mu$s;
b) 3,37 $\mu$s;
c) 4,84 $\mu$s;
d) 5,42 $\mu$s.

## Solution

Conform legii conservării momentului cinetic (angular) $L_1 = L_2$, rezultă $I_1 \omega_1 = I_2 \omega_2$.
Aproximând steaua ca o sferă uniformă, momentul de inerție este $I = \frac{2}{5}MR^2$, iar viteza unghiulară este $\omega = \frac{2\pi}{T}$. 
Deoarece masa rămâne constantă, relația devine:
$$ \frac{R_1^2}{T_1} = \frac{R_2^2}{T_2} \implies T_2 = T_1 \left(\frac{R_2}{R_1}\right)^2 $$
Convertim perioada $T_1$ în secunde:
$$ T_1 = 3,05\text{ zile} = 3,05 \times 24 \times 3600\text{ s} = 263520\text{ s} $$
Înlocuim valorile pentru a obține $T_2$:
$$ T_2 = 263520\text{ s} \times \left(\frac{12}{2800000}\right)^2 = 263520 \times \left(4,2857 \times 10^{-6}\right)^2 \approx 263520 \times 1,8367 \times 10^{-11}\text{ s} $$
$$ T_2 \approx 4,84 \times 10^{-6}\text{ s} = 4,84 \text{ }\mu\text{s} $$
Răspuns corect: **c**.
