---
id: ojaa-16-s-p-03
title: Distribuția stelelor după magnitudine
contest: OJAA
year: 2016
round: Seniori
topics: [Data analysis, Photometry]
difficulty: 4
answer: a) 3,9 b) 2,5
numericParts: [{"label": "a) $k = N_{m+1} / N_m$", "value": 3.98, "range": [3.85, 4.05]}, {"label": "b) $k = N_{m+1} / N_m$", "value": 2.51, "toleranceAbs": 0.05}]
---

## Problem

Presupunem că toate stelele vizibile de pe Pământ au aceeași luminozitate. Determinați procentul k (raportul) al stelelor care au magnitudinea mai mică sau egală cu $m+1$ din numărul stelelor care au magnitudinea $m$ care pot fi văzute pe cer în condiții ideale de observație, în următoarele două situații:
a. Stelele sunt distribuite aleatoriu în spațiu;
b. Toate stelele vizibile se găsesc într-un strat plan, de grosime $h$ în care se află și observatorul.

În tabel este dat numărul total $N$ de stele cu magnitudinea mai mică sau egală cu o anumită valoare dată $m$. Analizați datele din tabel și justificați prin calcul care model de distribuție a stelelor, din cele analizate mai sus, corespunde datelor experimentale. Explicați rezultatele analizei făcute.

$$
\begin{array}{|c|r||c|r|}
\hline
m & N & m & N \\ \hline
0 & 3 & 8 & 46240 \\ \hline
1 & 11 & 9 & 139300 \\ \hline
2 & 39 & 10 & 380200 \\ \hline
3 & 133 & 11 & 1026000 \\ \hline
4 & 446 & 12 & 2588000 \\ \hline
5 & 1466 & 13 & 5894000 \\ \hline
6 & 4732 & 14 & 13120000 \\ \hline
7 & 15000 &  &  \\ \hline
\end{array}
$$

Notă: în subiectul original valoarea pentru $m = 14$ este tipărită $1312000$ (lipsește un zero); baremul folosește $13120000$.

## Solution

Fie $r$ raza volumului de observație pentru stelele până la magnitudinea $m$, și $r_1$ raza pentru stelele până la $m+1$. Raportul iluminărilor (fluxurilor) celor două praguri de magnitudine este $\frac{E}{E_1} = 100^{1/5} \approx 2,512$.
Cum fluxul variază invers proporțional cu pătratul distanței, avem $\frac{E}{E_1} = \left(\frac{r_1}{r}\right)^2 = 2,512 \implies \frac{r_1}{r} \approx 1,58$.

**a. Cazul distribuției sferice (aleatorii în spațiu):**
Numărul de stele este proporțional cu volumul sferei:
$$ k = \frac{N_{m+1}}{N_m} = \frac{\frac{4\pi r_1^3}{3}}{\frac{4\pi r^3}{3}} = \left(\frac{r_1}{r}\right)^3 $$
Obținem $k_1 = (\sqrt{2,512})^3 \approx 3,9$.

**b. Cazul distribuției plane (strat de grosime h):**
Numărul de stele este proporțional cu volumul cilindrului (baza circulară):
$$ k = \frac{N_{m+1}}{N_m} = \frac{\pi r_1^2 h}{\pi r^2 h} = \left(\frac{r_1}{r}\right)^2 $$
Obținem $k_2 = 2,512 \approx 2,5$.

**Analiza datelor:**
Calculând rapoartele din setul de date empirice, observăm că pentru stele cu magnitudini mici (stele strălucitoare, relativ apropiate, până la magnitudinea $\approx 7$), valoarea calculată a raportului $k$ se situează în jurul valorii $3,9$, sugerând o distribuție tridimensională sferică locală. Pe măsură ce analizăm magnitudini mai mari (stele mai slabe și mai îndepărtate, ex. în vecinătatea $12-14$), valoarea lui $k$ scade asimptotic spre $2,5$, confirmând că la o scară mare, simetria distribuției stelelor în Calea Lactee este una de tip cilindric/strat plan.
