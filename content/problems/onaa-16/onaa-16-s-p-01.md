---
id: onaa-16-s-p-01
title: Nemesis
contest: ONAA
year: 2016
round: Seniori
topics: [Celestial mechanics]
difficulty: 3
answer: a) $T \approx 22{,}6\cdot10^6$ ani; b) $e \approx 0{,}99999375$ (baremul: $0{,}99999379$); c) $a \approx 80000{,}25$ UA, $b \approx 282{,}85$ UA
numericParts: [{"label": {"en": "a) Orbital period", "ro": "a) Perioada de revoluție"}, "value": 2.263e7, "unit": "ani", "tolerance": 0.02}, {"label": {"en": "b) Eccentricity (at least 6 decimals)", "ro": "b) Excentricitatea (cel puțin 6 zecimale)"}, "value": 0.99999375, "toleranceAbs": 5e-7}, {"label": {"en": "c) Semi-major axis $a$", "ro": "c) Semiaxa mare $a$"}, "value": 80000.25, "unit": "UA", "tolerance": 0.005}, {"label": {"en": "c) Semi-minor axis $b$", "ro": "c) Semiaxa mică $b$"}, "value": 282.84, "unit": "UA", "tolerance": 0.01}]
---

## Problem

(10 puncte) II. Probleme lungi

**Nemesis.** În jurul anului 1980 s-a emis ipoteza că Soarele are un companion, a cărui excentricitate este foarte mare și deci este greu de depistat. Acest companion ar putea fi responsabil de perturbații produse în *norul lui Oort*, astfel încât să „arunce” corpuri spre Soare, care să devină apoi comete. Companionul a fost denumit *Nemesis*, ca o aluzie la posibila „stea a morții”, care a determinat dispariția dinozaurilor de pe Pământ, în urmă cu 65 milioane de ani. Pe orbita sa eliptică alungită, Nemesis are: la afeliu, $r_{Afeliu} = r_{max} = 160000$ UA; la periheliu, $r_{Periheliu} = r_{min} = 0{,}5$ UA.

Să se calculeze:

a) valoarea aproximativă a perioadei de revoluție a lui Nemesis;

b) excentricitatea orbitei lui Nemesis;

c) parametrii $a$ și $b$ ai elipsei lui Nemesis.

Se dau: $M_S = 1{,}991\cdot10^{30}$ kg; $K = 6{,}67\cdot10^{-11}\ \text{Nm}^2\text{kg}^{-2}$; $K/4\pi = 0{,}531\cdot10^{-11}\ \text{Nm}^2\text{kg}^{-2}$.

## Solution

**a)** A treia lege a lui Kepler (forma pentru problema celor două corpuri), pentru Pământ și pentru Nemesis, cu $M_P \ll M_S$ și $M_N \ll M_S$:

$$\frac{a_P^3}{T_P^2} \approx \frac{a_N^3}{T_N^2},\qquad a_N = \frac{r_{min}+r_{max}}{2} = 80000{,}25\ \text{UA}.$$

$$T_N = T_P\sqrt{\left(\frac{a_N}{a_P}\right)^3} = 1\ \text{an}\cdot\sqrt{80000{,}25^3} \approx 22{,}6\cdot10^6\ \text{ani}.$$

**b)** $$e = \frac{r_{max}-r_{min}}{r_{max}+r_{min}} = \frac{r_{max}/r_{min}-1}{r_{max}/r_{min}+1} = \frac{320000-1}{320000+1} \approx 0{,}99999375.$$

**Notă:** Baremul scrie $0{,}99999379$; raportul $319999/320001 = 1 - 2/320001$ este $0{,}99999375$.

**c)** $a = 80000{,}25$ UA, iar

$$b = a\sqrt{1-e^2} = \sqrt{r_{min}r_{max}} \approx 282{,}85\ \text{UA}.$$

Nemesis se deplasează, cu aproximație, pe o linie dreaptă, dus și întors.
