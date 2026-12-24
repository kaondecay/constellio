---
id: onaa-25-s-p-09
title: Temperatura Pământului
contest: ONAA
year: 2025
round: Seniori
topics: [Planetary science, Radiation]
difficulty: 3
answer: a) $T_0 \approx 287$ K ($14\,^\circ$C), $T_1 \approx 241$ K ($-32\,^\circ$C); b) $T_0 \approx 302$ K ($29\,^\circ$C)
numericParts: [{"label": {"en": "a) Mean temperature of the Earth $T_0$, in degrees Celsius", "ro": "a) Temperatura medie a Pământului $T_0$, în grade Celsius"}, "value": 13.7, "unit": "°C", "toleranceAbs": 1.5}, {"label": {"en": "a) Mean temperature of the atmosphere $T_1$, in degrees Celsius", "ro": "a) Temperatura medie a atmosferei $T_1$, în grade Celsius"}, "value": -32, "unit": "°C", "toleranceAbs": 1.5}, {"label": {"en": "b) Mean temperature of the Earth $T_0$, in degrees Celsius", "ro": "b) Temperatura medie a Pământului $T_0$, în grade Celsius"}, "value": 28.7, "unit": "°C", "toleranceAbs": 1.5}]
---

## Problem

Cele două subpuncte sunt independente și condițiile de la primul subpunct nu se pot presupune și la al doilea.

a) Pământul este înconjurat de propria atmosferă care absoarbe $f = 0{,}77$ din radiația emisă de suprafața Pământului (este transparentă pentru lumina vizibilă), fenomen datorat prezenței gazelor cu efect de seră. Calculează temperatura medie a planetei Pământ ($T_0$) și temperatura medie a atmosferei ($T_1$) în grade Celsius.

b) Puteți ignora efectul de seră pentru această parte a problemei. Rotația Pământului în jurul propriei axe a încetinit, iar acum perioada unei „zile” este de 365,25 de ori mai lungă. Calculează temperatura medie a planetei Pământ ($T_0$) în grade Celsius, ignorând efectul atmosferei.

*Folosiți constantele din tabelul inițial (între altele $L_\odot$, $\sigma$, albedoul $A = 0{,}31$ și distanța de 1 UA).*

## Solution

**a)** Fluxul incident este $F_{inc} = \dfrac{L_\odot}{4\pi r^2} = 1367\ \text{W/m}^2$, iar fluxul mediu absorbit de sistemul Pământ–atmosferă este $(1-A)\dfrac{F_{inc}}{4}$.

Echilibrul de radiație al sistemului: $\dfrac{F_{inc}}{4}(1-A) = \sigma T_1^4 + (1-f)\sigma T_0^4$.

Echilibrul atmosferei (emite pe ambele fețe): $f\sigma T_0^4 = 2\sigma T_1^4$.

Combinând:
$$T_0^4 = \frac{F_{inc}(1-A)}{2\sigma(2-f)} \Rightarrow T_0 \approx 287\ \text{K} = 14\,^\circ\text{C},\qquad T_1^4 = \frac{F_{inc}(1-A)}{4\sigma(2-f)} \Rightarrow T_1 \approx 241\ \text{K} = -32\,^\circ\text{C}.$$

**b)** Fără atmosferă ($f = 0$), cu o rotație foarte lentă doar emisfera luminată primește flux și radiază: fluxul mediu pe suprafața emisferei este $\dfrac{F_{inc}}{2}(1-A)$, iar echilibrul $\dfrac{F_{inc}}{2}(1-A) = \sigma T_0^4$ dă
$$T_0 = \sqrt[4]{\frac{F_{inc}(1-A)}{2\sigma}} \approx 302\ \text{K} = 29\,^\circ\text{C}.$$
