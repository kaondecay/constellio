---
id: ojaa-22-j-p-02
title: Misiune pe un asteroid
contest: OJAA
year: 2022
round: Juniori
topics: [Celestial Mechanics, Orbital Velocity]
difficulty: 3
answer: Răspuns negativ (v > v_1), roverul va evada pe o orbită eliptică.
---

## Problem

O navă cosmică a coborât pe un asteroid sferic, cu diametrul $d=2,2\text{ km}$ și cu densitatea medie $\rho=2,2\text{ g/cm}^3$. Asteroidul se rotește lent. Cosmonauții decid că, folosind "rover" - ul din dotare, pot face ocolul ecuatorial al asteroidului într-un timp $t=2,2\text{ h}$. Să se analizeze această posibilitate. Dacă răspunsul este negativ, să se argumenteze și să se determine traiectoria acestui rover. Desenați traiectoria „rover”-ului și determinați parametrii acestei traiectorii. Dacă răspunsul este afirmativ, să se precizeze ce au mai luat în calcul cosmonauții și alegeți varianta corectă. (4 puncte)

## Solution

Prima etapă constă în evaluarea condițiilor de deplasare la suprafața asteroidului prin comparația cu prima viteză cosmică (viteza orbitală la suprafață).

Masa asteroidului se calculează din densitate și volum:
$$ M = \rho \frac{4\pi R^3}{3} = \rho \frac{\pi d^3}{6} \approx 2200\text{ kg/m}^3 \cdot \frac{3,14 \cdot (2,2 \cdot 10^3\text{ m})^3}{6} \approx 1,23 \cdot 10^{13}\text{ kg} $$

Viteza orbitală razantă (prima viteză cosmică $v_1$) pentru acest asteroid (cu raza $R = 1,1 \cdot 10^3\text{ m}$) este:
$$ v_1 = \sqrt{K \frac{M}{R}} = \sqrt{6,6726 \cdot 10^{-11} \frac{\text{N m}^2}{\text{kg}^2} \frac{1,23 \cdot 10^{13}\text{ kg}}{1,1 \cdot 10^3\text{ m}}} \approx 0,864\text{ m/s} $$

Viteza liniară necesară roverului pentru a finaliza ocolul ecuatorial (circumferința $2\pi R$) în timpul propus ($t = 2,2\text{ h} = 7920\text{ s}$) ar fi:
$$ v = \frac{2\pi R}{t} = \frac{2 \cdot 3,14 \cdot 1,1 \cdot 10^3\text{ m}}{2,2 \cdot 3600\text{ s}} \approx 0,872\text{ m/s} $$

Observăm că $v \approx 0,872\text{ m/s} > v_1 \approx 0,864\text{ m/s}$. Această inegalitate sugerează că răspunsul la intenția astronauților este negativ. La atingerea acestei viteze, forța centrifugă depășește forța gravitațională, iar roverul va evada de pe suprafața asteroidului (va decola spontan). 

În loc de o mișcare de suprafață, roverul va intra pe o orbită eliptică (cu un focar în centrul asteroidului), unde punctul de desprindere de pe ecuator devine perigeul (sau periapsis) traiectoriei sale.
Parametrii mișcării pe elipsă sunt legați prin relațiile standard de mecanică cerească:
*   Distanța minimă este chiar raza asteroidului: $r_{min} = a(1-e) = R$
*   Viteza la perigeu (maximă pe orbită) este viteza roverului la desprindere: 
    $$ v_P = v_{max} = v = \sqrt{\frac{KM(1+e)}{a(1-e)}} = \sqrt{\frac{KM(1+e)}{R}} $$
*   De aici se obține excentricitatea $e$:
    $$ 1+e = \frac{R v^2}{KM} \implies e = \frac{R v^2}{KM} - 1 $$
*   Semiaxa mare $a$:
    $$ a = \frac{R}{1-e} = \frac{R}{2 - \frac{Rv^2}{KM}} $$
*   Perioada orbitei: $T = 2\pi \sqrt{\frac{a^3}{KM}}$
*   Distanța maximă (apogeul): $r_{max} = a(1+e)$
*   Viteza minimă (la apogeu): $v_{min} = \sqrt{\frac{KM(1-e)}{r_{max}}}$
*   Semiaxa mică $b$: $b = a\sqrt{1-e^2} = R\sqrt{\frac{1+e}{1-e}}$
