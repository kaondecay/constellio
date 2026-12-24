---
id: ojaa-11-j-p-02
title: Observarea Pământului de pe Marte
contest: OJAA
year: 2011
round: Juniori
topics: [Planetary science, Instruments]
difficulty: 3
answer: 780,64 zile; 2,73 ore
numericParts: [{"label": {"en": "Time between consecutive greatest eastern elongations", "ro": "Intervalul dintre elongațiile maxime orientale consecutive"}, "value": 779.9, "unit": "zile", "toleranceAbs": 3}, {"label": {"en": "Time the Earth is visible at greatest western elongation, in hours", "ro": "Cât timp este vizibil Pământul la elongație maximă occidentală, în ore"}, "value": 2.73, "unit": "ore", "range": [2.65, 2.85]}]
---

## Problem

Marte face o rotație completă în jurul Soarelui în 687 zile. Care este intervalul de timp dintre două elongații maxime orientale consecutive ale Pământului văzut de pe Marte? În ce parte a cerului și cât timp va fi vizibil Pământul la elongație maximă occidentală?

## Solution

Pentru un observator situat pe Marte, Pământul este o planetă interioară. Astfel, relația dintre perioada siderală și perioada sa sinodică este:
$\frac{1}{P} = \frac{1}{S} - \frac{1}{T}$,
unde $S$ este perioada siderală a Pământului ($365,25\text{ zile}$), $T$ este perioada siderală a lui Marte ($687\text{ zile}$), și $P$ este perioada sinodică a Pământului văzut de pe Marte.
$\frac{1}{P} = \frac{1}{365,25} - \frac{1}{687} \implies P \approx 780,64\text{ zile}$ (aprox 2,13 ani).
Intervalul dintre două elongații maxime orientale consecutive este exact o perioadă sinodică, deci $780,64\text{ zile}$.

La elongație maximă orientală (estică), Pământul va fi vizibil pe cerul marțian în partea vestică (după apusul Soarelui). În mod analog, la elongație occidentală (vestică), Pământul este vizibil pe cerul estic înaintea răsăritului.
Distanța Soare-Marte $a_M$ se obține din legea a III-a a lui Kepler:
$\frac{S^2}{a_P^3} = \frac{T^2}{a_M^3}$.
$a_M = a_P \sqrt[3]{\left(\frac{T}{S}\right)^2} = 1 \text{ UA} \cdot \sqrt[3]{\left(\frac{687}{365,25}\right)^2} \approx 1,523\text{ UA}$.
Valoarea maximă a elongației $\epsilon_{max}$ a Pământului (presupunând orbite circulare) este:
$\sin \epsilon_{max} = \frac{D_{P-S}}{D_{M-S}} = \frac{1\text{ UA}}{1,523\text{ UA}} \approx 0,6561$.
Rezultă $\epsilon_{max} \approx 41^\circ$.
Timpul cât este vizibil pe bolta marțiană depinde de rotația planetei Marte (o zi marțiană are aprox 24,6 ore, echivalent unghiular relativ cu stelele aprox $15^\circ/\text{oră}$ la fel ca pe Terra).
$41^\circ$ corespunde la $\frac{41}{15} \approx 2,73\text{ ore}$.
Deci Pământul va fi vizibil timp de $2,73\text{ ore}$ (la elongație occidentală, în partea de Est înainte de răsărit). (Baremul scrie 'vestică/după apus' cu referire la textul propriu de rezolvare orientală, deși enunțul întreabă explicit occidentală. Aplicăm raționamentul complet).

