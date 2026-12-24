---
id: ojaa-14-j-p-01
title: Orbita și posibilitatea de evadare a unei comete
contest: OJAA
year: 2014
round: Juniori
topics: [Celestial mechanics]
difficulty: 3
answer: a) 125,3 UA; b) 3,967 \cdot 10^6 ani; c) Nu poate evada (9,19 m/s < 187,91 m/s)
numericParts: [{"label": {"en": "a) Perihelion distance", "ro": "a) Distanța la periheliu"}, "value": 125.3, "unit": "UA", "tolerance": 0.03}, {"label": {"en": "b) Orbital period", "ro": "b) Perioada orbitală"}, "value": 3968000, "unit": "ani", "tolerance": 0.05}]
---

## Problem

Orbita unei comete are excentricitatea $e=0,995$ și distanța la afeliu $r_{afeliu}=5 \cdot 10^4\text{ UA}$. Se cunosc valorile pentru constanta atracției gravitaționale, $G=6,67 \cdot 10^{-11}\text{ Nm}^2/\text{kg}^2$ și pentru masa Soarelui, $M_\odot=1,98 \cdot 10^{30}\text{ kg}$. Să se determine:
a) distanța față de Soare, când cometa este la periheliu;
b) perioada orbitală a cometei.
c) Să se justifice dacă această cometă poate evada sau nu din sistemul solar când ea se află la afeliul orbitei sale.

## Solution

**a)** Din legăturile geometrice ale unei elipse, avem distanța la periheliu $r_p = a(1-e)$ și distanța la afeliu $r_a = a(1+e)$. 
Raportul lor este:
$$ \frac{r_p}{r_a} = \frac{1-e}{1+e} = \frac{1-0,995}{1+0,995} = \frac{0,005}{1,995} = 0,0025 $$
Distanța la periheliu este așadar $r_p = 0,0025 \cdot 5 \cdot 10^4\text{ UA} = 125,3\text{ UA}$.

**b)** Semiaxa mare se calculează prin:
$$ a = \frac{r_a}{1+e} = \frac{5 \cdot 10^4}{1,995} \approx 2,506 \cdot 10^4\text{ UA} $$
Aplicând Legea a III-a a lui Kepler (cu $T$ în ani și $a$ în UA, $T^2 = a^3$):
$$ T = \sqrt{a^3} = \sqrt{(2,506 \cdot 10^4)^3} = \sqrt{15,737 \cdot 10^{12}} \approx 3,967 \cdot 10^6\text{ ani} $$

**c)** Pentru a vedea dacă poate evada, comparăm viteza la afeliu cu viteza de evadare la acea distanță.
Viteza orbitală la afeliu se calculează din ecuația energiei (vis-viva):
$$ v_{a} = \sqrt{G M_\odot \left( \frac{2}{r_a} - \frac{1}{a} \right)} $$
Efectuând calculul, obținem $v_a = 9,19\text{ m/s}$.
Viteza de evadare de la afeliu este:
$$ v_{ev} = \sqrt{\frac{2 G M_\odot}{r_a}} $$
Calculând, obținem $v_{ev} = 187,91\text{ m/s}$.
Deoarece $v_a < v_{ev}$, cometa nu are suficientă energie pentru a părăsi sistemul solar de pe orbita sa actuală, deci nu poate evada.
