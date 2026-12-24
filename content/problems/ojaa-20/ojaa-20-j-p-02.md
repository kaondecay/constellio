---
id: ojaa-20-j-p-02
title: Tranzitul și conjuncția planetei Mercur
contest: OJAA
year: 2020
round: Juniori
topics: [Celestial mechanics, Planetary science, Optics and Detectors]
difficulty: 3
answer: a) 8 ianuarie 2020, b) 731 850 km
numericParts: [{"label": {"en": "b) Distance to Mercury", "ro": "b) Distanța până la Mercur"}, "value": 731850, "unit": "km", "tolerance": 0.02}]
---

## Problem

Tranzitul planetei Mercur a avut loc în data de 11 noiembrie 2019, Mercur aflându-se la conjuncție inferioară.
a) Să se determine data primei conjuncții superioare a planetei, știind că mișcarea medie diurnă a planetei este $\omega \cong 4,09^\circ/\text{zi}$. Mișcarea planetei se consideră uniformă pe orbită. (20p)
b) La ce distanță de planeta Mercur ar trebui instalat un telescop având distanța focală de 1500 mm, pentru ca imaginea planetei să fie un disc cu diametrul de 10 mm? Se cunoaște diametrul planetei Mercur ca fiind $D_M = 4879\text{ km}$. (10p)

## Solution

**a)** Perioada siderală a planetei Mercur se determină din viteza sa unghiulară:
$$ T = \frac{360^\circ}{\omega} = \frac{360}{4,09} \approx 88,01\text{ zile} \approx 88\text{ zile} $$
Perioada sinodică $P$ (intervalul dintre două conjuncții inferioare consecutive) se află prin relația pentru planete interioare:
$$ \frac{1}{P} = \frac{1}{T} - \frac{1}{T_P} \implies P = \frac{T \cdot T_P}{T_P - T} $$
Folosind $T_P = 365,25$ zile, obținem:
$$ P = \frac{88,01 \cdot 365,25}{365,25 - 88,01} \approx 115,93\text{ zile} \approx 116\text{ zile} $$
Intervalul de timp de la o conjuncție inferioară la următoarea conjuncție superioară reprezintă o jumătate de perioadă sinodică:
$$ t = \frac{P}{2} = \frac{116}{2} = 58\text{ zile} $$
Adăugând 58 de zile calendaristice de la data de 11 noiembrie 2019 (19 zile din noiembrie, 31 din decembrie și 8 din ianuarie), ajungem la data de **8 ianuarie 2020**.

**b)** Considerăm proprietățile formării imaginilor pentru obiecte foarte îndepărtate (aflate la infinit). Mărimea imaginii în planul focal ($d$) depinde de diametrul real ($D_M$), de distanța focală a obiectivului ($F$) și de distanța față de obiect ($\Delta$):
$$ \frac{d}{F} = \frac{D_M}{\Delta} $$
Pentru telescop avem $F = 1500\text{ mm} = 1,5\text{ m}$ și $d = 10\text{ mm} = 0,01\text{ m}$.
Distanța căutată este:
$$ \Delta = F \cdot \frac{D_M}{d} = 1,5 \cdot \frac{4879\text{ km}}{0,01} = 731\ 850\text{ km} $$
