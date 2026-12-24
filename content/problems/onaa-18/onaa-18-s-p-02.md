---
id: onaa-18-s-p-02
title: Temperatura Soarelui și lungimi de undă
contest: ONAA
year: 2018
round: Seniori
topics: [Radiation, Stellar physics]
difficulty: 3
answer: a) $T_S \approx 6083$ K; b) $\lambda_1 \approx 3{,}2\ \mu$m, $\lambda_2 \approx 2{,}4\ \mu$m
numericParts: [{"label": {"en": "a) Surface temperature of the Sun", "ro": "a) Temperatura suprafeței Soarelui"}, "value": 6083, "unit": "K", "tolerance": 0.02}, {"label": {"en": "b) $\\lambda_1$ for the sunspots, from $hc/\\lambda = k_BT$", "ro": "b) $\\lambda_1$ pentru petele solare, din $hc/\\lambda = k_BT$"}, "value": 3.2, "unit": "μm", "tolerance": 0.02}, {"label": {"en": "b) $\\lambda_2$ for the photosphere, from $hc/\\lambda = k_BT$", "ro": "b) $\\lambda_2$ pentru fotosferă, din $hc/\\lambda = k_BT$"}, "value": 2.4, "unit": "μm", "tolerance": 0.02}]
---

## Problem

(5 puncte)

a) (2,5 puncte) Să se estimeze valoarea medie a temperaturii suprafeței Soarelui, dacă valoarea medie a temperaturii suprafeței Pământului este $t_P = 20\ {}^\circ$C, iar raza Soarelui reprezintă aproximativ $\eta = 0{,}00464$ din distanța medie Soare – Pământ, $R_S = \eta\, d_{S-P}$.

b) (2,5 puncte) Să se calculeze lungimile de undă ale radiațiilor emise de Soare, asociate temperaturilor următoarelor regiuni ale Soarelui: 1 – petele solare ($T = 4500$ K); 2 – fotosfera ($T = 6000$ K). Se cunosc: constanta lui Planck, $k = 6{,}63\cdot10^{-34}$ J·s; constanta lui Boltzmann, $k_B = 1{,}38\cdot10^{-23}$ J·K$^{-1}$; viteza luminii în vid, $c = 3\cdot10^8$ m·s$^{-1}$.

## Solution

**a)** Legea Stefan–Boltzmann: puterea emisă este $w = \sigma T^4\cdot 4\pi R^2$. Pământul absoarbe din puterea emisă de Soare fracțiunea $p \approx \dfrac{\pi R_P^2}{4\pi d_{S-P}^2}$, iar la echilibru puterea absorbită este egală cu puterea emisă de Pământ:

$$\sigma T_P^4\,4\pi R_P^2 = \frac{\pi R_P^2}{4\pi d_{S-P}^2}\,\sigma T_S^4\,4\pi R_S^2 \;\Rightarrow\; \left(\frac{T_P}{T_S}\right)^4 = \frac{R_S^2}{4d_{S-P}^2} = \frac{\eta^2}{4}.$$

Deci

$$T_S = T_P\sqrt{\frac{2}{\eta}} \approx 293\ \text{K}\cdot 20{,}76 \approx 6083\ \text{K}.$$

**b)** Se folosește $\varepsilon = h\nu = \dfrac{hc}{\lambda} = k_BT$, adică

$$\lambda = \frac{hc}{k_BT}:\qquad \lambda_1 \approx 3{,}2\cdot10^{-6}\ \text{m}\ (T = 4500\ \text{K}),\qquad \lambda_2 \approx 2{,}4\cdot10^{-6}\ \text{m}\ (T = 6000\ \text{K}).$$
