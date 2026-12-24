---
id: ojaa-19-s2-p-03
title: Analiza mișcării unei stații orbitale în jurul lui Marte
contest: OJAA
year: 2019
round: Seniori 2
topics: [Celestial mechanics, Planetary science]
difficulty: 4
answer: b) $a \approx 13300$ km, c) $e \approx 0{,}4$, $D_{MIN} \approx 8{,}0 \cdot 10^3$ km, $D_{MAX} \approx 18{,}6 \cdot 10^3$ km
numericParts: [{"label": {"en": "b) Semi-major axis", "ro": "b) Semiaxa mare"}, "value": 13340, "unit": "km", "tolerance": 0.03}, {"label": {"en": "c) Largest distance from the centre of Mars", "ro": "c) Cea mai mare distanță față de centrul lui Marte"}, "value": 18600, "unit": "km", "tolerance": 0.03}, {"label": {"en": "c) Smallest distance from the centre of Mars", "ro": "c) Cea mai mică distanță față de centrul lui Marte"}, "value": 8080, "unit": "km", "tolerance": 0.05}]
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

**a)** Reprezentăm grafic longitudinea $\lambda$ a punctului fotografiat în funcție de timp, cu datele din tabel. Curba are porțiuni aproape orizontale, în care $\lambda$ variază lent (de exemplu între $8$ h și $14$ h longitudinea rămâne între $12^\circ$ și $16^\circ$), separate de creșteri rapide în jurul momentelor $4{,}75$ h și $17{,}75$ h. După $20$ h longitudinea trece de $180^\circ$ și continuă de la $-180^\circ$: saltul de la $175{,}50^\circ$ la $-179{,}18^\circ$ nu este o discontinuitate reală.

![Longitudinea punctului fotografiat în funcție de timp (barem); liniile punctate marchează trecerile la periastru (4,75 h și 17,75 h) și apoastrul (11,25 h)](/problems/ojaa-19-s2-p-03-grafic.png)

**b)** Intervalul de $30$ min dintre fotografii este mult mai mic decât perioada orbitală a stației. Chiar ignorând atmosfera lui Marte, perioada minimă de rotație în jurul planetei (orbită circulară cu raza $R$) este
$$ T_M = \sqrt{\frac{4\pi^2 R^3}{KM}} \approx 1{,}7\text{ h}, $$
deci datele din tabel pot fi analizate direct.

De cele mai multe ori longitudinea punctului de sub stație se schimbă încet: viteza unghiulară a stației este comparabilă cu viteza unghiulară de rotație a lui Marte, iar stația ține pasul cu suprafața planetei. Concluzia este că stația se află pe o orbită eliptică, parcursă în același sens ca rotația lui Marte în jurul axei sale. Lângă periastru viteza unghiulară a stației crește mult, stația depășește rotația axială a planetei și longitudinea crește rapid.

Momentele trecerii la periastru, în care longitudinea crește cel mai repede, sunt $4{,}75$ h și $17{,}75$ h, deci perioada orbitală este
$$ T = 17{,}75\text{ h} - 4{,}75\text{ h} = 13{,}0\text{ h} = 46800\text{ s}. $$
Din legea a III-a a lui Kepler:
$$ a = \left(\frac{KMT^2}{4\pi^2}\right)^{1/3} \approx 13300\text{ km}. $$

**c)** Excentricitatea și distanțele extreme se găsesc cel mai simplu din vitezele unghiulare ale stației la periastru și la apoastru.

La periastru (intervalele $4{,}5$–$5{,}0$ h și $17{,}5$–$18{,}0$ h) longitudinea crește cu aproximativ $27{,}5^\circ$ în $0{,}5$ h ($-93{,}33^\circ \to -65{,}98^\circ$, respectiv $83{,}35^\circ \to 110{,}98^\circ$), deci $\Delta\lambda_P \approx 55{,}0\ ^\circ/\text{h}$.

Apoastrul corespunde mijlocului intervalului dintre cele două treceri la periastru, adică $11{,}25$ h. În intervalul $11{,}0$–$11{,}5$ h longitudinea scade cu $0{,}75^\circ$ ($14{,}60^\circ \to 13{,}85^\circ$), deci $\Delta\lambda_A = -1{,}5\ ^\circ/\text{h}$.

Longitudinea se măsoară pe suprafața planetei, care se rotește cu perioada $S = 24{,}623$ h ($360^\circ/S \approx 14{,}6\ ^\circ/\text{h}$). Vitezele unghiulare ale stației sunt:
$$ \omega_P = \frac{360^\circ}{S} + \Delta\lambda_P \approx 69{,}6\ ^\circ/\text{h}, \qquad \omega_A = \frac{360^\circ}{S} + \Delta\lambda_A \approx 13{,}1\ ^\circ/\text{h}. $$
Din legea a II-a a lui Kepler ($\omega r^2 = \text{const.}$, cu $r_P = a(1-e)$ și $r_A = a(1+e)$):
$$ \frac{\omega_P}{\omega_A} = \left(\frac{1+e}{1-e}\right)^2 \implies \frac{1+e}{1-e} = \sqrt{\frac{69{,}6}{13{,}1}} \approx 2{,}3 \implies e = \frac{2{,}3 - 1}{2{,}3 + 1} \approx 0{,}4. $$
Distanța minimă a stației față de centrul planetei Marte:
$$ D_{MIN} = a(1-e) \approx 13300 \cdot 0{,}6 \approx 8{,}0 \cdot 10^3\text{ km}. $$
Distanța maximă:
$$ D_{MAX} = a(1+e) \approx 13300 \cdot 1{,}4 \approx 18{,}6 \cdot 10^3\text{ km}. $$
Verificare: $D_{MIN} + D_{MAX} = 2a$, iar $D_{MIN} > R = 3389$ km, deci stația nu atinge suprafața (altitudinea minimă este de aproximativ $4600$ km).

**Notă:** baremul oficial scrie $e = -0{,}4$, $D_{MIN} = 8$ km și $D_{MAX} = 18{,}6$ km. Excentricitatea unei elipse este pozitivă (din raportul $2{,}3$ rezultă $e \approx +0{,}4$), iar distanțele sunt în mii de kilometri. Baremul dă și $\omega_P = 69{,}9\ ^\circ/\text{h}$; din datele tabelului rezultă $14{,}6 + 55{,}0 \approx 69{,}6\ ^\circ/\text{h}$, ceea ce nu schimbă raportul $2{,}3$.
