---
id: onaa-25-s-p-02
title: Paralaxa geocentrică din două stații
contest: ONAA
year: 2025
round: Seniori
topics: [Distance Ladder, Spherical astronomy]
difficulty: 3
answer: $d \approx 7{,}9\cdot 10^8$ km (baremul dă $4{,}6\cdot 10^8$ km, cu o eroare de calcul)
numericAnswer: 7.93e8
numericUnit: km
---

## Problem

Din două puncte de observare $O_1$ și $O_2$, situate la același meridian terestru, Ana și Ion observă simultan un astru $\sigma$. Ei determină distanțele zenitale din cele două puncte de observare $z_1 = 30^\circ$ și $z_2 = 45^\circ$. Suma paralaxelor geocentrice în raport cu punctele de observare găsite este $p = 2''$. Să se determine distanța de la centrul Terrei până la astru.

## Solution

Fie $d$ distanța de la centrul Pământului la astru. În triunghiul format de centrul Pământului, $O_1$ și astru, cu $p_1$ paralaxa din $O_1$, teorema sinusurilor și aproximația unghiurilor mici ($\sin p \approx p$) dau
$$p_1 = \frac{R_P}{d}\sin z_1,\qquad p_2 = \frac{R_P}{d}\sin z_2.$$

Suma paralaxelor este $p = p_1 + p_2 = \dfrac{R_P}{d}(\sin z_1 + \sin z_2)$, deci
$$d = \frac{R_P}{p}\left(\frac{1}{2} + \frac{\sqrt2}{2}\right).$$

Cu $p = 2'' = \dfrac{2\pi}{3600\cdot 180}$ rad și $R_P = 6370$ km:
$$d \approx \frac{6370\cdot 206265}{2}\cdot 1{,}207\ \text{km} \approx 7{,}9\cdot 10^8\ \text{km}.$$

*Notă:* baremul oficial scrie $4{,}62\cdot 10^8$ km, folosind $0{,}5 + 0{,}205$ în loc de $0{,}5 + 0{,}707$; valoarea de mai sus este cea care rezultă din formula baremului.
