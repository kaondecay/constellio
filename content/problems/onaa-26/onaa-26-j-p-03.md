---
id: onaa-26-j-p-03
title: Analiza a două Cefeide
contest: ONAA
year: 2026
round: Juniori
topics: [Binaries and Variables, Magnitudes, Distance Ladder]
difficulty: 4
answer: a) $P_A = 15$ zile; b) $m_A \approx 26{,}73$; d) $P_B = 10$ zile; e) $m_B = 24{,}23$; f) $M_A \approx -4{,}78$, $M_B \approx -4{,}26$; g) $a \approx -2{,}90$, $b \approx -1{,}36$
numericParts: [{"label": {"en": "a) Period $P_A$", "ro": "a) Perioada $P_A$"}, "value": 15, "unit": "zile", "toleranceAbs": 0.5}, {"label": {"en": "b) Mean magnitude of Cepheid A", "ro": "b) Magnitudinea medie a Cefeidei A"}, "value": 26.73, "unit": "mag", "toleranceAbs": 0.04}, {"label": {"en": "d) Period $P_B$", "ro": "d) Perioada $P_B$"}, "value": 10, "unit": "zile", "toleranceAbs": 0.2}, {"label": {"en": "e) Mean magnitude of Cepheid B", "ro": "e) Magnitudinea medie a Cefeidei B"}, "value": 24.23, "unit": "mag", "toleranceAbs": 0.02}, {"label": {"en": "f) Mean absolute magnitude $M_A$", "ro": "f) Magnitudinea absolută medie $M_A$"}, "value": -4.78, "unit": "mag", "toleranceAbs": 0.05}, {"label": {"en": "f) Mean absolute magnitude $M_B$", "ro": "f) Magnitudinea absolută medie $M_B$"}, "value": -4.265, "unit": "mag", "toleranceAbs": 0.03}, {"label": {"en": "g) Coefficient $a$", "ro": "g) Coeficientul $a$"}, "value": -2.9, "range": [-3.13, -2.67]}, {"label": {"en": "g) Coefficient $b$", "ro": "g) Coeficientul $b$"}, "value": -1.367, "range": [-1.6, -1.13]}]
---

## Problem

Cefeidele sunt stele variabile, a căror luminozitate și magnitudine se schimbă periodic. În graficul de mai jos se dă curba de lumină a unei Cefeide (magnitudinea aparentă vizuală vs. timp), pe care o vom numi Cefeida A.

![Figura 1: curba de lumină a Cefeidei A (magnitudinea aparentă între circa 26,4 și 27,1 în 45 de zile)](/problems/onaa-26-j-p-03-cefeida-a.png)

a) [1,5 p] Determinați din grafic perioada de variabilitate a Cefeidei A.

b) [1,5 p] Care este magnitudinea aparentă vizuală medie a Cefeidei A? *Indiciu:* calculați magnitudinea aparentă vizuală medie ca suma dintre magnitudinea aparentă vizuală maximă și magnitudinea aparentă vizuală minimă, împărțită la 2.

Pentru o a doua cefeidă, numită mai departe Cefeida B, se dă tabelul de mai jos, unde sunt trecute valorile curbei magnitudinii aparente vizuale ca funcție de timp.

| Timp (zile) | Magnitudine aparentă |
| --- | --- |
| 0 | 24,00 |
| 1 | 24,18 |
| 2 | 24,36 |
| 3 | 24,52 |
| 4 | 24,63 |
| 5 | 24,61 |
| 6 | 24,45 |
| 7 | 24,17 |
| 8 | 23,90 |
| 9 | 23,83 |
| 10 | 24,00 |
| 11 | 24,18 |
| 12 | 24,36 |
| 13 | 24,52 |
| 14 | 24,63 |
| 15 | 24,61 |
| 16 | 24,45 |
| 17 | 24,17 |
| 18 | 23,90 |
| 19 | 23,83 |
| 20 | 24,00 |
| 21 | 24,18 |
| 22 | 24,36 |
| 23 | 24,52 |
| 24 | 24,63 |
| 25 | 24,61 |
| 26 | 24,45 |
| 27 | 24,17 |
| 28 | 23,90 |
| 29 | 23,83 |

c) [9 p] Realizați graficul curbei de lumină pentru Cefeida B, pe hârtia milimetrică pusă la dispoziție (magnitudinea aparentă vizuală vs. timp). Această foaie va fi predată împreună cu rezolvarea.

d) [1,5 p] Care este perioada de variabilitate a Cefeidei B?

e) [1,5 p] Care este magnitudinea aparentă vizuală medie a Cefeidei B?

Pentru stele variabile de tip Cefeide, există o relație între magnitudinea absolută vizuală medie $M_{Vmedie}$ a stelei și perioada de variabilitate $P$ exprimată în zile:
$$M_{Vmedie} = a \times \log_{10}(P) + b$$
Această relație a fost descoperită de Henrietta Swan Leavitt în anii 1910–1920 la Universitatea Harvard. Știind că Cefeida A se află la distanța de 20 Mpc față de Pământ și Cefeida B se află la distanța de 5 Mpc față de Pământ, determinați:

f) [2,5 p] Magnitudinile vizuale absolute medii pentru cele două Cefeide.

g) [2,5 p] Valorile coeficienților $a$ și $b$ din relația de mai sus.

## Solution

**a)** Distanța dintre două maxime (sau două minime) consecutive din grafic dă $P_A = 15$ zile.

**b)** Din grafic: $m_{max,A}$ (cea mai slabă) $= 27{,}1$ și $m_{min,A}$ (cea mai strălucitoare) $= 26{,}36$. Media:
$$\bar m_A = \frac{27{,}1 + 26{,}36}{2} = 26{,}73\ (\text{marjă } \pm 0{,}03).$$

**c)** Graficul se trasează cu punctele din tabel (timp pe axa orizontală, magnitudinea pe axa verticală, orientată cu valorile mari în jos sau în sus; ambele variante sunt acceptate), unite printr-o linie continuă.

**d)** Distanța dintre două maxime consecutive (de exemplu zilele 9 și 19) dă $P_B = 10$ zile.

**e)** Din tabel: $24{,}63$ și $23{,}83$, deci
$$\bar m_B = \frac{24{,}63 + 23{,}83}{2} = 24{,}23.$$

**f)** Din $M - m = -5\lg\dfrac{d}{10\ \text{pc}}$:
$$M_A = 26{,}73 - 5\lg\frac{20\cdot 10^6}{10} \approx -4{,}78,\qquad M_B = 24{,}23 - 5\lg\frac{5\cdot 10^6}{10} \approx -4{,}26.$$

**g)** Scăzând cele două ecuații $M = a\lg P + b$:
$$a = \frac{M_A - M_B}{\lg P_A - \lg P_B} = \frac{-4{,}775 + 4{,}265}{\lg 15 - \lg 10} \approx -2{,}90,\qquad b = M_A - a\lg P_A \approx -1{,}36.$$
