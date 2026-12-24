---
id: onaa-21-s-p-02
title: Răsăritul și apusul Soarelui la Suceava
contest: ONAA
year: 2021
round: Seniori
topics: [Spherical astronomy, Time]
difficulty: 3
answer: a) $\approx 226\ \mathrm{s}$ (3 min 46 s) în toate cele trei zile; b) $\approx 187\ \mathrm{s}$; c) $\approx 231\ \mathrm{s}$; d) durata este minimă la echinocții și maximă la solstiții
numericParts: [{"label": {"en": "a) Duration on 25, 26 and 27 July", "ro": "a) Durata în 25, 26 și 27 iulie"}, "value": 225.4, "unit": "s", "toleranceAbs": 2}, {"label": {"en": "b) Duration at the equinoxes", "ro": "b) Durata la echinocții"}, "value": 187.4, "unit": "s", "range": [184, 191.5]}, {"label": {"en": "c) Duration at the solstices", "ro": "c) Durata la solstiții"}, "value": 230.6, "unit": "s", "toleranceAbs": 2}]
---

## Problem

(20 puncte)

Pentru câteva zile, în luna iulie 2021, sub cerul Moldovei, la Suceava, se desfășoară Olimpiada de Astronomie și Astrofizică a Universității Ștefan cel Mare din Suceava.

a) Să se determine durata apusului/răsăritului Soarelui la Suceava, oraș pentru care cunoaștem latitudinea geografică, $\varphi = 46^\circ 55' 39''$, în zilele de 25 iulie, 26 iulie și respectiv 27 iulie 2021, când declinațiile Soarelui sunt: $\delta = 22^\circ 26' < \varepsilon$; $\delta = 22^\circ 19' < \varepsilon$; $\delta = 22^\circ 11' < \varepsilon$. Diametrul unghiular al Soarelui, văzut de pe Pământ, este $\theta = 31' 59{,}3''$. Perioada rotației proprii a Pământului este $T_P = 24$ h.

b) Să se determine durata apusului/răsăritului Soarelui la Suceava în zilele echinocțiilor, când declinația Soarelui este $\delta = 0$.

c) Să se determine durata apusului/răsăritului Soarelui la Suceava în zilele solstițiilor, când declinația Soarelui este $\delta = 23^\circ 27' = \varepsilon$.

d) Concluzie.

## Solution

**a)** Durata răsăritului este practic egală cu durata apusului (declinația Soarelui are aproximativ aceeași valoare la răsărit și la apus în aceeași zi). Notăm cu $h$ înălțimea centrului Soarelui. Răsăritul începe când marginea superioară a discului este tangentă la orizont ($h = -\theta/2$) și se termină când marginea inferioară este tangentă la orizont ($h = +\theta/2$). Din triunghiul de poziție,
$$\sin h = \sin\varphi\sin\delta + \cos\varphi\cos\delta\cos H,$$
de unde unghiurile orare la începutul, respectiv sfârșitul răsăritului (apusului) sunt
$$\cos H_{1,2} = \frac{\pm\sin\dfrac{\theta}{2} - \sin\varphi\sin\delta}{\cos\varphi\cos\delta}.$$
Durata este $\Delta t = (H_2 - H_1)\dfrac{T_P}{360^\circ}$ (cu $1^\circ$ de unghi orar $= 4$ minute). Calculul dă aproximativ **226 s** (3 min 46 s) pentru fiecare dintre cele trei zile (25, 26 și 27 iulie), valoarea modificându-se foarte puțin deoarece declinația se modifică foarte puțin.

**b)** La echinocții $\delta = 0$ și $\cos H_{1,2} = \dfrac{\pm\sin(\theta/2)}{\cos\varphi}$, de unde $\Delta t \approx 187$ s ($\approx 3$ min 7 s). Baremul oficial indică aproximativ 191 s (3 min 11 s).

**c)** La solstițiul de vară $\delta = \varepsilon = 23^\circ 27'$ și $\cos H_{1,2} = \dfrac{\pm\sin(\theta/2) - \sin\varphi\sin\varepsilon}{\cos\varphi\cos\varepsilon}$, de unde $\Delta t \approx 231$ s ($\approx 3$ min 51 s). Baremul oficial indică aproximativ 229 s (3 min 49 s).

**d)** Durata răsăritului/apusului Soarelui este minimă la echinocții și maximă la solstiții. În zilele de 25, 26 și 27 iulie ea se modifică foarte puțin, deoarece declinația Soarelui se modifică foarte puțin de la o zi la alta.
