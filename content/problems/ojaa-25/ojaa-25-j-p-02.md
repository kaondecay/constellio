---
id: ojaa-25-j-p-02
title: Steaua Arcturus
contest: OJAA
year: 2025
round: Juniori
topics: [Spherical astronomy, Coordinates, Photometry]
difficulty: 3
answer: a) 45^\circ, b) 19^\circ, c) \ge 71^\circ, d) 11,26 \text{ pc}, e) -0,31^m, f) 2,45^m
numericParts: [{"label": {"en": "a) Latitude $\\varphi$", "ro": "a) Latitudinea $\\varphi$"}, "value": 45, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "b) Declination $\\delta$", "ro": "b) Declinația $\\delta$"}, "value": 19, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "c) Smallest latitude where Arcturus is circumpolar", "ro": "c) Latitudinea minimă la care Arcturus este circumpolară"}, "value": 71, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "d) Distance $d$", "ro": "d) Distanța $d$"}, "value": 11.26, "unit": "pc", "tolerance": 0.02}, {"label": {"en": "e) Absolute magnitude $M$", "ro": "e) Magnitudinea absolută $M$"}, "value": -0.307, "unit": "mag", "toleranceAbs": 0.05}, {"label": {"en": "f) Apparent magnitude $m'$", "ro": "f) Magnitudinea aparentă $m'$"}, "value": 2.45, "unit": "mag", "toleranceAbs": 0.03}]
---

## Problem

Pentru un observator aflat pe Pământ, steaua Arcturus are înălțimea maximă față de orizont $h_{max} = 64^\circ$ (Arcturus se află la sud de Zenit), iar înălțimea minimă $h_{min} = -26^\circ$. Cunoscând magnitudinea aparentă a stelei $m = -0,05^m$ și paralaxa ei $p = 88,83 \cdot 10^{-3}$ arcsecunde, să se determine:
a) (13 puncte) latitudinea $\varphi$ la care se află observatorul;
b) (5 puncte) declinația $\delta$ a stelei;
c) (12 puncte) de la ce latitudine se poate observa steaua Arcturus ca stea circumpolară;
d) (8 puncte) distanța $d$ dintre noi și Arcturus;
e) (9 puncte) magnitudinea ei absolută $M$;
f) (13 puncte) Cât va fi magnitudinea aparentă a stelei $m'$ dacă strălucirea ei scade de 10 ori. Se poate vedea steaua cu ochiul liber în acest caz? Justificați.

## Solution

**a) și b)** La culminația superioară (la sud de zenit) și inferioară, relațiile pentru înălțime sunt:
$$ h_{max} = 90^\circ - \varphi + \delta $$
$$ h_{min} = \varphi + \delta - 90^\circ $$
Făcând diferența celor două relații:
$$ h_{max} - h_{min} = 180^\circ - 2\varphi \implies \varphi = \frac{180^\circ + h_{min} - h_{max}}{2} = \frac{180^\circ - 26^\circ - 64^\circ}{2} = 45^\circ $$
Făcând suma celor două relații:
$$ h_{max} + h_{min} = 2\delta \implies \delta = \frac{h_{max} + h_{min}}{2} = \frac{64^\circ - 26^\circ}{2} = 19^\circ $$

**c)** Condiția de circumpolaritate impune ca înălțimea minimă să fie deasupra orizontului ($h_{min} \ge 0^\circ$).
$$ \varphi + \delta - 90^\circ \ge 0^\circ \implies \varphi \ge 90^\circ - \delta \implies \varphi \ge 71^\circ $$

**d)** Distanța se calculează din paralaxă:
$$ d = \frac{1}{p} = \frac{1}{0,08883} \approx 11,26 \text{ pc} $$

**e)** Magnitudinea absolută se determină folosind modulul distanței:
$$ M = m + 5 - 5 \log(d) = -0,05 + 5 - 5 \log(11,26) \approx -0,31^m $$

**f)** Folosind formula lui Pogson pentru scăderea strălucirii de 10 ori ($E'/E = 1/10$):
$$ m' - m = -2,5 \log\left(\frac{E'}{E}\right) \implies m' = m - 2,5 \log\left(\frac{1}{10}\right) = -0,05 - 2,5(-1) = 2,45^m $$
Deoarece $m' = 2,45^m < 6^m$ (limita de vizibilitate a ochiului uman liber), steaua este vizibilă cu ochiul liber.
