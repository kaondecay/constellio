---
id: onaa-25-j-p-03
title: Roiuri stelare
contest: ONAA
year: 2025
round: Juniori
topics: [Magnitudes, Photometry, Stellar physics]
difficulty: 4
answer: a) $d \approx 194{,}75$ kpc; b) $T/T_\odot \approx 3{,}86$; c) $l \approx 3{,}20\cdot 10^{14}$ km
numericParts: [{"label": {"en": "a) Distance $d$ to the cluster", "ro": "a) Distanța $d$ până la roi"}, "value": 194.75, "unit": "kpc", "tolerance": 0.03}, {"label": {"en": "b) Temperature of a star, $T/T_\\odot$", "ro": "b) Temperatura unei stele, $T/T_\\odot$"}, "value": 3.86, "tolerance": 0.02}, {"label": {"en": "c) Mean distance between the stars", "ro": "c) Distanța medie dintre stele"}, "value": 3.2e14, "unit": "km", "tolerance": 0.03}]
---

## Problem

(20 puncte)

Într-un roi stelar sunt $N = 500000$ stele presupuse toate identice, fiecare având magnitudinea absolută $M = -1$. Magnitudinea aparentă a roiului este $m = 6{,}2$, iar diametrul unghiular al roiului este de $18'$. Se dă magnitudinea absolută a Soarelui $M_0 = 4{,}87^m$.

a) (10 puncte) Demonstrați că pentru două corpuri 1 și 2, având luminozitățile $L_1$ și $L_2$ și magnitudinile absolute $M_1$ și $M_2$, următoarea relație este validă: $\dfrac{L_1}{L_2} = 10^{-0{,}4(M_1 - M_2)}$. Deduceți astfel distanța dintre noi și roi, $d$, exprimată în kiloparseci.

b) (3 puncte) Aflați temperatura, în temperaturi solare, unei astfel de stele, știind că au raza egală cu raza Soarelui.

c) (7 puncte) Aflați distanța medie dintre stelele roiului, exprimată în km.

**Notă:** 1) Putem modela roiul astfel încât spațiul care îi este alocat unei stele este de forma unui cub, steaua aflându-se în centrul acestui cub. Astfel volumul total al roiului este format din aceste cuburi.

2) Se cunoaște relația dintre luminozitatea ($L$), aria laterală ($A$) și temperatura unui corp (legea Stefan-Boltzmann): $L = A\sigma T^4$.

## Solution

**a)** Legea lui Pogson dă $\dfrac{F_1}{F_2} = 10^{-0{,}4(m_1 - m_2)}$, cu $F_i = \dfrac{L_i}{4\pi d_i^2}$ și $M_i = m_i + 5 - 5\lg d_i$, deci $m_1 - m_2 = M_1 - M_2 + 5\lg d_1 - 5\lg d_2$. Rezultă
$$\frac{L_1}{L_2}\cdot\frac{d_2^2}{d_1^2} = 10^{-0{,}4(M_1 - M_2)}\cdot\frac{d_2^2}{d_1^2} \ \Rightarrow\ \frac{L_1}{L_2} = 10^{-0{,}4(M_1 - M_2)}.$$

Pentru o stea: $\dfrac{L}{L_\odot} = 10^{-0{,}4(M - M_\odot)}$; pentru tot roiul: $\dfrac{N L}{L_\odot} = 10^{-0{,}4(M_{roi} - M_\odot)}$, deci
$$M_{roi} = M - 2{,}5\lg N,\qquad M_{roi} = m + 5 - 5\lg d \ \Rightarrow\ d = 10^{0{,}2\,(m + 5 - M + 2{,}5\lg N)}\ \text{pc} \approx 194{,}75\ \text{kpc}.$$

**b)** Din $L = 4\pi R^2\sigma T^4$ și $R = R_\odot$: $\dfrac{T^4}{T_\odot^4} = 10^{-0{,}4(M - M_\odot)}$, adică $\dfrac{T}{T_\odot} = 10^{-0{,}1(M - M_\odot)} \approx 3{,}86$.

**c)** Raza roiului: $\tan\dfrac{\theta}{2} \simeq \dfrac{\theta}{2} = \dfrac{R}{d}$, cu $\theta = 18' = 5{,}24\cdot 10^{-3}$ rad, deci $R = \dfrac{d\,\theta}{2} \approx 509{,}85$ pc.

Volumul roiului este suma celor $N$ cuburi de latură $l$: $\dfrac{4\pi R^3}{3} = N l^3$, deci
$$l = R\left(\frac{4\pi}{3N}\right)^{1/3} \approx 10{,}36\ \text{pc} \approx 3{,}20\cdot 10^{14}\ \text{km}.$$
