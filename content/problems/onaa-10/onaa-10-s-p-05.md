---
id: onaa-10-s-p-05
title: Steaua neutronică
contest: ONAA
year: 2010
round: Seniori
topics: [Stellar physics, Radiation]
difficulty: 3
answer: $L \approx 1{,}85 \cdot 10^{30}$ W, $T \approx 1{,}27 \cdot 10^{7}$ K, radiație X cu $\lambda \sim 1$–$2$ nm
numericParts: [{"label": {"en": "1. Bolometric luminosity", "ro": "1. Luminozitatea bolometrică"}, "value": 1.86e30, "unit": "W", "tolerance": 0.03}, {"label": {"en": "2. Temperature $T$", "ro": "2. Temperatura $T$"}, "value": 1.27e7, "unit": "K", "tolerance": 0.03}]
---

## Problem

(10 puncte) O stea neutronică a cărei masă este $1{,}4\,M_\odot$ menține pe orbită o stea normală. Materia trece de la steaua normală spre steaua colapsată cu o rată de $10^{17}$ g/s.

1. Presupunând că toată energia potențială a materiei care colapsează se transformă în energie, calculați luminozitatea bolometrică a stelei neutronice.
2. Presupunând că suprafața stelei neutronice radiază această energie ca un corp negru cu aceeași temperatură $T$, calculați temperatura $T$.
3. Presupunând că radiația emisă este monocromatică, folosind considerente energetice legate de radiația corpului negru, determinați natura radiației electromagnetice pe care o emite steaua (raza stelei neutronice este $R_{NS} = 10$ km). Calculați cu aproximație lungimea de undă a acestei radiații.

## Solution

**1.** Energia potențială a unei mase $dm$ care cade pe steaua neutronică este $dE = G\,\dfrac{M\,dm}{R_{NS}}$, deci luminozitatea bolometrică este

$$L = \frac{dE}{dt} = \frac{dm}{dt}\,\frac{GM}{R_{NS}} \approx 1{,}85\cdot 10^{30}\ \text{W}.$$

**2.** Din legea Stefan–Boltzmann, $L = \sigma T^4 \cdot 4\pi R_{NS}^2$, deci

$$T = \left(\frac{L}{4\pi R_{NS}^2\,\sigma}\right)^{1/4} \approx 12{,}7\cdot 10^{6}\ \text{K}.$$

**3.** Energia asociată unui grad de libertate este $e_0 = \tfrac12 k_B T \approx 8{,}8\cdot 10^{-17}$ J $\approx 5{,}5\cdot 10^{2}$ eV, iar lungimea de undă corespunzătoare este $\lambda = hc/e_0 \approx 2$ nm. Energii de ordinul keV corespund radiației **X** (moi).

**Notă:** punctul 3 nu are căsuță de răspuns. Baremul oficial indică $e_0 = 1{,}7\cdot 10^{-17}$ J, $1{,}06\cdot 10^{3}$ eV și $\lambda = 1{,}15\cdot 10^{-3}$ nm, valori care nu se potrivesc între ele: energiei de $1{,}06$ keV îi corespunde $\lambda \approx 1{,}2$ nm. Lungimea de undă depinde și de energia aleasă: circa $2{,}3$ nm cu $e_0 = \tfrac12 k_BT$, $1{,}1$ nm cu $k_BT$ și $0{,}23$ nm la maximul din legea lui Wien. Concluzia (radiație X) rămâne valabilă în toate cazurile.
