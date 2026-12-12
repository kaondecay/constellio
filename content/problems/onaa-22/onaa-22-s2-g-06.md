---
id: onaa-22-s2-g-06
title: Paralaxa diurnă orizontală a lui Marte
contest: ONAA
year: 2022
round: Seniori 2
topics: [Distance Ladder, Celestial mechanics]
difficulty: 4
answer: d
---

## Problem

Paralaxa diurnă orizontală a lui Marte se poate determina apelând la paralaxa diurnă orizontală cunoscută a Soarelui (într-un moment căruia îi corespunde „opoziția" planetei Marte, considerând că Pământul este sferic), așa cum indică desenul din figura 1, când, așa cum indică desenul din figura 2, planeta Marte se află la periheliul orbitei sale eliptice în raport cu Soarele ($a_M$ – semiaxa mare a elipsei), de aceeași parte cu Pământul, a cărui orbită în jurul Soarelui se consideră circulară ($r_{PS} = a_P$).

![Fig. 1: paralaxele diurne orizontale ale Soarelui (p0,S) și ale lui Marte (p0,M), cu distanțele r_PS = a_P și r_PM](/problems/onaa-22-s2-g-06-fig1.png)

![Fig. 2: orbita circulară a Pământului, orbita eliptică a lui Marte la periheliu (opoziție), cu distanțele a_P, r_PM, r_MS și axa mare 2a_M](/problems/onaa-22-s2-g-06-fig2.png)

Se cunosc: perioada rotației Pământului în jurul Soarelui, $T_P$; perioada rotației lui Marte în jurul Soarelui, $T_M$; excentricitatea orbitei eliptice a lui Marte în jurul Soarelui, $e_M$; paralaxa diurnă orizontală a Soarelui, $p_{0,S}$.

În aceste condiții, paralaxa diurnă orizontală a lui Marte, este:

a) $p_{0,M} = \dfrac{p_{0,S}}{\left(1 - e_M\right)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} + 1}$; b) $p_{0,M} = \dfrac{p_{0,S}}{\left(1 + e_M\right)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} - 1}$;
c) $p_{0,M} = \dfrac{p_{0,S}}{\left(1 + e_M\right)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} + 1}$; d) $p_{0,M} = \dfrac{p_{0,S}}{\left(1 - e_M\right)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} - 1}$.

## Solution

Paralaxele orizontale sunt invers proporționale cu distanțele: $\dfrac{p_{0,M}}{p_{0,S}} = \dfrac{r_{PS}}{r_{PM}}$, cu $r_{PS} = a_P$ și $r_{PM} = a_M(1 - e_M) - a_P$. Din legea a treia a lui Kepler, $\dfrac{a_M}{a_P} = \left(\dfrac{T_M}{T_P}\right)^{2/3}$, deci
$$p_{0,M} = \frac{p_{0,S}}{(1 - e_M)\left(\dfrac{T_M}{T_P}\right)^{2/3} - 1}.$$

Răspuns corect: **d**.
