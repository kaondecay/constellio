---
id: ojaa-20-s1-p-02
title: Studiul unui sistem stelar binar
contest: OJAA
year: 2020
round: Seniori 1
topics: [Binaries and Variables, Celestial mechanics, Photometry]
difficulty: 4
answer: a) L = mM v_{12}^2 \sqrt{\frac{a^3}{k(m+M)^3}}, E = mM \left[ \frac{v_{12}^2}{2(m+M)} - \frac{k}{a} \right], b) m = \frac{4\pi^2 a^3}{k T^2 (n+1)}, M = \frac{4\pi^2 a^3 n}{k T^2 (n+1)}, c) \frac{T_{max}}{T_{min}} = 1,153
numericParts: [{"label": {"en": "c) $T_{max}/T_{min}$ (the larger star is the brighter one)", "ro": "c) $T_{max}/T_{min}$ (steaua mai mare este și cea mai strălucitoare)"}, "value": 1.153, "tolerance": 0.05}]
---

## Problem

Un sistem stelar binar evoluează în jurul centrului de masă CM, pe orbite circulare. Presupunem cunoscute: distanța $a$ dintre elementele sistemului stelar binar; masele sistemului binar $M > m$; viteza relativă a unei stele față de cealaltă $v_{12}$; constanta atracției gravitaționale $k$.

a) exprimați momentul cinetic și energia totală a sistemului stelar binar, în funcție de elementele specificate.
b) determinați masele componentelor sistemului binar $m$ și $M$, presupunând că între vitezele maxime radiale ale stelelor sistemului stelar binar, există relația $v_1=nv_2$. Se presupun cunoscute: distanța dintre stele $a$; perioada orbitei circulare de rotație $T$; constanta atracției universale $k$.
c) dacă diferența magnitudinilor celor două stele este $\Delta m=1,5^\text{m}$, iar între razele stelelor ar exista relația $R=1,5r$, care ar fi raportul temperaturilor celor două stele $T_{max}/T_{min}$?

## Solution

**a) Momentul cinetic și energia totală:**
Pornim de la forța centripetă și legea gravitației, respectiv echilibrul centrului de masă:
$$ F = k\frac{mM}{a^2} \quad \text{și} \quad m v_1 - M v_2 = 0 $$
Viteza relativă este $v_{12} = v_1 + v_2$, așadar obținem vitezele individuale:
$$ v_1 = \frac{M v_{12}}{m+M}, \quad v_2 = \frac{m v_{12}}{m+M} $$
Momentul cinetic este $L = \frac{mv_1^2}{\omega} + \frac{Mv_2^2}{\omega}$. Substituind $v_1$ și $v_2$:
$$ L = \frac{mM}{\omega} \frac{v_{12}^2}{m+M} $$
Cu $\omega^2 = \frac{k(m+M)}{a^3}$, expresia se definitivează ca:
$$ L = mM v_{12}^2 \sqrt{\frac{a^3}{k(m+M)^3}} $$
Energia totală a sistemului este suma dintre energiile cinetice și potențială:
$$ E = \frac{mv_1^2}{2} + \frac{Mv_2^2}{2} - k\frac{mM}{a} $$
Substituind din nou vitezele, forma finală devine:
$$ E = mM \left[ \frac{v_{12}^2}{2(m+M)} - \frac{k}{a} \right] $$

**b) Masele componentelor sistemului binar:**
Relația vitezelor $v_1 = n v_2$ aplicată conservării impulsului dă raportul maselor:
$$ m v_1 - M v_2 = 0 \implies M = m \frac{v_1}{v_2} = m \cdot n $$
Legea a III-a a lui Kepler leagă perioada și masele sistemului:
$$ \frac{T^2}{a^3} = \frac{4\pi^2}{k(m+M)} \implies m+M = \frac{4\pi^2 a^3}{kT^2} $$
Substituim $M$:
$$ m(n+1) = \frac{4\pi^2 a^3}{kT^2} \implies m = \frac{4\pi^2 a^3}{kT^2 (n+1)} $$
$$ M = \frac{4\pi^2 a^3 n}{kT^2 (n+1)} $$

**c) Raportul temperaturilor stelelor:**
Legea Stefan-Boltzmann ne dă luminozitățile:
$$ L_{max} = 4\pi R^2 \sigma T_{max}^4 \quad \text{și} \quad L_{min} = 4\pi r^2 \sigma T_{min}^4 $$
Formula lui Pogson leagă diferența de magnitudine de logaritmul fluxurilor:
$$ \log_{10} \frac{L_{min}}{L_{max}} = -0,4 \Delta m = -0,4(1,5) = -0,6 $$
Înlocuim raportul razelor, $R = 1,5r$:
$$ \log_{10} \left[ \left(\frac{r}{1,5r}\right)^2 \left(\frac{T_{min}}{T_{max}}\right)^4 \right] = -0,6 $$
Apoi separăm logaritmii:
$$ 2 \log_{10}\left(\frac{1}{1,5}\right) + 4 \log_{10}\left(\frac{T_{min}}{T_{max}}\right) = -0,6 $$
$$ 4 \log_{10}\left(\frac{T_{min}}{T_{max}}\right) = -0,6 - 2(-0,176) = -0,2478 $$
$$ \frac{T_{max}}{T_{min}} = 10^{\frac{0,2478}{4}} = 1,153 $$
