---
id: onaa-12-s-p-02
title: Curba de lumină a stelei Algol
contest: ONAA
year: 2012
round: Seniori
topics: [Binaries and Variables, Radiation]
difficulty: 3
answer: adâncimi $\approx 3{,}8^m$ și $\approx 0{,}03^m$; prima eclipsată este componenta B (cea mai fierbinte)
numericParts: [{"label": {"en": "Depth of the deeper minimum", "ro": "Adâncimea minimului mai adânc"}, "value": 3.83, "unit": "mag", "toleranceAbs": 0.06}, {"label": {"en": "Depth of the shallower minimum", "ro": "Adâncimea minimului mai puțin adânc"}, "value": 0.0322, "unit": "mag", "range": [0.028, 0.036]}]
---

## Problem

(2 puncte) Componentele sistemului binar Algol au aceleași dimensiuni și temperaturi $T_A = 5000$ K, respectiv $T_B = 12000$ K. Curba de lumină observată într-o direcție aflată în planul orbital al sistemului este redată în figura alăturată. Calculați adâncimea fiecărui minim și argumentați care dintre componente este eclipsată prima oară, conform graficului din figura alăturată.

![Curba de lumină a sistemului Algol: magnitudine în funcție de timp, cu două minime](/problems/onaa-12-s-p-02-curba.png)

## Solution

Luminozitățile componentelor sunt $L_A = 4\pi R^2\sigma T_A^4$ și $L_B = 4\pi R^2\sigma T_B^4$; în afara eclipselor, luminozitatea totală este $L_{tot} = L_A + L_B$. Un minim în care rămâne vizibilă doar o componentă are magnitudinea ei, iar adâncimea față de magnitudinea totală este

$$m_A - m_{tot} = 2{,}5\lg\frac{L_{tot}}{L_A} = 2{,}5\lg\left[1 + \left(\frac{T_B}{T_A}\right)^4\right] \approx 3{,}8^m,$$

$$m_B - m_{tot} = 2{,}5\lg\left[1 + \left(\frac{T_A}{T_B}\right)^4\right] \approx 0{,}03^m .$$

Minimul adânc (prima eclipsă din grafic, magnitudinea $m_A$) apare când rămâne vizibilă doar componenta rece A, adică atunci când este eclipsată componenta B, cea mai strălucitoare. Deci prima eclipsată este componenta B.
