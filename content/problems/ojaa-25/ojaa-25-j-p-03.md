---
id: ojaa-25-j-p-03
title: Sistemul solar OAA și steaua ONAA
contest: OJAA
year: 2025
round: Juniori
topics: [Celestial Mechanics, Orbital Elements, Photometry, Spherical Astronomy]
difficulty: 4
answer: a) 29821,70 \text{ m/s}, 4 \text{ ani}, b) 24 \text{ UA}, 0,58, 19,55 \text{ UA}, 12 \text{ ani}, c) 60 \text{ ani}, d) 8,33 \text{ pc}, e) 2,90^m, f) Nu, \varphi = 55^\circ, \delta = 25^\circ
---

## Problem

Sistemul solar OAA este format din steaua ONAA de masă $M_S = 4 M_{Soare}$, în jurul căreia orbitează două planete. Prima planetă, OJ-20, se rotește pe o orbită circulară de rază $R = 4 \text{ UA}$. A doua planetă, AA-25, orbitează pe o orbită eliptică, având distanța de $r_p = 10 \text{ UA}$ la periastru (când se află cel mai aproape de steaua ONAA), iar distanța de $r_a = 38 \text{ UA}$ la apoastru (când se află cel mai departe de steaua ONAA). Se știe că: $G = 6,67 \cdot 10^{-11} \text{ N m}^2/\text{kg}^2$, $M_{Soare} = 2 \cdot 10^{30} \text{ kg}$ și $1 \text{ UA} = 1,5 \cdot 10^{11} \text{ m}$.

a) (15 puncte) Calculează viteza planetei OJ-20, $v$ (în $\text{m/s}$), viteza sa unghiulară, $\omega$ (în $\text{rad/s}$), precum și perioada sa de rotație $T_{OJ-20}$ (în ani) în jurul stelei ONAA.
b) (20 puncte) Calculează semiaxa mare a orbitei planetei AA-25, $a$ (în UA), excentricitatea acesteia, $e$, precum și semiaxa mică, $b$ (în UA). Care este perioada sa orbitală, $T_{AA-25}$ (în ani)?
c) (6 puncte) Un eveniment astronomic modifică perioada planetei OJ-20, aceasta crescând de 1,25 ori. La un anumit moment de timp după ce acest fenomen ciudat a avut loc, planeta OJ-20, planeta AA-25, și steaua ONAA sunt aliniate (sunt coliniare). După ce interval de timp $\Delta t$ (în ani) se va repeta acest fenomen, în aceeași locație (pozițiile planetelor corespund cu cele de la momentul inițial)?
d) (4 puncte) Dacă paralaxa sistemului este de $p = 0,12$ arcsecunde, care este distanța până la el (în parseci)?
e) (4 puncte) Știind magnitudinea aparentă a stelei ONAA (așa cum o vedem de pe Pământ) este $m_{ONAA} = 2,5^m$, care este magnitudinea ei absolută $M_{ONAA}$?
f) (11 puncte) Ana se uită pe cer și observă că steaua se ridică la înălțimea maximă de $h_{max} = 60^\circ$ deasupra orizontului (fiind poziționată la sud de zenit), înălțimea minimă pe care o atinge fiind de $h_{min} = -10^\circ$. Este steaua ONAA circumpolară? Calculați latitudinea participantului, precum și declinația stelei.

## Solution

**a)** Din echilibrul pe orbită pentru OJ-20: $\frac{mv^2}{R} = \frac{GmM_S}{R^2} \implies v = \sqrt{\frac{GM_S}{R}}$.
Înlocuind valorile ($M_S = 8 \cdot 10^{30} \text{ kg}$, $R = 6 \cdot 10^{11} \text{ m}$):
$$ v = 29821,70 \text{ m/s} $$
Viteza unghiulară este $\omega = \frac{v}{R} \approx 4,97 \cdot 10^{-8} \text{ rad/s}$.
Perioada $T_{OJ-20} = \frac{2\pi}{\omega} \approx 4,00 \text{ ani}$.

**b)** Pentru planeta AA-25:
Semiaxa mare: $a = \frac{r_a + r_p}{2} = \frac{38 + 10}{2} = 24 \text{ UA}$.
Excentricitatea: $e = \frac{r_a - r_p}{2a} = \frac{28}{48} \approx 0,58$.
Semiaxa mică: $b = a\sqrt{1 - e^2} \approx 24\sqrt{1 - 0,58^2} \approx 19,55 \text{ UA}$.
Aplicând legea a III-a a lui Kepler (sau proporționalitatea rezultată din barem):
$$ T_{AA-25} = 12 \text{ ani} $$

**c)** După eveniment, noua perioadă pentru OJ-20 este $T_{OJ-20} = 4 \times 1,25 = 5 \text{ ani}$. 
Pentru a reveni în exact aceeași configurație, este necesar ca ambele planete să completeze un număr întreg de orbite. Intervalul de timp este cel mai mic multiplu comun al perioadelor lor:
$$ \Delta t = \text{cmmmc}(5, 12) = 60 \text{ ani} $$

**d)** Distanța se calculează folosind paralaxa:
$$ d = \frac{1}{p} = \frac{1}{0,12} = 8,33 \text{ pc} $$

**e)** Magnitudinea absolută se deduce din modulul distanței:
$$ M_{ONAA} = m_{ONAA} + 5 - 5\log(d) = 2,5 + 5 - 5\log(8,33) \approx 2,90^m $$

**f)** Deoarece înălțimea minimă a stelei este negativă ($h_{min} = -10^\circ$), steaua coboară sub orizont, deci **NU** este circumpolară.
Folosind relațiile la culminație:
$$ 2\varphi = 180^\circ - (h_{max} - h_{min}) \implies \varphi = \frac{180^\circ - 70^\circ}{2} = 55^\circ $$
$$ 2\delta = h_{max} + h_{min} \implies \delta = \frac{60^\circ - 10^\circ}{2} = 25^\circ $$
