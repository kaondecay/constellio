---
id: ojaa-19-j-p-03
title: Momentul culminației superioare la Brașov
contest: OJAA
year: 2019
round: Juniori
topics: [Timekeeping, Spherical Astronomy]
difficulty: 3
answer: 13^h 13^m 55,8^s
---

## Problem

Să se determine ora exactă a trecerii Soarelui la meridianul localității Brașov ($\varphi=45^\circ 39' N$, $L_B=25^\circ 36' E$) în data de 19 august 2019, cunoscând ecuația timpului ca fiind $\eta=-3,67\text{ min}$.

## Solution

Trecerea Soarelui la meridian corespunde culminației superioare, unde unghiul orar al Soarelui este $H_s = 0^h$.
Timpul solar adevărat local la Brașov la acel moment este:
$$ t_{aB} = H_s + 12^h = 12^h $$
Se convertește longitudinea Brașovului în unități de timp ($15^\circ$ fiind echivalente cu o oră):
$$ L_B = \frac{25^\circ 36'}{15} = 1^h 42^m 24^s $$
Timpul solar adevărat la meridianul Greenwich este:
$$ t_{aG} = t_{aB} - L_B = 12^h - 1^h 42^m 24^s = 10^h 17^m 36^s $$
Timpul universal (Timpul mediu la Greenwich) aplicând ecuația timpului ($\eta = -3,67\text{ min} = -3^m 40,2^s$) este:
$$ TU = t_{mG} = t_{aG} + \eta = 10^h 17^m 36^s - 3^m 40,2^s = 10^h 13^m 55,8^s $$
Fiind în luna august, România aplică ora de vară, așadar pentru timpul legal, la numărul fusului orar (UTC+2) se adaugă o oră (rezultând UTC+3):
$$ t_B = TU + 3^h = 13^h 13^m 55,8^s $$
