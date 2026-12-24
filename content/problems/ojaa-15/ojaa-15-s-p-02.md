---
id: ojaa-15-s-p-02
title: Neutrinii din nucleul Soarelui
contest: OJAA
year: 2015
round: Seniori
topics: [Stellar physics]
difficulty: 4
answer: a) n_1/n = 0,85, n_2/n = 0,15, n_3/n = 2 \cdot 10^{-4}; b) 8,9 \cdot 10^{24} J/s
numericParts: [{"label": "a) $n_1 / n_{total}$", "value": 0.849, "toleranceAbs": 0.01}, {"label": "a) $n_2 / n_{total}$", "value": 0.151, "toleranceAbs": 0.005}, {"label": "a) $n_3 / n_{total}$", "value": 1.76e-4, "range": [1.7e-4, 2.05e-4]}, {"label": {"en": "b) Neutrino luminosity of the Sun", "ro": "b) Luminozitatea Soarelui în neutrini"}, "value": 8.88e24, "unit": "W", "tolerance": 0.05}]
---

## Problem

B. Reacția termonucleară care are loc în interiorul Soarelui are la bază două cicluri de reacții: ciclul proton - proton (pp) și ciclul carbon - azot. (...) 

![Harta reacțiilor ciclului proton-proton: ramurile ppI, ppII și ppIII](/problems/ojaa-15-s-p-02-ciclul-pp.png)

**Proprietățile neutrinilor solari** (flux de neutrini interceptați pe Pământ; energie; energie medie):
pp I: $6 \cdot 10^{14}\ \text{m}^{-2}\,\text{s}^{-1}$; $\le 0{,}42$ MeV; $0{,}263$ MeV
pp II: $4{,}9 \cdot 10^{13}\ \text{m}^{-2}\,\text{s}^{-1}$; $0{,}86$ MeV (90%), $0{,}38$ MeV (10%); $0{,}80$ MeV
pp III: $5{,}7 \cdot 10^{10}\ \text{m}^{-2}\,\text{s}^{-1}$; $\le 15$ MeV; $7{,}2$ MeV

$1\ \text{eV} = 1{,}6 \cdot 10^{-19}$ J, $1\ \text{MeV} = 10^6$ eV.

Folosind datele din tabel (fluxurile specifice de neutrini emiși din fiecare ciclu interceptate pe Pământ), calculați:
a. Dacă se consideră că în unitatea de timp sunt produși $n_{total}$ nuclee de heliu, determinați proporția de neutrini produși în fiecare din cele trei canale de reacție $n_i/n_{total}$ ($i=1-3$), $n_i$ – nr de neutrini emiși în unitatea de timp în fiecare tip de ciclu.
b. Luminozitatea Soarelui determinată de emisia de neutrini prin ciclul proton-proton.

## Solution

**a.** Fie $n$ numărul total de nuclee de He produși în unitatea de timp. Reacțiile sunt distribuite: $n_1$ de la ppI, $n_2$ de la ppII și $n_3$ de la ppIII, așadar $n = n_1 + n_2 + n_3$.
Fluxul total de neutrini interceptați pe Pământ are proporția geometrică $\alpha = \frac{1}{4\pi d_{ps}^2}$ din sursa emisă omnidirecțional.
Din lanțurile de reacție se emite numărul de neutrini pe nucleu de He:
- Pentru ppI: 2 neutrini. Flux observat (din toți pașii implicați, incluzând neutrinii inițiali din reacția 1 prezenți mereu pentru toate ramurile): $f_{\nu,1} = \alpha (2n_1 + n_2 + n_3)$.
- Pentru ppII: 1 neutrin suplimentar de la Beriliu-7: $f_{\nu,2} = \alpha n_2$.
- Pentru ppIII: 1 neutrin suplimentar de la Bor-8: $f_{\nu,3} = \alpha n_3$.
Fluxul total de neutrini interceptați provenit exclusiv din formarea inițială (cele 2 reacții primare proton-proton necesare oricărui drum) pentru a produce $n$ atomi este $f_{\nu,total} = 2\alpha n$.
Corelând fluxurile obținute:
Pentru ppI (proporția primară care va continua *doar* sub forma ppI, excluzând pe cele deviate în ppII și ppIII):
$$ \frac{n_1}{n} = \frac{f_{\nu,1} - f_{\nu,2} - f_{\nu,3}}{f_{\nu,1} + f_{\nu,2} + f_{\nu,3}} = 0,85 $$
Pentru ppII:
$$ \frac{n_2}{n} = \frac{2 f_{\nu,2}}{f_{\nu,1} + f_{\nu,2} + f_{\nu,3}} = 0,15 $$
Pentru ppIII:
$$ \frac{n_3}{n} = \frac{2 f_{\nu,3}}{f_{\nu,1} + f_{\nu,2} + f_{\nu,3}} = 2 \cdot 10^{-4} $$

**b.** Luminozitatea pierdută prin neutrini este energia totală emisă în unitatea de timp. Cu $Q_i$ fiind energia medie pentru neutrinii ramurii $i$:
$$ L_\nu = 4\pi d^2 (f_{\nu,1} \cdot Q_{\nu,1} + f_{\nu,2} \cdot Q_{\nu,2} + f_{\nu,3} \cdot Q_{\nu,3}) $$
$$ L_\nu = 8,9 \cdot 10^{24}\text{ J}\cdot\text{s}^{-1} $$
