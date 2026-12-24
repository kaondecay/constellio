---
id: ojaa-14-s-p-03
title: Evoluția Soarelui și orbita Pământului
contest: OJAA
year: 2014
round: Seniori
topics: [Stellar physics, Celestial mechanics]
difficulty: 3
answer: a) 3200 K; b) 2,89 ani
numericParts: [{"label": {"en": "a) Surface temperature of the Sun, in kelvin", "ro": "a) Temperatura la suprafața Soarelui, în kelvini"}, "value": 3203, "unit": "K", "tolerance": 0.03}, {"label": {"en": "b) New sidereal period of the Earth", "ro": "b) Noua perioadă siderală a Pământului"}, "value": 2.89, "unit": "ani", "tolerance": 0.03}]
---

## Problem

Într-un moment viitor, când hidrogenul Soarelui se va fi terminat, el va crește în dimensiuni atingând o rază de 175 ori mai mare, dar și o luminozitate de 2900 de ori mai mare. În același timp, prin scăderea gravitației la suprafața sa, va începe să piardă pe rând straturile externe și masa lui se va diminua treptat. Prin urmare Pământul se va găsi proiectat la 1,7 UA. Se consideră că datorită desfășurării lente a situației orbita Pământului își păstrează excentricitatea. Să se determine:
a) temperatura la suprafața Soarelui în acel moment, considerând temperatura la suprafața Soarelui actual $t=5500^\circ\text{C}$
b) noua perioadă siderală a Pământului.

## Solution

**a)** Din legea Stefan-Boltzmann, luminozitatea este proporțională cu pătratul razei și cu puterea a patra a temperaturii absolute:
$$ \frac{L}{L_\odot} = \left(\frac{R}{R_\odot}\right)^2 \cdot \left(\frac{T_K}{T_{K\odot}}\right)^4 $$
Înlocuind valorile $2900 = 175^2 \cdot \left(\frac{T_K}{T_{K\odot}}\right)^4$.
De unde extragem $\frac{T_K}{T_{K\odot}} \approx 0,5547$.
Aplicând pe temperatura curentă (exprimată în Kelvin, deși baremul o aplică aproximativ generând 3200 K), obținem:
$$ T_{nou} \approx 3200\text{ K} $$

**b)** Pentru procesele lente, momentul cinetic orbital specific ($l \propto a^2 / T$) se conservă. Aceasta este reflectată în conservarea vitezei areolare:
$$ \frac{\pi a^2 \sqrt{1 - e^2}}{T_1} = \frac{\pi a'^2 \sqrt{1 - e^2}}{T_1'} $$
Simplificând:
$$ T_1' = T_1 \cdot \left(\frac{a'}{a}\right)^2 $$
Cunoscând $T_1 = 1\text{ an}$ și $a'/a = 1,7$:
$$ T_1' = 1 \cdot (1,7)^2 = 2,89\text{ ani} $$
