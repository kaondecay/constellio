---
id: onaa-22-s2-g-02
title: Satelitul lui Sirius
contest: ONAA
year: 2022
round: Seniori 2
topics: [Binaries and Variables, Celestial mechanics]
difficulty: 5
answer: d
---

## Problem

În anul 1844 matematicianul și astronomul Bessel a descoperit că în realitate mișcarea lui Sirius este aproximativ sinusoidală. Deviația maximă de la traiectorie este $\alpha = 2{,}3''$, așa cum indică desenul din figura 1, iar perioada acestei mișcări este $T = 50$ ani. Bessel presupune (ipoteză confirmată prin observații directe 18 ani mai târziu) că deviațiile lui Sirius de la traiectorie sunt datorate prezenței unui satelit (o mică stea).

![Fig. 1: orbitele circulare ale stelelor Sirius A și B în planul perpendicular pe direcția de observare, și orbita Pământului (P, S) văzută de pe Sirius sub unghiul beta; unghiul alfa este deviația maximă a lui Sirius A](/problems/onaa-22-s2-g-02-sirius.png)

Se știe că raza orbitei Pământului se vede de pe Sirius A sub unghiul $\beta = 0{,}376''$. Presupunem că orbitele stelelor sunt circulare, în timp ce planul orbitelor este perpendicular pe direcția de la Pământ la sistemul stelar Sirius. Perioada rotației Pământului în jurul Soarelui este $T_0 = 1$ an. Masa stelei mari (Sirius A) este $M = 2{,}3M_S$.

În aceste condiții ecuația (cu coeficienți numerici), din a cărei rezolvare se poate determina raportul dintre masa $m$ a satelitului (Sirius B) și masa $M_S$ a Soarelui, $\mu = \dfrac{m}{M_S}$, este:

a) $11\mu^3 - \mu^2 - 4{,}6\mu + 5{,}29 = 0$; b) $11\mu^3 - \mu^2 + 4{,}6\mu - 5{,}29 = 0$;
c) $11\mu^3 + \mu^2 - 4{,}6\mu - 5{,}29 = 0$; d) $11\mu^3 - \mu^2 - 4{,}6\mu - 5{,}29 = 0$.

## Solution

Raportul $\alpha/\beta$ dă raza orbitei lui Sirius A în jurul centrului de masă, în unități astronomice: $a_A = \dfrac{\alpha}{\beta}\,\mathrm{ua} = \dfrac{2{,}3}{0{,}376}\,\mathrm{ua} \approx 6{,}12$ ua. Semiaxa orbitei relative este $a = a_A\dfrac{M + m}{m}$, iar legea a treia a lui Kepler (în ani, ua și mase solare) dă $(M + m) = \dfrac{a^3}{T^2}$. Eliminând $a$:
$$m^3T^2 = a_A^3(M + m)^2 .$$
Cu $m = \mu M_S$, $M = 2{,}3M_S$, $T = 50$ ani, $a_A^3 \approx 229$: $2500\mu^3 \approx 229(2{,}3 + \mu)^2$, adică, după simplificare, $11\mu^3 - \mu^2 - 4{,}6\mu - 5{,}29 \approx 0$.

Răspuns corect: **d**.
