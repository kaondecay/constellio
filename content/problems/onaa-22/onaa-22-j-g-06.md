---
id: onaa-22-j-g-06
title: Paralaxa diurnă orizontală a Soarelui
contest: ONAA
year: 2022
round: Juniori
topics: [Distance Ladder, Celestial mechanics]
difficulty: 4
answer: d
---

## Problem

Paralaxa diurnă orizontală a Soarelui se determină apelând la paralaxa diurnă orizontală cunoscută a planetei Marte (planetă apropiată de Pământ, considerat sferic, într-un moment căruia îi corespunde „opoziția" planetei Marte), așa cum indică desenul din figura 1, când, așa cum indică desenul din figura 2, planeta Marte se află la periheliul orbitei sale eliptice în raport cu Soarele ($a_M$ – semiaxa mare a elipsei), de aceeași parte cu Pământul, a cărui orbită în jurul Soarelui se consideră circulară ($r_{PS} = a_P$).

![Fig. 1: paralaxele diurne orizontale ale Soarelui (p0,S) și ale lui Marte (p0,M), cu distanțele r_PS = a_P și r_PM](/problems/onaa-22-j-g-06-fig1.png)

![Fig. 2: orbita circulară a Pământului, orbita eliptică a lui Marte la periheliu (opoziție), cu distanțele a_P, r_PM, r_MS și axa mare 2a_M](/problems/onaa-22-j-g-06-fig2.png)

Se cunosc: perioada rotației Pământului în jurul Soarelui, $T_P$; perioada rotației lui Marte în jurul Soarelui, $T_M$; excentricitatea orbitei eliptice a lui Marte în jurul Soarelui, $e_M$; paralaxa diurnă orizontală a lui Marte, $p_{0,M}$.

În aceste condiții, paralaxa diurnă orizontală a Soarelui este:

a) $p_{0,S} = \left[(1 + e_M)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} + 1\right]\cdot p_{0,M}$
b) $p_{0,S} = \left[(1 + e_M)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} - 1\right]\cdot p_{0,M}$
c) $p_{0,S} = \left[(1 - e_M)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} + 1\right]\cdot p_{0,M}$
d) $p_{0,S} = \left[(1 - e_M)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} - 1\right]\cdot p_{0,M}$

## Solution

Paralaxa orizontală este invers proporțională cu distanța: $p_{0,S}/p_{0,M} = r_{PM}/r_{PS}$. La periheliu, distanța Marte–Soare este $r_{MS} = a_M(1 - e_M)$, deci $r_{PM} = a_M(1 - e_M) - a_P$, iar $r_{PS} = a_P$. Din legea a treia a lui Kepler, $a_M/a_P = (T_M/T_P)^{2/3}$, deci
$$p_{0,S} = p_{0,M}\,\frac{r_{PM}}{r_{PS}} = \left[(1 - e_M)\left(\frac{T_M}{T_P}\right)^{2/3} - 1\right]p_{0,M}.$$

Răspuns corect: **d**.
