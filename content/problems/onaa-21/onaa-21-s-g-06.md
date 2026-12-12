---
id: onaa-21-s-g-06
title: Sateliți pe aceeași orbită
contest: ONAA
year: 2021
round: Seniori
topics: [Celestial mechanics]
difficulty: 4
answer: d
---

## Problem

Doi sateliți evoluează pe o aceeași orbită eliptică, la foarte mică distanță (în comparație cu raza Pământului, $R_0$) unul față de celălalt. Această distanță se schimbă periodic (cu perioada $T$) de la valoarea $L_1$ la valoarea $L_2$, valori ce corespund unor poziții simetrice ale celor doi sateliți față de axa mare a elipsei, așa cum indică desenul din figura 1.

Distanțele dintre sateliți fiind foarte mici, cele două sectoare de elipsă pot fi aproximate cu două sectoare triunghiulare.

![Fig. 1: orbita eliptică cu Pământul în focarul P, perechea de sateliți S1', S2' la distanța L1 în apropierea apogeului și perechea S1'', S2'' la distanța L2 în apropierea perigeului](/problems/onaa-21-s-g-06-sateliti.png)

Distanțele minimă, $r_{\min}$, și respectiv maximă, $r_{\max}$, de la centrul Pământului până la segmentul care reprezintă distanța dintre cei doi sateliți, sunt date de expresiile:

a) $r_{\min} = \dfrac{L_2}{L_1 + L_2}\sqrt[3]{\dfrac{2T^2R_0^2g_0}{\pi^2}}$; $\; r_{\max} = \dfrac{L_1}{L_1 + L_2}\sqrt[3]{\dfrac{2T^2R_0^2g_0}{\pi^2}}$
b) $r_{\min} = \dfrac{L_1}{L_1 + L_2}\sqrt[3]{\dfrac{T^2R_0^2g_0}{\pi^2}}$; $\; r_{\max} = \dfrac{L_2}{L_1 + L_2}\sqrt[3]{\dfrac{T^2R_0^2g_0}{\pi^2}}$
c) $r_{\min} = \dfrac{L_1}{L_1 + L_2}\sqrt[3]{\dfrac{T^2R_0^2g_0}{2\pi^2}}$; $\; r_{\max} = \dfrac{L_2}{L_1 + L_2}\sqrt[3]{\dfrac{T^2R_0^2g_0}{2\pi^2}}$
d) $r_{\min} = \dfrac{L_1}{L_1 + L_2}\sqrt[3]{\dfrac{2T^2R_0^2g_0}{\pi^2}}$; $\; r_{\max} = \dfrac{L_2}{L_1 + L_2}\sqrt[3]{\dfrac{2T^2R_0^2g_0}{\pi^2}}$

Se cunoaște accelerația gravitațională la sol, $g_0$.

## Solution

Cei doi sateliți au aceeași perioadă $T$, deci aceeași semiaxă mare $a$: din $T^2 = \dfrac{4\pi^2 a^3}{KM}$ și $KM = g_0R_0^2$,
$$a = \sqrt[3]{\frac{g_0R_0^2T^2}{4\pi^2}}, \qquad r_{\min} + r_{\max} = 2a = \sqrt[3]{\frac{2g_0R_0^2T^2}{\pi^2}}.$$
Între cele două poziții simetrice, sateliții parcurg același interval de timp, deci cele două sectoare triunghiulare au aceeași arie (legea a doua a lui Kepler): $\dfrac{1}{2}L_1 r_{\max} = \dfrac{1}{2}L_2 r_{\min}$, adică $\dfrac{r_{\min}}{r_{\max}} = \dfrac{L_1}{L_2}$. Rezolvând sistemul:
$$r_{\min} = \frac{L_1}{L_1 + L_2}\sqrt[3]{\frac{2T^2R_0^2g_0}{\pi^2}}, \qquad r_{\max} = \frac{L_2}{L_1 + L_2}\sqrt[3]{\frac{2T^2R_0^2g_0}{\pi^2}}.$$

Răspuns corect: **d**.
