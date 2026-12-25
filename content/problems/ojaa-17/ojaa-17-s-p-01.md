---
id: ojaa-17-s-p-01
title: Masa și rotația Galaxiei
contest: OJAA
year: 2017
round: Seniori
topics: [Galaxies, Celestial mechanics]
difficulty: 3
answer: a) 1,91 \cdot 10^{41} kg, b) 2,37 \cdot 10^8 ani, c) \approx 36 \text{ de ori (baremul: 19 ori)}
numericParts: [{"label": {"en": "a) Mass of the Milky Way inside the Sun's orbit", "ro": "a) Masa galaxiei în interiorul orbitei Soarelui"}, "value": 1.9e41, "unit": "kg", "tolerance": 0.05}, {"label": {"en": "b) Period of revolution of the Sun", "ro": "b) Perioada de rotație a Soarelui"}, "value": 2.37e8, "unit": "ani", "tolerance": 0.05}, {"label": {"en": "c) Number of revolutions in $8.6\\times10^9$ years", "ro": "c) Numărul de rotații în $8,6\\cdot10^9$ ani"}, "value": 36.3, "tolerance": 0.05}]
---

## Problem

Soarele descrie în raport cu centrul galaxiei Calea Lactee, o traiectorie circulară cu raza $r = 8,5\text{ Kpc}$ cu viteza $v = 220\text{ Km/s}$.
a. Estimați masa galaxiei Calea Lactee aflată în interiorul traiectoriei orbitei Soarelui.
b. Calculați perioada de rotație a Soarelui în raportul cu centrul galactic.
c. Calculați de câte ori Soarele a parcurs orbita galactică din momentul nașterii sale 8,6 bilioane de ani în urmă.
Se va presupune că masa galactică este uniform distribuită spațial.

**Notă:** la c), „8,6 bilioane de ani” se citește $8,6 \cdot 10^9$ ani (8,6 miliarde).

## Solution

**Notă:** la c), rezultatul oficial „19 ori” nu corespunde vârstei din enunț. Cu $8,6 \cdot 10^9$ ani, $N = 8,6 \cdot 10^9 / (2,37 \cdot 10^8) \approx 36$ de rotații; valoarea 19 corespunde vârstei reale a Soarelui, circa $4,6 \cdot 10^9$ ani. Căsuța de răspuns verifică valoarea calculată cu vârsta din enunț.

**Ipoteză inițială:** Deoarece masa este uniform distribuită, putem aproxima forța de atracție exclusiv prin masa M concentrată în centru, corespunzătoare interiorului sferei de rază r.

**a.** Forța centripetă echivalează forța de atracție gravitațională:
$$ \frac{m \cdot v^2}{r} = \frac{k \cdot m \cdot M}{r^2} \implies M = \frac{r \cdot v^2}{k} $$
Se convertesc unitățile ($r = 8,5 \cdot 10^3 \cdot 3,09 \cdot 10^{16}\text{ m}$):
$$ M = \frac{2,6265 \cdot 10^{20} \cdot (2,2 \cdot 10^5)^2}{6,67 \cdot 10^{-11}} \approx 1,91 \cdot 10^{41}\text{ kg} $$

**b.** Perioada de rotație este determinată din viteză:
$$ T = \frac{2\pi r}{v} = \frac{2\pi \cdot 2,6265 \cdot 10^{20}}{2,2 \cdot 10^5} \approx 7,50 \cdot 10^{15}\text{ s} $$
Exprimată în ani ($1\text{ an} \approx 3,15 \cdot 10^7\text{ s}$), perioada este $T \approx 2,37 \cdot 10^8\text{ ani}$.

**c.** Numărul de rotații efectuate:
$$ N = \frac{\text{Vârsta}}{T} = \frac{8,6 \cdot 10^9}{2,37 \cdot 10^8} \approx 36 \text{ de rotații} $$
