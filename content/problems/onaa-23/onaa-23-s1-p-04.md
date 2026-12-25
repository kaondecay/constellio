---
id: onaa-23-s1-p-04
title: Concentrația stelelor în vecinătatea Sistemului Solar
contest: ONAA
year: 2023
round: Seniori 1
topics: [Galaxies, Magnitudes, Stellar physics]
difficulty: 5
answer: a) $N(m) = 0{,}839\cdot 10^{0{,}6m}$, $N_{1000\,pc} = 5{,}86\cdot 10^8$ stele; b) $\approx 4$; c) $r' \approx 2r$, concentrație subestimată de 8 ori; d) $r \approx 17{,}65$ pc; e) $V \approx 2\cdot 10^{52}$ m³ $\approx 7\cdot 10^2$ pc³ (baremul: $5{,}16\cdot 10^{45}$ m³)
numericParts: [{"label": {"en": "a) Number of stars within 1000 pc", "ro": "a) Numărul de stele până la 1000 pc"}, "value": 5.86e8, "tolerance": 0.02}, {"label": {"en": "b) Ratio $N(m+1)/N(m)$", "ro": "b) Raportul $N(m+1)/N(m)$"}, "value": 3.98, "toleranceAbs": 0.04}, {"label": {"en": "c) Factor by which the concentration is wrong", "ro": "c) De câte ori este greșită concentrația"}, "value": 7.94, "toleranceAbs": 0.1}, {"label": {"en": "d) Distance for $m = 6$", "ro": "d) Distanța pentru $m = 6$"}, "value": 17.65, "unit": "pc", "toleranceAbs": 0.1}, {"label": {"en": "d) Opacity of the medium", "ro": "d) Opacitatea mediului"}, "value": 0.00138, "unit": "\\text{pc}^{-1}", "tolerance": 0.03}, {"label": {"en": "e) Volume that contains $1\\,M_\\odot$ of particles, with the opacity of d)", "ro": "e) Volumul în care particulele au masa $M_S$, cu opacitatea de la d)"}, "value": 2.06e52, "unit": "\\text{m}^3", "tolerance": 0.05}]
---

## Problem

(10 puncte)

În imediata vecinătate a Sistemului Solar, densitatea/concentrația stelelor este de aproximativ $0{,}14\ \text{pc}^{-3}$ și o putem considera constantă pe toate direcțiile, până la 1000 pc distanță de Soare. Pentru simplitate, vom presupune că toate stelele din vecinătatea noastră sunt identice cu Soarele, având magnitudinea absolută $M = 4{,}74$. Se cunoaște că $1\ \text{pc} = 3{,}086\cdot 10^{16}$ m. Să se afle:

a) (2 puncte) relația care exprimă numărul $N(m)$ de stele până la magnitudinea aparentă $m$ în funcție de magnitudinea aparentă $m$, în lipsa oricărei extincții și numărul de stele din sfera cu raza de 1000 pc care ne înconjoară.

b) (1 punct) raportul $N(m+1)/N(m)$.

c) (2 puncte) de câte ori vom supraestima/subestima concentrația stelelor situate față de noi până la distanța $r$, pe care le vedem până la magnitudinea aparentă $m$, dacă ar exista o extincție a stelelor datorată unui nor sferic subtire dar dens, care înconjoară Sistemul Solar în imediata lui vecinătate și produce o extincție de 1,5 magnitudini, în ipoteza că nu există extincție în restul mediului interstelar.

d) (2 puncte) la ce distanță, magnitudinea aparentă a Soarelui este $m = 6$, respectiv care este opacitatea mediului interstelar, dacă extincția ar fi de 1,5 mag/kpc (la acest subpunct mediul interstelar este omogen, inclusiv în vecinătatea Soarelui).

e) (3 puncte) în ce volum din mediul interstelar, masa particulelor care produc extincția este egală cu masa Soarelui $M_S = 2\cdot 10^{30}$ kg, în condițiile de la subpunctul d). Se consideră că particulele sunt identice, sferice cu diametrul $d = 1{,}12\ \mu\text{m}$ și au o densitate de $2900\ \text{kg/m}^3$.

## Solution

