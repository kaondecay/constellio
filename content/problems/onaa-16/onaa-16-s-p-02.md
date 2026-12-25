---
id: onaa-16-s-p-02
title: Alpha Centauri
contest: ONAA
year: 2016
round: Seniori
topics: [Binaries and Variables, Magnitudes]
difficulty: 5
answer: a) $a \approx 23{,}37$ UA, $b \approx 19{,}98$ UA, $e \approx 0{,}505$, $i \approx 30^\circ$; b) anul 2080; c) $m_{1,2}$ prin relația lui Pogson; d) $m = m_1 - 2{,}5\log\left(1+10^{0{,}4(m_1-m_2)}\right)$; e) $r_B < x = r_{min}\sqrt[3]{\dfrac{M_B}{3M_A+M_B}}$
numericParts: [{"label": {"en": "a) Eccentricity $e$ (from the lengths measured in the figure)", "ro": "a) Excentricitatea $e$ (din lungimile măsurate pe figură)"}, "value": 0.505, "range": [0.49, 0.54]}]
---

## Problem

(10 puncte)

**Alpha Centauri.** În desenul din figura 1 este prezentată orbita (elipsa) aparentă a stelei Alpha Centauri B – $\alpha$B, în jurul stelei Alpha Centauri A – $\alpha$A, așa cum apare ea pentru un observator de pe Pământ. $N_a - N_d$ reprezintă proiecția în planul cerului a liniei nodurilor, iar $A' - P'$ reprezintă proiecția liniei apsidelor în planul cerului ($A'$ – apoastru, $P'$ – periastru), o unitate de pe grila din figură este echivalentă cu $1$ arcsecundă. Din măsurătorile efectuate pe desen:

$|A'P'| = d = 9{,}15$ cm, $\lambda = 14^\circ$, $\operatorname{tg}\lambda = 0{,}249$, $\cos\lambda = 0{,}970$, $\sin\lambda = 0{,}241$.

![Fig. 1: orbita relativă aparentă a lui Alpha Centauri B](/problems/onaa-16-s-p-02-alpha-centauri.png)

Determină:

a. Parametrii orbitei reale a stelei Alpha Centauri B – $\alpha$B – semiaxa mare $a$ și semiaxa mică $b$ exprimate în UA, excentricitatea $e$ și unghiul $i$ dintre planul orbitei reale și planul cerului.

b. anul în care steaua Alpha Centauri B va reveni în poziția corespunzătoare anului 2000.

c. Următoarele magnitudini aparente vizuale:

&nbsp;&nbsp;i. a stelei Alpha Centauri A văzută din apropierea stelei Alpha Centauri B;

&nbsp;&nbsp;ii. a stelei Alpha Centauri B văzută din apropierea stelei Alpha Centauri A;

d. magnitudinea aparentă totală a sistemului Alpha Centauri AB, văzut de pe Pământ.

e. În jurul fiecăreia dintre cele două stele ale sistemului stelar binar Alpha Centauri AB evoluează, în același plan, câte o planetă. Să se determine razele maxime posibile ale orbitelor circulare ale celor două planete.

## Solution

**a)** Notăm cu $\omega$ unghiul dintre linia nodurilor și linia apsidelor în planul orbitei reale. Din raportul distanțelor focale măsurate pe desen, $k = \dfrac{A'A_\alpha}{P'A_\alpha} = \dfrac{7\ \text{cm}}{2{,}3\ \text{cm}} = 3{,}043$ (raportul $r_{max}/r_{min} = \dfrac{1+e}{1-e}$ se conservă la proiecție):

$$e = \frac{k-1}{k+1} = 0{,}505,\qquad \cos i = \sqrt{1-e^2} = 0{,}863 \Rightarrow i \approx 30^\circ.$$

Apoi $\operatorname{tg}\omega = \dfrac{\operatorname{tg}\lambda}{\cos i} = 0{,}286$ ($\cos\omega = 0{,}961$), iar lungimea reală a axei mari rezultă din proiecția $d = 2a\sqrt{1-\sin^2\omega\sin^2 i}$:

