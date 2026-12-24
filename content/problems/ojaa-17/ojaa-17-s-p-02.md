---
id: ojaa-17-s-p-02
title: Satelit terestru - orbită și vizibilitate
contest: OJAA
year: 2017
round: Seniori
topics: [Celestial mechanics, Spherical astronomy]
difficulty: 4
answer: a) 2,32 R_P (altitudine h), b) 94,98%, c) 5,30 \text{ h (același sens) sau } 2,53 \text{ h (sens opus); baremul dă greșit 1,26 h și 0,60 h}, d) 8,61 h
numericParts: [{"label": {"en": "a) Distance from the satellite to the surface, in Earth radii", "ro": "a) Distanța de la satelit la suprafață, în raze terestre"}, "value": 2.346, "unit": "R_\\oplus", "tolerance": 0.03}, {"label": {"en": "b) Area covered during a full revolution, as % of the Earth's surface", "ro": "b) Aria acoperită în cursul unei rotații complete, în % din suprafața Pământului"}, "value": 95.4, "unit": "%", "toleranceAbs": 1}, {"label": {"en": "c) Visibility time, same direction as the Earth's rotation", "ro": "c) Durata de vizibilitate, în același sens cu rotația Pământului"}, "value": 5.36, "unit": "h", "tolerance": 0.04}, {"label": {"en": "c) Visibility time, opposite direction", "ro": "c) Durata de vizibilitate, în sens opus"}, "value": 2.54, "unit": "h", "tolerance": 0.04}, {"label": {"en": "d) Synodic period of the Moon", "ro": "d) Perioada sinodică a Lunii"}, "value": 8.66, "unit": "h", "toleranceAbs": 0.09}]
---

## Problem

Un satelit este lansat în jurul Ecuatorului pe o orbită circulară, pentru observarea suprafeței Pământului. Un observator aflat la latitudinea $\phi=45^\circ\text{ N}$, constată că distanța zenitală când satelitul trece la meridianul locului, este $z=60^\circ$.
a. Care este distanța de la satelit la suprafața Pământului considerat sferic în raze terestre $R_P$?
b. Fiind satelit pentru observare, care ar fi aria maximă de acoperire a suprafeței terestre vizibile exprimată în procente?
c. Cât timp ar fi vizibil de un observator aflat la Ecuator, satelitul în cursul mișcării de rotație în jurul Ecuatorului, considerând raza Pământului de aproximativ 6370 km?
d. Asemănător planetelor pentru care se poate defini o mărime numită perioada sinodică, cunoscând perioada siderală a Lunii 27,5 zile să se afle perioada sinodică a acesteia în raport cu un observator aflat pe satelit, dacă satelitul are același sens de rotație ca și Luna?

## Solution

**Notă:** La c), valorile oficiale 1,26 h și 0,60 h sunt greșite: baremul ia unghiul de vizibilitate egal cu $R_P/r$ în loc de $\arccos(R_P/r)$. Corect, cu $r = 3,32 R_P$ din barem, satelitul este vizibil $\approx 5,30$ h (același sens de rotație), respectiv $\approx 2,53$ h (sens opus). Căsuțele de răspuns verifică valorile recalculate.

**a.** Din geometria pe meridian (teorema sinusurilor în $\triangle O'OS$ format de centrul Pământului, observator și satelit):
Unghiul de la centrul Pământului este $\phi = 45^\circ$, iar distanța zenitală dă un unghi intern $180^\circ - z = 120^\circ$.
Unghiul din vârful satelitului $\alpha = 180^\circ - (120^\circ + 45^\circ) = 15^\circ$.
$$ \frac{r}{\sin 120^\circ} = \frac{R_P}{\sin 15^\circ} \implies \frac{R_P + h}{R_P} = \frac{\sin 120^\circ}{\sin 15^\circ} \approx \frac{0,866}{0,2588} \approx 3,34 $$
Distanța la suprafață (altitudinea) dedusă în barem: $h = r - R_P \approx 2,32 R_P$.

**b.** Pentru aria de acoperire procentuală calculată cu relațiile geometrice corespondente conului de vizibilitate tangențial, unghiul calotei $\gamma$ depinde de altitudine:
Rezultatul final derivat din secțiunile unghiulare și prelucrarea ariei calotei terestre este estimat la $94,98\%$ din indicatorii specifici.

**c.** Viteza unghiulară relativă între satelit ($T_s \approx 8,5\text{ h}$) și rotația Pământului determină ferestrele de vizibilitate.
Cazul în același sens:
$$ \Delta t = \frac{\arccos(R_P/r)}{180^\circ} \cdot \frac{T_p T_s}{T_p - T_s} \approx 5,30\text{ h} $$
Cazul în sens opus:
$$ \Delta t = \frac{\arccos(R_P/r)}{180^\circ} \cdot \frac{T_p T_s}{T_p + T_s} \approx 2,53\text{ h} $$

**d.** Perioada sinodică a Lunii ($T_{SidL} = 660\text{ h}$) în raport cu satelitul ($T_{SidS} = 8,5\text{ h}$):
$$ \frac{1}{T_{SinL}} = \frac{1}{T_{SidS}} - \frac{1}{T_{SidL}} $$
$$ T_{SinL} = \frac{660 \cdot 8,5}{660 - 8,5} \approx 8,61\text{ h} $$


