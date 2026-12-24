---
id: ojaa-19-j-p-02
title: Variația de magnitudine a unei stele pulsante
contest: OJAA
year: 2019
round: Juniori
topics: [Stellar physics, Photometry, Radiation]
difficulty: 3
answer: -1,505 magnitudini
numericAnswer: 1.505
numericUnit: magnitudini
numericToleranceAbs: 0.1
numericAcceptAbs: true
---

## Problem

Presupunem că suprafața unei stele prezintă o pulsație periodică la o temperatură constantă (strălucirea pe o unitate de suprafață este constantă). Datorită acestei pulsații razele stelei, din poziții extreme, variază în raportul 1:2. Care este, în magnitudini, amplitudinea variației strălucirii totale a stelei?

## Solution

**Notă:** Semnul minus arată doar că steaua este mai strălucitoare când raza e maximă. Amplitudinea variației este $1,505$ magnitudini, iar căsuța de răspuns acceptă ambele semne.

Din legea Stefan-Boltzmann, luminozitatea este proporțională cu suprafața și cu puterea a patra a temperaturii: $L \propto T^4 R^2$ când raza e minimă, și $L' \propto T'^4 R'^2$ când raza e maximă.
Împărțind cele două expresii, se obține raportul:
$$ \frac{L}{L'} = \left(\frac{T}{T'}\right)^4 \left(\frac{R}{R'}\right)^2 $$
Deoarece pulsația are loc la temperatură constantă ($T = T'$) și raza maximă este dublul razei minime ($R' = 2R$), avem:
$$ \frac{L}{L'} = 1 \cdot \left(\frac{1}{2}\right)^2 = \frac{1}{4} $$
Cum este vorba de aceeași stea în momente diferite, presupunem că distanța față de observator nu variază semnificativ, deci raportul fluxurilor (strălucirilor) aparente este egal cu raportul luminozităților.
Din formula lui Pogson se află amplitudinea variației (diferența de magnitudini între minim și maxim):
$$ m' - m = 2,5 \log_{10}\left(\frac{L}{L'}\right) = 2,5 \log_{10}(0,25) \approx -1,505 $$
