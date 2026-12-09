---
id: ojaa-24-s2-g-10
title: Parametrii Cefeidelor
contest: OJAA
year: 2024
round: Seniori 2
topics: [Stellar Astrophysics, Photometry]
difficulty: 2
answer: c
---

## Problem

Într-un roi de stele îndepărtat se află două cefeide, cu perioadele de 4,5, respectiv 20 de zile, iar magnitudinile aparente sunt $m_1=18$, $m_2=20$. Se știe că cefeidele satisfac o dependență liniară dintre magnitudinea absolută și logaritmul perioadei $M = a \log_{10}P + b$. Din datele problemei, putem determina valorile constantelor $a, b$?
a. Nicio constantă nu poate fi determinată
b. Doar constanta $b$ poate fi determinată
c. Doar constanta $a$ poate fi determinată
d. Ambele constante pot fi determinate

## Solution

Din formula lui Pogson, $M_i = m_i + 5 - 5\log_{10}d_i$. Deoarece stelele aparțin aceluiași roi, $d_1 \approx d_2 = d$.
Inserând relația perioadă-luminozitate obținem sistemul:
$$ m_i + 5 - 5\log_{10}d = a \log_{10}P_i + b \quad (i = 1,2) $$
Prin scăderea celor două ecuații, termenul constant ($5 - 5\log_{10}d - b$) dispare:
$$ m_1 - m_2 = a \log_{10}\left(\frac{P_1}{P_2}\right) $$
Acest lucru permite calcularea univocă a parametrului $a$ ($a \approx -3,09$), dar parametrul $b$ nu poate fi calculat izolat fără să cunoaștem modulul distanței $d$.
Răspuns corect: **c**.
