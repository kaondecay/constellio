---
id: ojaa-25-s-p-01
title: Răsărit de Soare la Kikorongo
contest: OJAA
year: 2025
round: Seniori
topics: [Spherical astronomy, Time, Coordinates]
difficulty: 3
answer: a. L=30^\circ\text{E}, \phi=0^\circ; b. 90^\circ; c. TL = 6^h 15^m
numericParts: [{"label": {"en": "a) Longitude $L$ (east positive)", "ro": "a) Longitudinea $L$ (pozitivă spre est)"}, "value": 30, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "a) Latitude $\\phi$", "ro": "a) Latitudinea $\\phi$"}, "value": 0, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "b) Angular distance Polaris–Sun", "ro": "b) Distanța unghiulară Steaua Polară–Soare"}, "value": 90, "unit": "°", "toleranceAbs": 0.8}]
---

## Problem

În ziua echinocțiului de primăvară, un observator din Kikorongo (fus orar GMT + 3) privește Steaua Polară la orizont și observă răsăritul Soarelui la ora locală 7:00. Neglijând ecuația timpului, refracția atmosferică și alte efecte ale coborârii orizontului, determinați:
a. locația observatorului precizând coordonatele geografice ($L, \phi$)
b. distanța unghiulară dintre Steaua Polară și Soarele aflat la culminație superioară
c. ora locală la care răsare Soarele în București ($GMT+2, L=26^\circ\text{E}$)

## Solution

**a.**
La echinocțiu, Soarele se află pe Ecuatorul Ceresc și răsare din punctul cardinal Est, astfel unghiul orar al Soarelui la răsărit este $H=18^h$. 
Timpul local se raportează la timpul fusului și ecuația timpului prin relația (neglijând ecuația timpului):
$$ TL = H + 12^h - L + n $$
De unde derivăm longitudinea:
$$ L = H - TL + 12^h + n = (18^h - 7^h + 12^h + 3^h) \times 15^\circ/h = 30^\circ\text{E} $$
Steaua Polară se află la orizont, deci înălțimea sa (egală cu latitudinea nordică) este zero, așadar observatorul se află la ecuator, adică $\phi = 0^\circ$.

**b.**
La culminația superioară, pentru un observator situat pe ecuator ($\phi = 0^\circ$), Soarele (care la echinocțiu are declinația $\delta = 0^\circ$) se află exact la Zenit. Distanța unghiulară dintre Steaua Polară (aflată la polul ceresc, deci pe orizont) și Zenit este de $90^\circ$.

**c.**
Procedăm analog ca la primul subpunct pentru cazul Bucureștiului:
$$ TL = H + 12^h - L + n $$
$$ TL = 18^h + 12^h - \frac{26^h}{15} + 2^h $$
$$ TL = 32^h - 1^h 44^m = 6^h 15^m $$
Ora locală la care răsare Soarele este 6:15.
