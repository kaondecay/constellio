---
id: onaa-18-s-p-01
title: Planeta Eris
contest: ONAA
year: 2018
round: Seniori
topics: [Magnitudes, Planetary science, Radiation]
difficulty: 4
answer: a) $m \approx 17{,}9$; b) după $\approx 280$ ani, $m \approx 13{,}8$ (baremul: $\approx 15{,}1$)
numericParts: [{"label": {"en": "a) Magnitude of Eris near aphelion", "ro": "a) Magnitudinea lui Eris aproape de afeliu"}, "value": 17.94, "unit": "mag", "toleranceAbs": 0.08}, {"label": {"en": "b) Time until the great opposition of Eris", "ro": "b) Timpul până la marea opoziție a lui Eris"}, "value": 280, "unit": "ani", "tolerance": 0.02}, {"label": {"en": "b) Magnitude of Eris at the great opposition", "ro": "b) Magnitudinea lui Eris la marea opoziție"}, "value": 13.8, "unit": "mag", "toleranceAbs": 0.08}]
---

## Problem

(5 puncte)

Cea mai importantă descoperire din Sistemul nostru Solar este aceea a planetei Eris, un corp ceresc aflat dincolo de planeta Neptun.

a) (2,5 puncte) Să se determine magnitudinea aparentă a planetei Eris, atunci când ea se află în opoziție, aproape de apheliu său, știind că în acel moment planeta Saturn se află în marea opoziție.

b) (2,5 puncte) Să se estimeze după cât timp planeta Eris se va afla în opoziție aproape de periheliul său (marea opoziție). Să se determine magnitudinea aparentă a lui Eris și la marea opoziție (aproape de periheliul său), știind că în acel moment planeta Saturn se află în opoziție.

Pentru planeta Eris se cunosc: semiaxa mare a orbitei eliptice, $a_{Er} = 67{,}70$ UA; excentricitatea orbitei eliptice, $e_{Er} = 0{,}44$; albedoul suprafeței, $\alpha_{Eris} = 0{,}6$; raza planetei Eris, $R_{Er} = 1163$ km; perioada rotației în jurul Soarelui, $P_{Eris} = 560$ ani. Pentru planeta Saturn se cunosc: raza orbitei circulare, $r_{Soare-Saturn} = 9{,}58$ UA; albedoul suprafeței, $\alpha_{Saturn} = 0{,}342$; raza lui Saturn, $R_{St} = 58232$ km; valorile maximă și respectiv minimă ale magnitudinii aparente, $m_{max,Saturn} = 1{,}47$ și respectiv $m_{min,Saturn} = -0{,}24$. Pentru planeta Pământ se cunoaște raza orbitei circulare, $r_{S-P} = 1$ UA.

## Solution

Marea opoziție a unei planete exterioare are loc când, aflată în opoziție, planeta este aproape de periheliu, deci distanța planetă–Soare este mai mică decât în opozițiile obișnuite. Cum Eris este acum aproape de apheliu, perioada $T_E \approx 560$ ani îi aduce periheliul după o jumătate de revoluție: $t \approx T_E/2 \approx 280$ ani.

La echilibru termic, planeta reflectă o fracțiune $\alpha$ din puterea incidentă și emite ca un corp negru: $T_{Er}^4 = \alpha\,\dfrac{T_S^4R_S^2}{4r_{S-Er}^2}$. Densitatea fluxului primit de observatorul de pe Pământ este proporțională cu $\alpha R^2/(r_{S-Er}^2\,r_{P-Er}^2)$, deci pentru Eris și Saturn:

$$\frac{\phi_{Eris}}{\phi_{Saturn}} = \frac{\alpha_{Eris}}{\alpha_{Saturn}}\left(\frac{R_{Eris}}{R_{Saturn}}\right)^2\left(\frac{r_{S-Saturn}\,r_{P-Saturn}}{r_{S-Er}\,r_{P-Er}}\right)^2,\qquad m_{Eris} = m_{Saturn} - 2{,}5\log\frac{\phi_{Eris}}{\phi_{Saturn}}.$$

**a)** Eris la apheliu: $r_{S-Er} = a_{Er}(1+e_{Er}) \approx 97{,}5$ UA, $r_{P-Er} = r_{S-Er} - r_{S-P} \approx 96{,}5$ UA. Saturn în marea opoziție: $r_{P-Saturn} = 9{,}58 - 1 = 8{,}58$ UA, $m_{Saturn} = m_{min,Saturn} = -0{,}24$. Rezultă $\phi_{Eris}/\phi_{Saturn} \approx 5{,}3\cdot10^{-8}$ și

$$m_{max,Eris} = m_{min,Saturn} - 2{,}5\log\frac{\phi_{Eris}}{\phi_{Saturn}} \approx 17{,}9.$$

**b)** Eris la periheliu: $r_{S-Er} = a_{Er}(1-e_{Er}) \approx 37{,}9$ UA, $r_{P-Er} = r_{S-Er} - r_{S-P} \approx 36{,}9$ UA. Saturn este în opoziție, pe o orbită circulară, deci la aceeași distanță ca la a): $r_{P-Saturn} = 9{,}58 - 1 = 8{,}58$ UA, $m_{Saturn} = m_{min,Saturn} = -0{,}24$. Rezultă $\phi_{Eris}/\phi_{Saturn} \approx 2{,}4\cdot10^{-6}$ și

$$m_{min,Eris} = m_{min,Saturn} - 2{,}5\log\frac{\phi_{Eris}}{\phi_{Saturn}} \approx 13{,}8.$$

**Notă:** baremul așază la b) Saturn de cealaltă parte a Soarelui față de Pământ, cu $r_{P-Saturn} = 10{,}58$ UA și $m_{max,Saturn} = 1{,}47$, de unde $m \approx 15{,}06$. Aceea este o conjuncție, nu opoziția din enunț. Verificare: între afeliu și periheliu, magnitudinea lui Eris scade cu $5\log\dfrac{97{,}5\cdot96{,}5}{37{,}9\cdot36{,}9} \approx 4{,}14$, adică de la $17{,}94$ la $13{,}80$, oricare ar fi poziția lui Saturn. Căsuța de răspuns verifică valoarea recalculată.

Valorile numerice au fost recalculate pornind de la formulele din barem (baremul nu dă rezultatele numerice).
