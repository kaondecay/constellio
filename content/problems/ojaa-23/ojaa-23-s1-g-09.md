---
id: ojaa-23-s1-g-09
title: Luminozitatea bolometrică a unei pitice albe
contest: OJAA
year: 2023
round: Seniori 1
topics: [Photometry, Stellar Astrophysics]
difficulty: 2
answer: d
---

## Problem

O pitică albă are magnitudinea vizuală absolută $M=9^m$ și corecția bolometrică este $\Delta M=0,7^m$. Care este luminozitatea bolometrică în raport cu luminozitatea Soarelui $L_{bol}/L_{Soare}$? Magnitudinea absolută bolometrică a Soarelui este $M_{Soare}=4,83^m$.
a) $0,01 L_{Soare}$
b) $0,02 L_{Soare}$
c) $0,03 L_{Soare}$
d) $0,04 L_{Soare}$

## Solution

Magnitudinea absolută bolometrică ia în calcul energia emisă pe toate lungimile de undă, deci steaua va avea o magnitudine (numerică) mai mică decât în spectrul pur vizual. Având definiția $\Delta M = M_v - M_{bol}$, putem afla magnitudinea bolometrică:
$$ M_{bol} = M_v - \Delta M = 9^m - 0,7^m = 8,3^m $$
Pentru a afla luminozitatea relativă la Soare, aplicăm formula lui Pogson:
$$ \log_{10}\left(\frac{L_{bol}}{L_{Soare}}\right) = -0,4(M_{bol} - M_{Soare}) $$
$$ \log_{10}\left(\frac{L_{bol}}{L_{Soare}}\right) = -0,4(8,3 - 4,83) = -0,4(3,47) = -1,388 $$
Efectuând ridicarea la putere:
$$ \frac{L_{bol}}{L_{Soare}} = 10^{-1,388} \approx 0,0409 $$
Cea mai apropiată variantă este $0,04$.
Răspuns corect: **d**.
