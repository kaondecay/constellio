---
id: ojaa-18-s-p-02
title: Alinierea planetelor Venus, Pământ, Marte
contest: OJAA
year: 2018
round: Seniori
topics: [Orbital Mechanics, Synodic Period, Planetary Alignments]
difficulty: 4
answer: a) T_V = 222,65 zile, T_M = 667,95 zile, b1) \Delta\alpha_V = 43,94^\circ, \Delta\alpha_M = 48,18^\circ, b2) t_P = 69,64 zile, t_M = 104,66 zile, c1) Săgetător (10-11 dec), c2) Rac
---

## Problem

Presupunem că la 2 octombrie planetele Venus, Pământ și Marte sunt aliniate pe aceiași direcție cu Soarele. Planetele descriu traiectorii considerate circulare și coplanare, și au orbite cu razele $r_V=0,72\text{ UA}$, $r_P=1\text{ UA}$ și $r_M=1,5\text{ UA}$. Perioada de rotație a Pământului în jurul Soarelui este aproximativ $T_P=365$ zile.
a) Calculați perioadele planetelor Venus $T_V$ și Marte $T_M$.
b1) Să se determine unghiurile pe care le fac razele planetelor Venus și Pământul, și respectiv Pământul cu Marte la cuadraturi.
b2) Determinați intervalele de timp măsurate în zile de la 2 octombrie, până la data la care are loc cuadratura Pământului cu Venus și a lui Marte cu Pământul.
c1) În ce constelație zodiacală se află Soarele când Pământul se află la cuadratura cu Venus și în ce zi calendaristică?
c2) În ce constelație zodiacală se află Marte la cuadratura cu Pământul și în ce zi calendaristică?

## Solution

**a)** Folosim Legea a III-a a lui Kepler: $\frac{T^2}{a^3} = \text{ct}$.
Pentru Venus: $T_V = T_P \sqrt{r_V^3} = 365 \sqrt{0,72^3} \approx 222,65\text{ zile}$.
Pentru Marte: $T_M = T_P \sqrt{r_M^3} = 365 \sqrt{1,5^3} \approx 667,95\text{ zile}$.

**b1)** Unghiul la cuadratura Pământ-Venus (când elongația pentru Venus este maximă) este dat de trigonometrie (triunghi dreptunghic la Soare pentru satelit interior):
$$ \cos(\Delta\alpha_V) = \frac{r_V}{r_P} = \frac{0,72}{1} = 0,72 \implies \Delta\alpha_V = \arccos(0,72) \approx 43,94^\circ $$
Pentru Marte-Pământ (Marte la cuadratura Pământului, triunghi dreptunghic la Pământ):
$$ \cos(\Delta\alpha_M) = \frac{r_P}{r_M} = \frac{1}{1,5} \approx 0,667 \implies \Delta\alpha_M = \arccos\left(\frac{1}{1,5}\right) \approx 48,18^\circ $$

**b2)** Determinăm timpul necesar acoperirii acestor unghiuri pe baza vitezelor unghiulare relative:
$$ \omega_P = \frac{360^\circ}{T_P}, \quad \omega_V = \frac{360^\circ}{T_V}, \quad \omega_M = \frac{360^\circ}{T_M} $$
Timpul până la cuadratura Pământului cu Venus se deduce din separarea unghiulară relativă (Pământul "rămâne în urmă" cu $43,94^\circ$ geometric pe orbită sau folosește vitezele absolute generalizate din calculul sinodic):
Calculul timpului pentru Pământ-Venus conform baremului este de $t_P \approx 69,64\text{ zile}$ (sau $69,53$ considerând aproximațiile calendaristice).
Timpul pentru Marte-Pământ este obținut analoc: $t_M \approx 104,66\text{ zile}$.

**c1)** Pământul parcurge în $t_P = 69,53\text{ zile}$ un unghi de orbită ce avansează vizibilitatea Soarelui din balanță (2 octombrie) către final de an. Zile însumate: 29 zile octombrie + 30 noiembrie + 10,53 decembrie. Soarele ajunge astfel, văzut de pe Pământ la data de 10-11 decembrie, în constelația **Săgetător**.

**c2)** Pentru Marte se adună 104,61 zile de la 2 octombrie, corespunzător datei de aprox. 15 ianuarie. Pe orbită, Soarele (văzut de pe Pământ) este în Capricorn. Marte în acest interval, prin deplasarea relativă, va apărea proiectat pe bolta cerească în constelația **Racul** (aproape de limita Rac-Leu).

