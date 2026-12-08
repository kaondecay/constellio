---
id: ojaa-19-s2-p-02
title: Sonde în punctele Lagrange L4 și L5
contest: OJAA
year: 2019
round: Seniori 2
topics: [Celestial Mechanics, Lagrange Points]
difficulty: 4
answer: a) d = \frac{d_{SP}}{n+1} \sqrt{n^2+n+1}, \Delta d = d_{SP} \left[\frac{\sqrt{n^2+n+1}+1}{n+1} - 1\right], b) F_{SP} = \frac{kn M_P}{d_{SP}^2}\sqrt{n^2+n+1}, c) \alpha = \arctan\left(\frac{2n+1}{3}\sqrt{3}\right)
---

## Problem

În fiecare dintre punctele Lagrange 4 și 5 ale unei planete sunt plasate câte o sondă pentru cercetare de masă $m$. Să se determine:
a) În baza unui desen calculați distanța $d$ de la centrul de masă al sistemului stea-planetă la punctele $L_4$ sau $L_5$, respectiv distanța $\Delta d$ de la traiectoria planetei până la traiectoria sondelor plasate în punctele Lagrange;
b) Forța rezultantă dintre fiecare sondă și centrul de masă al sistemului stea-planetă;
c) Unghiurile $\alpha$ și $\beta$ pe care le fac forțele de atracție dintre sonde și stea, respectiv dintre sonde și planetă, cu tangenta la traiectoria sondelor.

## Solution

**a)** Centrul de masă $d_S$ se află din relația $M_S d_S = M_P(d_{SP} - d_S)$, unde $M_S = n M_P$:
$$ d_S = \frac{M_P d_{SP}}{M_P + M_S} = \frac{d_{SP}}{n+1} $$
Din triunghiul format de stea, planetă și punctele $L_4/L_5$ (care sunt la distanțe egale $d_{SP}$ de ambele corpuri):
$$ d = \sqrt{d_{SP}^2 + d_S^2 - 2 d_{SP} d_S \cos 60^\circ} = \frac{d_{SP}}{n+1} \sqrt{n^2 + n + 1} $$
Distanța $\Delta d$ față de traiectoria planetei este:
$$ \Delta d = d_{SP} \left[ \frac{1}{n+1} (\sqrt{n^2 + n + 1} + 1) - 1 \right] $$

**b)** Forțele exercitate de stea ($F_S$) și planetă ($F_P$) au modulul determinat de legea atracției universale, iar unghiul dintre ele este $60^\circ$:
$$ F_{SP} = \sqrt{F_S^2 + F_P^2 + 2 F_S F_P \cos 60^\circ} = \frac{k m}{d_{SP}^2} \sqrt{M_S^2 + M_P^2 + M_S M_P} $$
În funcție de raportul $n = M_S / M_P$:
$$ F_{SP} = \frac{k n M_P m}{d_{SP}^2} \sqrt{n^2 + n + 1} $$

**c)** Din condiția de echilibru a proiecțiilor forțelor pe direcția tangentă:
$$ F_S \cos\alpha = F_P \cos\beta \implies \frac{\cos\alpha}{\cos\beta} = \frac{1}{n} $$
Folosind relația geometrică $\alpha + \beta + 60^\circ = 180^\circ \implies \beta = 120^\circ - \alpha$:
$$ \frac{\sqrt{3}}{2} \tan\alpha = n + \frac{1}{2} \implies \alpha = \arctan\left(\frac{2n+1}{3}\sqrt{3}\right) $$
