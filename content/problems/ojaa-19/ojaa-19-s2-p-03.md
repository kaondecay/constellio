---
id: ojaa-19-s2-p-03
title: Analiza mișcării unei stații orbitale în jurul lui Marte
contest: OJAA
year: 2019
round: Seniori 2
topics: [Celestial mechanics, Planetary science]
difficulty: 4
answer: b) a = 13300 km, c) D_{MIN} = 8 km, D_{MAX} = 18,6 km
---

## Problem

O stație orbitală se rotește în jurul planetei Marte pe orbita ecuatorială și are senzori de mișcare, fotografiind suprafața planetei la fiecare jumătate de oră spre Nadir. În tabel sunt trecute momentele de timp conform timpului de la bordul stației orbitale și longitudinea punctului de sub stație, exprimată în grade. Se cunosc: masa lui Marte $M = 6,417 \cdot 10^{23}\text{ kg}$, perioada axială $S = 24,623\text{ h}$ și raza $R = 3389\text{ km}$.
a) Reprezentați grafic longitudinea în funcție de timp;
b) Determinați semiaxa mare a orbitei stației;
c) Determinați cea mai mare și cea mai mică distanță a stației față de centrul planetei Marte.

Ora $t$ (UT, la bordul stației) și longitudinea $\lambda$ (în grade) a punctului fotografiat:

$$
\begin{array}{|c|r||c|r|}
\hline
t\ (\text{h}) & \lambda\ (^\circ) & t\ (\text{h}) & \lambda\ (^\circ) \\ \hline
0{,}0 & -159{,}09 & 6{,}0 & -20{,}01 \\ \hline
0{,}5 & -159{,}03 & 6{,}5 & -6{,}32 \\ \hline
1{,}0 & -158{,}38 & 7{,}0 & 2{,}71 \\ \hline
1{,}5 & -156{,}88 & 7{,}5 & 8{,}53 \\ \hline
2{,}0 & -154{,}17 & 8{,}0 & 12{,}19 \\ \hline
2{,}5 & -149{,}73 & 8{,}5 & 14{,}36 \\ \hline
3{,}0 & -142{,}76 & 9{,}0 & 15{,}48 \\ \hline
3{,}5 & -132{,}05 & 9{,}5 & 15{,}86 \\ \hline
4{,}0 & -115{,}98 & 10{,}0 & 15{,}73 \\ \hline
4{,}5 & -93{,}33 & 10{,}5 & 15{,}27 \\ \hline
5{,}0 & -65{,}98 & 11{,}0 & 14{,}60 \\ \hline
5{,}5 & -39{,}98 & 11{,}5 & 13{,}85 \\ \hline
\end{array}
$$

$$
\begin{array}{|c|r||c|r|}
\hline
t\ (\text{h}) & \lambda\ (^\circ) & t\ (\text{h}) & \lambda\ (^\circ) \\ \hline
12{,}0 & 13{,}14 & 18{,}0 & 110{,}98 \\ \hline
12{,}5 & 12{,}57 & 18{,}5 & 135{,}99 \\ \hline
13{,}0 & 12{,}29 & 19{,}0 & 154{,}60 \\ \hline
13{,}5 & 12{,}45 & 19{,}5 & 167{,}22 \\ \hline
14{,}0 & 13{,}25 & 20{,}0 & 175{,}50 \\ \hline
14{,}5 & 14{,}96 & 20{,}5 & -179{,}18 \\ \hline
15{,}0 & 17{,}97 & 21{,}0 & -175{,}87 \\ \hline
15{,}5 & 22{,}84 & 21{,}5 & -173{,}94 \\ \hline
16{,}0 & 30{,}45 & 22{,}0 & -172{,}99 \\ \hline
16{,}5 & 42{,}10 & 22{,}5 & -172{,}73 \\ \hline
17{,}0 & 59{,}45 & 23{,}0 & -172{,}94 \\ \hline
17{,}5 & 83{,}35 & 23{,}5 & -173{,}45 \\ \hline
\end{array}
$$

## Solution

**a)** Reprezentarea grafică corespunde curbei longitudinii în funcție de timp pe baza datelor din tabel (evidențiind zonele de variație lentă și rapidă în apropierea periastrului).

**b)** Din analiza datelor tabelare, momentele de trecere la periheliu în care creșterea longitudinii este rapidă corespund momentelor $4,75\text{ h}$ și $17,75\text{ h}$, de unde rezultă perioada orbitală a stației:
$$ T = 13,0\text{ ore} = 46800\text{ s} $$
Folosind Legea a III-a a lui Kepler, semiaxa mare a orbitei este:
$$ a = \left(\frac{k M T^2}{4\pi^2}\right)^{1/3} \approx 13300\text{ km} $$

**c)** Determinând vitezele unghiulare la periastru ($\omega_P$) și apoastru ($\omega_A$) din variațiile de longitudine corectate cu rotația lui Marte ($S = 24,623\text{ h}$):
$$ \frac{\omega_P}{\omega_A} = \left(\frac{1+e}{1-e}\right)^2 \approx 2,3 \implies e \approx -0,4 $$
Distanțele extreme față de centrul planetei Marte sunt:
$$ D_{MIN} = a(1-e) \approx 8\text{ km} $$
$$ D_{MAX} = a(1+e) \approx 18,6\text{ km} $$
$$ r_{max} = \left[ \frac{k M_P^2 M_S}{L^2} - \sqrt{\frac{k^2 M_P^4 M_S^2}{L^4} + \frac{2 E M_P}{L^2}} \right]^{-1} $$
Semiaxa mare $a$ se poate determina direct din $2a = r_{min} + r_{max}$, dar mai simplu din expresia energiei aplicată pentru elipsă (sau asimilând cu orbita circulară echivalentă energetic):
$$ E = -\frac{k M_S M_P}{2a} \implies a = -\frac{k M_P M_S}{2E} $$
