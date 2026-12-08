---
id: ojaa-19-s1-p-03
title: Determinarea parametrilor orbitali din energie și moment cinetic
contest: OJAA
year: 2019
round: Seniori 1
topics: [Celestial Mechanics, Orbital Elements]
difficulty: 3
answer: a = -\frac{kM_P M_S}{2E}
---

## Problem

Să se găsească distanțele minimă și maximă, precum și semiaxa mare a elipsei descrisă de o planetă în jurul Soarelui, dacă se presupun cunoscute: k- constanta atracției gravitaționale; $M_S$ masa Soarelui; $M_P$-masa planetei; E energia totală; L - momentul cinetic.

## Solution

Utilizăm ecuațiile pentru energia totală a sistemului și momentul cinetic, în care eliminăm viteza $v$:
$$ E = -\frac{k M_S M_P}{r} + \frac{M_P v^2}{2} $$
$$ L = M_P v r \sin\frac{\pi}{2} = M_P v r \implies v = \frac{L}{M_P r} $$
Prin înlocuire, obținem:
$$ E = -\frac{k M_S M_P}{r} + \frac{L^2}{2 M_P r^2} $$
Aceasta este o ecuație de gradul al doilea în $x = \frac{1}{r}$:
$$ \frac{L^2}{2 M_P} x^2 - k M_S M_P x - E = 0 $$
Rezolvând pentru $x_{1,2}$:
$$ x_{1,2} = \frac{k M_P^2 M_S}{L^2} \pm \sqrt{\frac{k^2 M_P^4 M_S^2}{L^4} + \frac{2 E M_P}{L^2}} $$
Valorile pentru razele minimă și maximă sunt inversele soluțiilor $x_{1,2}$:
$$ r_{min} = \left[ \frac{k M_P^2 M_S}{L^2} + \sqrt{\frac{k^2 M_P^4 M_S^2}{L^4} + \frac{2 E M_P}{L^2}} \right]^{-1} $$
2019s2
