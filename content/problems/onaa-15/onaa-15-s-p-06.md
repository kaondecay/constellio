---
id: onaa-15-s-p-06
title: Planeta cilindrică
contest: ONAA
year: 2015
round: Seniori
topics: [Planetary science, Celestial mechanics]
difficulty: 5
answer: a) $v_{I,planeta} = \sqrt{3/2}\,v_{I,Pamant} \approx 9{,}63$ km/s; b) $h \approx 1{,}27\cdot10^8$ m; c) $H \approx 14500$ km
numericParts: [{"label": {"en": "a) First cosmic speed $v_{I,planeta}$", "ro": "a) Prima viteză cosmică $v_{I,planeta}$"}, "value": 9.68, "unit": "km/s", "tolerance": 0.02}, {"label": {"en": "b) Altitude of the stationary satellite", "ro": "b) Altitudinea satelitului staționar"}, "value": 1.27e8, "unit": "m", "tolerance": 0.02}, {"label": {"en": "c) Length $H$ of the planet", "ro": "c) Lungimea $H$ a planetei"}, "value": 14500, "unit": "km", "tolerance": 0.03}]
---

## Problem

(10 puncte) Subiectul II – Probleme lungi

**Planeta cilindrică!** O planetă ciudată este de forma unui cilindru omogen, foarte lung (raza bazei cilindrului $R$ este mult mai mică decât lungimea generatoarei cilindrului $H$). Densitatea medie a planetei și raza acesteia $R$ sunt aceleași cu cele ale Pământului, iar perioada rotației sale în jurul axei proprii este aceeași cu perioada rotației proprii a Pământului. Pentru rezolvarea punctelor a, b și c vei considera un plan $\Sigma$ perpendicular pe generatoarea cilindrului, la jumătatea generatoarei $H$ a cilindrului.

![Planeta cilindrică și planul Σ](/problems/onaa-15-s-p-06-cilindru.png)

Să se determine:

a) valoarea primei viteze cosmice a unui satelit $v_{I,planeta}$ care ar evolua în jurul acestei planete în planul $\Sigma$, știind că prima viteză cosmică, pentru un satelit care evoluează pe o orbită circulară în jurul Pământului, foarte aproape de suprafața acestuia, este $v_{I,Pamant} = 7{,}9$ km/s.

b) valoarea altitudinii la care trebuie să evolueze, în jurul acestei planete, în planul $\Sigma$, un satelit staționar pentru telecomunicații, știind că raza orbitei circulare a unui satelit geostaționar pentru telecomunicații este $r_P^* = 42170$ km, iar raza Pământului este $R_P = 6370$ km.

c) Se demonstrează că viteza necesară unui satelit, pentru a evada din câmpul gravitațional al planetei în formă de cilindru (a doua viteză cosmică), este:

$$v_{II,planeta} = \sqrt2\,\ln\frac{H}{R}\;v_{I,planeta},$$

unde $H$ este lungimea planetei, iar $R$ este raza planetei. Lansarea satelitului s-a făcut dintr-un punct situat pe suprafața planetei, la mijlocul uneia dintre generatoarele acesteia, în planul $\Sigma$, tangent la suprafața planetei.

Să se calculeze lungimea $H$ a planetei, știind că energia potențială gravitațională a sistemului „satelit – planetă cilindrică” este egală cu energia potențială gravitațională a sistemului „satelit – Pământ”, atunci când același satelit ar fi lansat, în același scop, de pe suprafața Pământului, din imediata apropiere a acestuia. Se cunoaște accelerația gravitațională la suprafața Pământului, $g_{0P} = 9{,}8\ \text{m}\cdot\text{s}^{-2}$. Se știe că: $\ln(2{,}28) \approx 0{,}82$, sau $e^{0{,}82} = (2{,}71)^{0{,}82} = \sqrt[100]{(2{,}71)^{82}} \approx 2{,}28$.

## Solution

**a)** Legea lui Gauss pentru un cilindru foarte lung, într-un punct la distanța $r$ de axă (în planul $\Sigma$, unde fluxul prin baze este neglijabil): $2\pi r h\,\Gamma = 4\pi K\,\rho\pi R^2h$, deci

$$\Gamma(r) = \frac{2\pi\rho KR^2}{r}.$$

Pe o orbită circulară de rază $r$: $\dfrac{v^2}{r} = \Gamma(r)$, deci $v_{I,planeta} = \sqrt{2\pi\rho KR^2}$, independentă de $r$. Cu $\rho = \rho_P = \dfrac{3M_P}{4\pi R_P^3}$ și $R = R_P$:

$$v_{I,planeta} = \sqrt{\frac32\,\frac{KM_P}{R_P}} = \sqrt{\frac32}\;v_{I,Pamant} \approx 1{,}22\cdot7{,}9 \approx 9{,}63\ \text{km/s}.$$

**b)** Satelitul geostaționar în jurul Pământului are $r_P^{*3} = \dfrac{KM_PT_0^2}{4\pi^2}$, cu $T_0 = 24$ h. În jurul planetei cilindrice, sincronismul cere $r_0 = \dfrac{T_0v}{2\pi}$ cu $v = v_{I,planeta}$ (constantă):

$$r_0 = \frac{T_0}{2\pi}\sqrt{2\pi\rho K}\,R = r_P^*\sqrt{\frac{3\,r_P^*}{2R_P}} \approx 1{,}33\cdot10^8\ \text{m}.$$

Altitudinea este

$$h_0 = r_0 - R_P \approx 1{,}27\cdot10^8\ \text{m}.$$

**c)** Evadarea se face pe un arc de parabolă: $\tfrac12 mv_{II,planeta}^2 + E_{pot} = 0$, deci $E_{pot} = -m\left(\ln\dfrac HR\right)^2v_{I,planeta}^2$. Egalând cu energia potențială față de Pământ, $-\dfrac{KmM_P}{R_P} = -mg_{0P}R_P$:

$$\left(\ln\frac{H}{R_P}\right)^2v_{I,planeta}^2 = g_{0P}R_P \;\Rightarrow\; \ln\frac{H}{R_P} = \frac{\sqrt{g_{0P}R_P}}{v_{I,planeta}} \approx 0{,}82.$$

Rezultă $H = R_Pe^{0{,}82} \approx 2{,}28\,R_P \approx 14\,500$ km (baremul: $14\,523{,}6$ km).
