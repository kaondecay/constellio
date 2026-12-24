---
id: onaa-25-s-p-04
title: Curba de lumină a exoplanetei HAT-P-28 b
contest: ONAA
year: 2025
round: Seniori
topics: [Exoplanets, Photometry, Stellar physics]
difficulty: 3
answer: a) $T \approx 5634$ K; b) $r \approx 1{,}2\,R_J$; c) $z \approx 2{,}9\cdot 10^{-7}$
numericParts: [{"label": {"en": "a) Effective temperature", "ro": "a) Temperatura efectivă"}, "value": 5645, "unit": "K", "tolerance": 0.02}, {"label": {"en": "b) Radius of the planet", "ro": "b) Raza planetei"}, "value": 1.1, "unit": "R_J", "range": [1.02, 1.3]}, {"label": {"en": "c) Maximum redshift $z$", "ro": "c) Deplasarea spre roșu maximă $z$"}, "value": 2.8e-7, "tolerance": 0.05}]
---

## Problem

În Figura II.1 este dată curba de lumină a exoplanetei HAT-P-28 b, ce orbitează în jurul stelei HAT-P-28, stea similară cu Soarele având paralaxa de $p = 2{,}47''$, raza $R = 1{,}1\,R_\odot$ și masa $M = 1{,}025\,M_\odot$.

a) Determinați temperatura efectivă a stelei HAT-P-28. *În relația masă–luminozitate, $L \propto M^\alpha$, se consideră $\alpha = 4$.*

b) Estimați raza planetei exprimată în raze ale lui Jupiter, $R_J$.

c) Știind că planeta are masa $M_P = 0{,}62\,M_J$ și distanța dintre stea și planeta este $d = 0{,}043$ UA, calculați deplasarea spre roșu a spectrului stelei HAT-P-28 rezultată ca urmare a influenței gravitaționale a exoplanetei.

![Figura II.1: curba de lumină pentru HAT-P-28 (Δmag funcție de timpul în ore; scăderea de luminozitate în timpul tranzitului este de circa 0,011 mag)](/problems/onaa-25-s-p-04-curba-de-lumina.png)

## Solution

**a)** Din relația masă–luminozitate, $L = 1{,}025^4\, L_\odot \approx 1{,}1\,L_\odot$. Din legea Stefan–Boltzmann $L = 4\pi R^2\sigma T^4$ rezultă $T \approx 5634$ K.

**b)** În timpul tranzitului, discul planetei acoperă o arie $\pi r^2$ din discul stelei:
$$L_{tr} = L\,\frac{\pi R^2 - \pi r^2}{\pi R^2}.$$
Diferența de magnitudine este $\Delta mag = -2{,}5\lg\dfrac{L_{tr}}{L}$, deci
$$\frac{r}{R} = \sqrt{1 - 10^{-0{,}4\,\Delta mag}}.$$
Din grafic, $\Delta mag \approx 0{,}011$, de unde $r \approx 1{,}2\,R_J$ (eroare acceptată $\pm 0{,}1\,R_J$).

**c)** Steaua și planeta orbitează în jurul centrului de masă comun: $r_1 + r_2 = d$ și $r_1 M = r_2 M_P$ (steaua are raza orbitală $r_2$). Perioada este
$$T = 2\pi\sqrt{\frac{d^3}{G(M + M_P)}} \approx 3{,}2\ \text{zile},$$
viteza stelei $v = \dfrac{2\pi r_2}{T} = \dfrac{2\pi M_P d}{T(M + M_P)} \approx 84$ m/s, iar
$$z = \frac{v}{c} \approx 2{,}9\cdot 10^{-7}.$$