**a)** Din modulul distanței: $m - M = 5\lg r - 5 \Rightarrow r = 10^{(m - M + 5)/5} = C\cdot 10^{0{,}2m}$, cu $C$ constantă. Numărul de stele din sfera de rază $r$, cu concentrația $n$:
$$N = n\cdot\frac{4\pi r^3}{3} = C_1\cdot 10^{0{,}6m}.$$
Cu $n = 0{,}14\ \text{pc}^{-3}$ și $M = 4{,}74$: $N(m) = 0{,}839\cdot 10^{0{,}6m}$. Pentru $r = 1000$ pc: $N_{1000\,pc} = 0{,}14\cdot\dfrac{4\pi}{3}\cdot 10^9 = 5{,}86\cdot 10^8$ stele.

**b)** $\dfrac{N(m+1)}{N(m)} = \dfrac{C_1\cdot 10^{0{,}6(m+1)}}{C_1\cdot 10^{0{,}6m}} = 10^{0{,}6} = 3{,}98 \cong 4$.

**c)** Cu extincția $A = 1{,}5$ mag, steaua de magnitudine $m$ se vede ca o stea de magnitudine $m + A$:
$$r' = C\cdot 10^{0{,}2(m+A)} \Rightarrow r' = r\cdot 10^{0{,}2A} = r\cdot 10^{0{,}3} \cong 2r.$$
Distanța calculată pentru steaua de magnitudine $m$ cu extincție este deci de două ori mai mare decât cea reală. Fără a ține cont de extincție, același număr de stele, până la magnitudinea aparentă $m$, l-am considera într-un volum de opt ori mai mare față de volumul real ocupat de stele: concentrația stelelor este **subestimată de opt ori**.

**d)** $m - M = 5\lg r - 5 + A(r)$, cu $A(r) = 0{,}0015\,r$ (în pc). Pentru $m = 6$, $M = 4{,}74$: $5\lg r + 0{,}0015\,r = 6{,}26$, care se rezolvă prin iterații: $r \approx 17{,}65$ pc.

Opacitatea: $E(r) = E_0(r)e^{-\tau}$, $\tau = \alpha r$; extincția în magnitudini $A(r) = -2{,}5\lg\dfrac{E}{E_0} = 1{,}086\,\alpha r$, deci
$$\alpha = \frac{1{,}5}{1{,}086\cdot 1000\ \text{pc}} = 1{,}38\cdot 10^{-3}\ \text{pc}^{-1}.$$

**e)** Prin particule sferice de secțiune $\sigma = \pi d^2/4 = 9{,}85\cdot 10^{-13}$ m² și concentrație $n_p$ (în $\text{m}^{-3}$), $\alpha = n_p\sigma$ (secțiunea optică se consideră egală cu cea geometrică). Rezultă
$$n_p = \frac{\alpha}{\sigma} = \frac{1{,}38\cdot 10^{-3}/(3{,}086\cdot 10^{16})}{9{,}85\cdot 10^{-13}} \approx 4{,}5\cdot 10^{-8}\ \text{m}^{-3}.$$
Masa unei particule sferice: $m_p = \rho\,\dfrac{\pi d^3}{6} \approx 2{,}1\cdot 10^{-15}$ kg. Volumul în care masa particulelor este $M_S$:
$$V = \frac{M_S}{m_p n_p} \approx \frac{2\cdot 10^{30}}{2{,}1\cdot 10^{-15}\cdot 4{,}5\cdot 10^{-8}} \approx 2\cdot 10^{52}\ \text{m}^3 \approx 7\cdot 10^2\ \text{pc}^3.$$
**Notă:** enunțul original trimite la „condițiile de la subpunctul c)”, dar calculul are nevoie de opacitatea mediului omogen de la d) ($1{,}5$ mag/kpc, folosită și în barem); trimiterea a fost corectată. Baremul obține $n_p = 1{,}34\cdot 10^{-7}\ \text{m}^{-3}$ și $V = 5{,}16\cdot 10^{45}\ \text{m}^3 = 1{,}76\cdot 10^{-4}\ \text{pc}^3$, folosind pentru masa particulei $m_p = \rho\pi d^2/4$, care nu are dimensiunile unei mase, și o relație pentru $A$ care diferă de cea de mai sus. Căsuța de răspuns verifică valoarea recalculată din datele problemei.