$$2a = d\,\frac{\cos\lambda}{\cos\omega} = 9{,}15\ \text{cm}\cdot\frac{0{,}970}{0{,}961} \approx 9{,}24\ \text{cm}\ \ (\text{media celor trei metode de calcul din barem}).$$

Deci $a = 4{,}62$ cm și $b = a\sqrt{1-e^2} = 3{,}95$ cm, iar $c = \sqrt{a^2-b^2} = 2{,}39$ cm. Cu scara $1\ \text{cm} = 2{,}4\ \text{u}$ și $1\ \text{u} = 2{,}1081$ UA:

$$a \approx 23{,}37\ \text{UA},\quad b \approx 19{,}98\ \text{UA},\quad c \approx 12{,}09\ \text{UA},$$
$$r_{min} = a(1-e) \approx 11{,}57\ \text{UA},\quad r_{max} = a(1+e) \approx 35{,}18\ \text{UA}.$$

**b)** Legea a treia a lui Kepler, cu $M_A + M_B = 1{,}94\,M_\odot$:

$$T = \sqrt{\frac{a^3}{M_A+M_B}} = \sqrt{\frac{12771{,}2}{1{,}94}} \approx 81{,}1 \approx 80\ \text{ani}.$$

Între 2000 și 2015 au trecut $15$ ani, deci steaua revine în poziția din anul 2000 după $80$ ani, adică în anul **2080**.

**c)** Cu formula lui Pogson, pentru aceeași luminozitate la distanțe diferite: $2\log\dfrac{d_{A-Pamant}}{d_{A-B}} = -0{,}4\,(m_{A-B} - m_{A-Pamant})$, adică

$$m_{A\text{ văzută din }B} = m_A + 5\log\frac{d_{A-B}}{d_{A-Pamant}},\qquad m_{B\text{ văzută din }A} = m_B + 5\log\frac{d_{A-B}}{d_{B-Pamant}}.$$

**d)** Cu $m = 0$ pentru Vega ($E_0$), iluminările celor două componente sunt $E_A = E_0\,10^{-0{,}4m_1}$, $E_B = E_0\,10^{-0{,}4m_2}$ și $E_{AB} = E_A + E_B = E_0\,10^{-0{,}4m}$. De aici

$$m = m_1 - 2{,}5\log\left(1 + 10^{0{,}4\,(m_1-m_2)}\right).$$

**e)** Momentul trecerii prin periastru ($r_{min} = 11{,}5704$ UA) este echivalent cu o configurație în care cele două stele se rotesc pe orbite circulare în jurul centrului de masă, cu $r_AM_A = r_BM_B$, $r_A + r_B = r_{min}$ și $\omega^2 = K(M_A+M_B)/r_{min}^3$. Un corp de masă mică în punctul Lagrange intern $L_1$, la distanța $x$ de B, se află în echilibru dinamic. Dezvoltând în serie pentru $x \ll r_{min}$:

$$x = r_{min}\sqrt[3]{\frac{M_B}{3M_A+M_B}},\qquad y = r_{min}\sqrt[3]{\frac{M_A}{3M_B+M_A}}.$$

Orbitele circulare stabile ale planetelor trebuie să aibă razele $r_{p,B} < x$ în jurul lui B și $r_{p,A} < y$ în jurul lui A (unde $y$ este distanța analogă față de A).

**Notă:** la a) are căsuță de răspuns doar excentricitatea; pentru $a$, $b$ și $i$ baremul folosește $\cos i = \sqrt{1-e^2}$, relație care nu are o justificare (înclinarea nu depinde de excentricitate). Punctele b) și e) nu au căsuțe de răspuns: anul depinde de acest $a$ și de masele $M_A$ și $M_B$, care nu sunt date în enunț, iar la e) sunt necesare aceleași mase. Baremul oficial publicat se încheie la deducerea condițiilor $r_A < y$, $r_B < x$ și nu dă valorile numerice finale la punctele c) și e).
