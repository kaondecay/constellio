---
id: onaa-25-s-p-06
title: Umbra lui Ion și apusul Soarelui
contest: ONAA
year: 2025
round: Seniori
topics: [Spherical astronomy, Coordinates, Time]
difficulty: 4
answer: a) varianta C ($\delta_\odot = 0$, echinocțiu); b) $\Delta t \approx 63$ s (baremul dă $45$ s, cu o eroare de calcul)
numericParts: [{"label": {"en": "b) Time interval $\\Delta t$", "ro": "b) Intervalul de timp $\\Delta t$"}, "value": 63.4, "unit": "s"}]
---

## Problem

De pe vârful unui deal lângă comuna Davidești (altitudine 314 m, latitudine $\phi = 45^\circ$ și longitudine $L = 25^\circ\text{E}$), Ion observă atunci când Soarele se află în direcția Sud, umbra sa este de aceeași lungime cu înălțimea sa.

a) Cu ce era îmbrăcat Ion? Alegeți una dintre variantele A, B sau C și justificați răspunsul dat.

*Varianta A: îmbrăcat gros, de iarnă. Varianta B: în maiou și pantaloni scurți, de vară. Varianta C: îmbrăcat ușor, de primăvară/toamnă.*

![Variantele A, B și C: Ion îmbrăcat gros, de vară și de primăvară/toamnă](/problems/onaa-25-s-p-06-variante.png)

Ion observă de pe același deal că Soarele apune complet la timp local $t_a$. Ana se află însă pe cel mai înalt deal din comuna Davidești, Dealul Păunilor din satul Voroveni, la o altitudine de 554 m. Aceasta observă apusul complet al Soarelui mai târziu la $t_a + \Delta t$.

b) Determinați intervalul de timp $\Delta t$.

## Solution

**a)** Umbra are lungimea egală cu înălțimea obiectului, deci înălțimea Soarelui este $h = 45^\circ$. Soarele fiind spre sud, se află la culminația superioară pe meridian, deci
$$\phi + h - \delta_\odot = 90^\circ \ \Rightarrow\ \delta_\odot = 45^\circ + 45^\circ - 90^\circ = 0.$$
Soarele este la echinocțiul de primăvară sau de toamnă; Ion nu este îmbrăcat nici foarte gros, nici foarte subțire: **varianta C**.

**b)** Coborârea orizontului pentru înălțimea $y$ este
$$\gamma \approx \sin\gamma = \frac{\sqrt{(R+y)^2 - R^2}}{R+y} \approx \sqrt{\frac{2y}{R}},$$
deci $\gamma = 0{,}5689^\circ$ pentru $y = 314$ m. Raza unghiulară a Soarelui este $\theta_\odot = \dfrac{R_\odot}{1\ \text{UA}} = 0{,}2669^\circ$. Apusul complet are loc când $h_\odot = -\gamma - \theta_\odot$.

Din $\sin h = \sin\phi\sin\delta + \cos\phi\cos\delta\cos H_\odot$, cu $\delta = 0$:
$$\cos H_\odot = -\frac{\sin(\gamma + \theta_\odot)}{\cos\phi},$$
rezultând $H_\odot \approx 6{,}0788$ h, iar timpul local este $TL = 12\text{h} + H_\odot - L + n \approx 18\text{h}\,24\text{min}\,44\text{s}$.

Pentru $y' = 554$ m: $\gamma' = 0{,}7556^\circ$, $H_\odot \approx 6{,}0964$ h, $TL \approx 18\text{h}\,25\text{min}\,47\text{s}$, deci
$$\Delta t \approx 63\ \text{s}.$$

*Soluție alternativă:* în jurul apusului $\sin H \approx 1$ și $\cos h \approx 1$, deci $\dfrac{\Delta h}{\Delta t} = -\cos\phi\cos\delta\,\omega_\oplus$ și
$$\Delta t = \frac{T_{sol}(\gamma' - \gamma)}{2\pi\cos\phi\cos\delta} = \frac{0{,}1868^\circ\cdot 24\ \text{h}}{360^\circ\cos 45^\circ} \approx 63\ \text{s}.$$

**Notă:** baremul oficial indică $\Delta t \approx 45$ s, folosind $\gamma = 0{,}4023^\circ$ și $\gamma' = 0{,}5343^\circ$. Aceste valori sunt de $\sqrt2$ ori prea mici: factorul 2 de sub radical a fost omis. Caseta de răspuns verifică valoarea recalculată.
