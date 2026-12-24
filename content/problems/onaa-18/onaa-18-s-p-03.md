---
id: onaa-18-s-p-03
title: Exoplaneta rapid rotitoare
contest: ONAA
year: 2018
round: Seniori
topics: [Exoplanets, Radiation]
difficulty: 3
answer: a) $T \approx 262$ K; b) $R$ nu influențează rezultatul; c) $\lambda_{max} \approx 11\ \mu$m; d) $T \approx 329$ K
numericParts: [{"label": {"en": "a) Surface temperature $T$", "ro": "a) Temperatura la suprafață $T$"}, "value": 261.5, "unit": "K", "tolerance": 0.02}, {"label": {"en": "c) Wavelength of maximum emission", "ro": "c) Lungimea de undă a maximului de emisie"}, "value": 11.1, "unit": "μm", "tolerance": 0.02}, {"label": {"en": "d) Temperature of the lit side", "ro": "d) Temperatura părții luminate"}, "value": 329, "unit": "K", "tolerance": 0.02}]
---

## Problem

(10 puncte)

O exoplanetă sferică orbitează o stea de tip F-v, a cărei luminozitate este $L_{stea} = 1{,}5\cdot10^{27}\ \dfrac{\text{J}}{\text{s}}$. Raza orbitei circulare a planetei este $R = 2$ UA. Exoplaneta se rotește rapid în jurul propriei axe, are atmosferă, reflectă $\alpha = 20\ \%$ și absoarbe $\beta = 80\ \%$ din lumina care sosește pe suprafața sa.

Se cunosc: constanta din legea Stefan – Boltzmann, $\sigma = 5{,}67\cdot10^{-8}\ \dfrac{\text{J}}{\text{s}\cdot\text{m}^2\cdot\text{K}^4}$; constanta din legea lui Wien, $b = 2{,}8978\cdot10^{-3}$ m·K.

Să se determine:

a) temperatura la suprafața exoplanetei, $T$, neglijând efectul de seră;

b) raza exoplanetei, $R$;

c) lungimea de undă maximă a radiațiilor emise de exoplanetă;

d) Într-un anumit moment, datorită mareelor de pe suprafața exoplanetei, provocate de steaua gazdă, exoplaneta expune radiațiilor stelare permanent aceeași parte. Să se determine temperatura acestei părți a suprafeței exoplanetei, dacă exoplaneta și-a pierdut atmosfera, iar radiațiile primite sunt în totalitate absorbite, $\beta = 1$.

## Solution

Notăm cu $d$ raza orbitei (distanța stea–exoplanetă) și cu $R_{ex}$ raza exoplanetei. Densitatea fluxului stelar la distanța $d$ este $\varphi = L_{stea}/(4\pi d^2)$. Semisfera expusă este echivalentă cu un disc de arie $\pi R_{ex}^2$, deci fluxul primit și absorbit este $F_{primit} = \beta\,\dfrac{L_{stea}}{4\pi d^2}\,\pi R_{ex}^2$.

**a)** La echilibru radiativ, fluxul primit este egal cu cel emis de întreaga suprafață (corp negru), $F_{eliberat} = 4\pi R_{ex}^2\,\sigma T^4$:

$$\beta\,\frac{L_{stea}}{4\pi d^2}\,\pi R_{ex}^2 = 4\pi R_{ex}^2\,\sigma T^4 \;\Rightarrow\; T = \sqrt[4]{\frac{\beta L_{stea}}{16\pi d^2\sigma}}$$

$$T = \sqrt[4]{\frac{0{,}8\cdot1{,}5\cdot10^{27}}{16\cdot3{,}14\cdot(2\cdot15\cdot10^{10})^2\cdot5{,}67\cdot10^{-8}}}\ \text{K} \approx 262\ \text{K}.$$

**b)** Raza $R_{ex}$ se simplifică din relația de echilibru, deci rezultatul nu depinde de raza exoplanetei.

**c)** Din legea lui Wien:

$$\lambda_{max} = \frac{b}{T} = \frac{2{,}8978\cdot10^{-3}}{262}\ \text{m} \approx 11\cdot10^{-6}\ \text{m}.$$

**d)** Cu rotația sincronă (blocare mareică), se încălzește numai o emisferă, care radiază doar pe emisfera sa ($2\pi R_{ex}^2$), cu $\beta = 1$:

$$\frac{L_{stea}}{4\pi d^2}\,\pi R_{ex}^2 = 2\pi R_{ex}^2\,\sigma T^4 \;\Rightarrow\; T = \sqrt[4]{\frac{L_{stea}}{8\pi d^2\sigma}} \approx 329\ \text{K}.$$
