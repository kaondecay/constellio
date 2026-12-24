---
id: onaa-25-j-p-05
title: Sondă spațială: analiza de date
contest: ONAA
year: 2025
round: Juniori
topics: [Data analysis, Magnitudes, Celestial mechanics]
difficulty: 4
answer: orbita este o elipsă; $a \approx 75{,}02$ UA, $b \approx 64{,}08$ UA, $e \approx 0{,}52$
numericParts: [{"label": {"en": "d) Semi-major axis", "ro": "d) Semiaxa mare"}, "value": 75, "unit": "UA", "tolerance": 0.02}, {"label": {"en": "d) Semi-minor axis", "ro": "d) Semiaxa mică"}, "value": 64.1, "unit": "UA", "tolerance": 0.02}, {"label": {"en": "d) Eccentricity", "ro": "d) Excentricitatea"}, "value": 0.52, "toleranceAbs": 0.015}]
---

## Problem

(35 puncte)

O sondă spațială a fost lansată de pe Pământ acum mult timp și a ajuns să orbiteze o stea de tipul M cu magnitudinea absolută $M_V = 11{,}2$ din împrejurimile Sistemului Solar. Computerul de la bord s-a defectat, iar parametrii orbitei au fost șterși. Tot ce poate trimite sonda acum spre Pământ sunt măsurători ale magnitudinii aparente ale stelei la diferite unghiuri față de o direcție de referință aleasă la întâmplare. Valorile pentru magnitudinea stelei sunt redate în tabelul de mai jos. Folosind datele din tabel și hârtia polară pusă la dispoziție (pe care o veți preda împreună cu rezolvarea), ajutați centrul de control să reconstruiască orbita navei, urmând pașii de mai jos.

a) (12 p) Pentru fiecare magnitudine din tabel, corespunzătoare unui anumit unghi, calculați distanța dintre sondă și stea. Treceți rezultatele într-un tabel. Folosiți unități de măsură adecvate pentru aceste distanțe.

b) (15 p) Reprezentați aceste valori pe hârtia polară pusă la dispoziție și desenați forma orbitei printr-o linie continuă. Alegeți linia îngroșată ca direcție de referință, față de care valoarea unghiurilor din tabel crește în sens trigonometric.

c) (1 p) Cum se numește o astfel de orbită?

d) (7 p) Trasați semiaxa mare și semiaxa mică pe desen, marcându-le clar. Marcați prin litera C centrul orbitei. Determinați valorile numerice pentru semiaxa mare, semiaxa mică și excentricitatea orbitei.

| Unghi | Magnitudine aparentă |
| --- | --- |
| $0^\circ$ | $-10{,}578$ |
| $20^\circ$ | $-10{,}225$ |
| $40^\circ$ | $-10{,}087$ |
| $60^\circ$ | $-10{,}225$ |
| $80^\circ$ | $-10{,}578$ |
| $100^\circ$ | $-11{,}027$ |
| $120^\circ$ | $-11{,}476$ |
| $140^\circ$ | $-11{,}869$ |
| $160^\circ$ | $-12{,}183$ |
| $180^\circ$ | $-12{,}409$ |
| $200^\circ$ | $-12{,}545$ |
| $220^\circ$ | $-12{,}590$ |
| $240^\circ$ | $-12{,}545$ |
| $260^\circ$ | $-12{,}409$ |
| $280^\circ$ | $-12{,}183$ |
| $300^\circ$ | $-11{,}869$ |
| $320^\circ$ | $-11{,}476$ |
| $340^\circ$ | $-11{,}027$ |

## Solution

**a)** Magnitudinea absolută este magnitudinea la $10$ pc, deci
$$m - M_V = -5\lg\frac{10}{d} \ \Rightarrow\ d = 10\cdot 10^{(m - M_V)/5}\ \text{pc}.$$
Pentru $0^\circ$: $d = 0{,}00044096$ pc $= 90{,}95$ UA (parsecii nu sunt unitatea potrivită; se folosesc unitățile astronomice).

| Unghi | $d$ (UA) | Unghi | $d$ (UA) |
| --- | --- | --- | --- |
| $0^\circ$ | 90,95 | $180^\circ$ | 39,14 |
| $20^\circ$ | 107,01 | $200^\circ$ | 36,76 |
| $40^\circ$ | 114,03 | $220^\circ$ | 36,01 |
| $60^\circ$ | 107,01 | $240^\circ$ | 36,76 |
| $80^\circ$ | 90,95 | $260^\circ$ | 39,14 |
| $100^\circ$ | 73,96 | $280^\circ$ | 43,43 |
| $120^\circ$ | 60,15 | $300^\circ$ | 50,19 |
| $140^\circ$ | 50,19 | $320^\circ$ | 60,15 |
| $160^\circ$ | 43,43 | $340^\circ$ | 73,96 |

**b)** Punctele $(\theta, d)$ se reprezintă pe hârtia polară și se unesc cu o linie continuă. Distanța maximă apare la $40^\circ$, cea minimă la $220^\circ$, iar curba este simetrică față de această dreaptă.

**c)** Orbita este o **elipsă**, cu steaua într-unul dintre focare. Centrul elipsei este la jumătatea segmentului dintre cele două vârfuri de pe axa mare.

**d)** Axa mare este dreapta $40^\circ$–$220^\circ$. Din $d_{min} + d_{max} = 2a = 114{,}03 + 36{,}01$:
$$a = \frac{150{,}04}{2} = 75{,}02\ \text{UA}.$$
Din $d_{min} = a(1 - e)$: $e = 1 - \dfrac{36{,}01}{75{,}02} \approx 0{,}52$, iar
$$b = a\sqrt{1 - e^2} \approx 64{,}08\ \text{UA}.$$
