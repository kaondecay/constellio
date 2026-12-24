---
id: ojaa-26-j-p-03
title: Cygnus
contest: OJAA
year: 2026
round: Juniori
topics: [Instruments, Optics and Detectors, Time]
difficulty: 4
answer: a) \approx 0.00163'', b) 45°16'49'' N, c) \approx 22h 40m, d) 3.07, e) Nu
numericParts: [{"label": {"en": "a) Parallax", "ro": "a) Paralaxa"}, "value": 0.00163, "unit": "''", "tolerance": 0.04}, {"label": {"en": "b) Latitude, in decimal degrees", "ro": "b) Latitudinea, în grade zecimale"}, "value": 45.28, "unit": "°", "toleranceAbs": 0.03}, {"label": {"en": "d) Apparent magnitude of the system", "ro": "d) Magnitudinea aparentă a sistemului"}, "value": 3.066, "unit": "mag", "toleranceAbs": 0.03}]
---

## Problem

În seara zilei de 14 septembrie, un elev a observat imaginea stelei Deneb ($\alpha$ Cyg, $\alpha = 20h 41m 25.9s$, $\delta = +45^\circ 16' 49''$), în oglinda apei dintr-o fântână. Știind că distanța până la stea este de aproximativ 2000 ani lumină, determinați:
a) Paralaxa stelei
b) Latitudinea geografică a locului
c) Timpul legal în momentul observației, cunoscând longitudinea locului de observație $L = 24,1519^\circ$ și ecuația timpului $\eta = -5$ min.

Continuând observațiile asupra constelației Lebăda (Cygnus), elevul studiază steaua Albireo ($\beta$ Cyg), care este de fapt o stea dublă, componenta sa mai strălucitoare având magnitudinea aparentă 3,2 iar cealaltă 5,4 fiind separate de 34 de secunde de arc. Determinați:
d) Magnitudinea aparentă a sistemului format din steaua $\beta_1$ ($m_1=3,2$) și componenta $\beta_2$ ($m_2=5,4$).
e) Se pot vedea distinct cele două componente cu ochiul liber? Se cunoaște lungimea de undă a culorii galben-verzui $\lambda = 550$ nm și diametrul pupilei ochiului uman $d = 3$ mm.

## Solution

**a)** Pentru a afla paralaxa, distanța trebuie convertită în parseci:
$$ d = \frac{2000 \text{ AL}}{3,26 \text{ AL/pc}} \approx 613,5 \text{ pc} $$
Paralaxa $p$ este:
$$ p = \frac{1}{d} = \frac{1}{613,5} \approx 0,00163'' = 1,63 \text{ mas} $$

**b)** Faptul că imaginea stelei este văzută în reflexia apei dintr-o fântână (la nadir) înseamnă că steaua se află exact la zenit ($h = 90^\circ$).
Când un astru se află la zenit, declinația acestuia este egală cu latitudinea locului:
$$ \varphi = \delta = 45^\circ 16' 49'' \text{ N} $$

**c)** Deoarece steaua se află la culminația superioară (la zenit), unghiul orar $H = 0^h$. Timpul sideral local $T_S$ este:
$$ T_S = H + \alpha = 20^h 41^m 26^s $$
Apoi, aproximăm ascensia dreaptă a Soarelui ($\alpha_\odot$) pentru 14 septembrie. Echinocțiul de toamnă este în jur de 23 septembrie ($\alpha_\odot = 12^h$). 14 septembrie este cu 9 zile înainte, deci Soarele are cu $\sim 9 \times 4$ min $= 36$ minute mai puțin.
$$ \alpha_\odot \approx 12^h 0^m - 36^m = 11^h 24^m $$
Timpul solar adevărat local (TLA):
$$ TLA = T_S - \alpha_\odot + 12^h = 20^h 41^m - 11^h 24^m + 12^h = 21^h 17^m $$
Timpul solar mediu local (TLM) folosind ecuația timpului ($\eta = TLA - TLM \implies TLM = TLA - \eta$):
$$ TLM = 21^h 17^m - (-5^m) = 21^h 22^m $$
Longitudinea în unități de timp: $L_h = \frac{24,1519^\circ}{15^\circ / h} \approx 1^h 36^m 36^s \approx 1^h 37^m$.
Timpul Universal $UT$:
$$ UT = TLM - L_h = 21^h 22^m - 1^h 37^m = 19^h 45^m $$
Timpul legal depinde de fusul orar. În România în septembrie se aplică ora de vară (UTC+3):
$$ T_{legal} = UT + 3^h = 22^h 45^m $$
*(Se acceptă rezultate ușor diferite datorită variabilității modului de a aproxima $\alpha_\odot$ și a fusului adoptat).*

**d)** Fluxul total este suma fluxurilor: $E_{tot} = E_1 + E_2$. Raportul fluxurilor:
$$ \frac{E_2}{E_1} = 10^{0,4(m_1 - m_2)} = 10^{0,4(3,2 - 5,4)} = 10^{-0,88} \approx 0,1318 $$
$$ E_{tot} = E_1(1 + 0,1318) = 1,1318 E_1 $$
Magnitudinea totală:
$$ m_{tot} = m_1 - 2,5 \log\left(\frac{E_{tot}}{E_1}\right) = 3,2 - 2,5 \log(1,1318) \approx 3,2 - 0,135 = 3,065 $$
Magnitudinea aparentă a sistemului este $m \approx 3,07$.

**e)** Rezoluția ochiului uman se calculează cu criteriul lui Rayleigh:
$$ \theta_{min} = 1,22 \frac{\lambda}{d} = 1,22 \frac{550 \cdot 10^{-9}}{3 \cdot 10^{-3}} \approx 2,236 \cdot 10^{-4} \text{ rad} $$
Convertim în secunde de arc:
$$ \theta_{min}^{\prime\prime} = 2,236 \cdot 10^{-4} \times \frac{180^\circ}{\pi} \times 3600 \approx 46'' $$
Deoarece distanța unghiulară a celor două stele ($\theta = 34''$) este mai mică decât limita de rezoluție a ochiului ($\theta_{min} = 46''$), cele două componente **nu se pot vedea distinct** cu ochiul liber.
