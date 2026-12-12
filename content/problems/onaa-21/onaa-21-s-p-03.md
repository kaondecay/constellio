---
id: onaa-21-s-p-03
title: Strat transparent de gaz interstelar
contest: ONAA
year: 2021
round: Seniori
topics: [Optics and Detectors, Radiation]
difficulty: 4
answer: $d = \dfrac{n}{n - 1}\,l_0\left[1 - \sqrt{\dfrac{1 - k}{1 + k}}\right]$
---

## Problem

(20 puncte)

Fluxul radiației, provenind de la o stea, $S$, considerată sursă punctiformă de lumină, este măsurat cu ajutorul unui detector fotosensibil, $D_1$, situat la distanța $l_0$ față de stea, așa cum indică desenul din figura 1. Între stea și fotodetector se află un strat transparent de gaz interstelar, având fețele plane și paralele, perpendiculare pe dreapta centrelor stelei și detectorului. Indicele de refracție al stratului de gaz interstelar este $n$.

![Fig. 1: steaua S între detectoarele D2 (în vid cosmic) și D1, la distanța l0 de fiecare; între S și D1 se află un strat de gaz de grosime d și indice de refracție n](/problems/onaa-21-s-p-03-strat-gaz.png)

Să se determine grosimea $d$ a stratului de gaz interstelar, dacă indicația fotodetectorului $D_2$, situat la aceeași distanță, $l_0$, față de steaua $S$, este aceeași cu indicația detectorului $D_1$.

Coeficientul de reflexie a luminii, sub incidență normală, la granița gaz interstelar – vid, sau vid – gaz interstelar este $k = \dfrac{(n - 1)^2}{(n + 1)^2}$. Se știe că dacă $q < 1$, atunci
$$1 + q^2 + q^4 + \dots + q^{2n} = \frac{1}{1 - q^2}.$$

## Solution

**Transmisia stratului (5 puncte).** La fiecare față a stratului, o fracțiune $k$ din flux se reflectă. Luând în considerare reflexiile multiple dintre cele două fețe, fluxul transmis este
$$L_2 = L_1(1-k)^2\left(1 + k^2 + k^4 + \dots\right) = L_1\frac{(1-k)^2}{1 - k^2} = L_1\,\frac{1 - k}{1 + k}.$$

**Apropierea aparentă a sursei (5 puncte).** Pentru raze aproape perpendiculare pe strat, refracția prin stratul de grosime $d$ face ca sursa să pară mai apropiată de detector cu
$$\Delta l = \left(1 - \frac{1}{n}\right)d.$$

**Egalitatea indicațiilor (5 puncte).** Detectorul $D_2$, fără strat, măsoară fluxul $\dfrac{L}{4\pi l_0^2}$ ($L$ – luminozitatea stelei). Detectorul $D_1$ măsoară fluxul transmis, $\dfrac{L}{4\pi (l_0 - \Delta l)^2}\cdot\dfrac{1-k}{1+k}$. Din egalitatea indicațiilor:
$$\frac{1}{l_0^2} = \frac{1}{(l_0 - \Delta l)^2}\cdot\frac{1-k}{1+k} \;\Rightarrow\; l_0 - \Delta l = l_0\sqrt{\frac{1-k}{1+k}}.$$

**Rezultat (5 puncte).** Cum $\Delta l = \dfrac{n-1}{n}d$,
$$d = \frac{n}{n-1}\,l_0\left[1 - \sqrt{\frac{1-k}{1+k}}\right].$$
