---
id: onaa-26-s-p-06
title: Sistemul ONA-2026-BLG-0414
contest: ONAA
year: 2026
round: Seniori
topics: [Stellar physics, Exoplanets, Planetary science]
difficulty: 5
answer: a) $p_c \approx 1{,}13\cdot 10^{23}$ N/m$^2$, de $\approx 4{,}22\cdot 10^8$ ori mai mare decât în Soare; b) $P \approx 1{,}6\cdot 10^{22}$ N/m$^2$ (nerelativist), $\approx 4{,}6\cdot 10^{22}$ N/m$^2$ (relativist; baremul: $2{,}87\cdot 10^{23}$ N/m$^2$); c) orbita este stabilă, dar $T \in [116;\,128]$ K, deci planeta nu este în zona de habitabilitate
numericParts: [{"label": {"en": "a) Central pressure, for a star of uniform density", "ro": "a) Presiunea din centru, pentru o stea omogenă"}, "value": 1.13e23, "unit": "N/m^2", "tolerance": 0.03}, {"label": {"en": "a) Ratio to the central pressure of the Sun, with the same model", "ro": "a) Raportul față de presiunea din centrul Soarelui, cu același model"}, "value": 4.22e8, "tolerance": 0.04}, {"label": {"en": "b) Electron pressure, non-relativistic case", "ro": "b) Presiunea electronilor, cazul nerelativist"}, "value": 1.6e22, "unit": "N/m^2", "range": [1.5e22, 3.25e22]}, {"label": {"en": "b) Electron pressure, relativistic case", "ro": "b) Presiunea electronilor, cazul relativist"}, "value": 4.57e22, "unit": "N/m^2", "range": [2.9e22, 4.8e22]}]
---

## Problem

Sistemul ONA-2026-BLG-0414 conține o pitică albă cu masa $M = 1{,}1\,M_\odot$, luminozitatea $L = 0{,}01\,L_\odot$ și raza $R = 0{,}8\,R_\oplus$ în jurul căreia orbitează o exoplanetă ONA-2026-BLG-0414 b de tip teluric cu masa $m = 1{,}9\,m_\oplus$ și aceeași densitate ca Pământul.

a) [3 p] Considerând că pitica albă se află în echilibru hidrostatic, determinați presiunea internă din centrul său și comparați această presiune cu cea din centrul Soarelui.

b) [4 p] Având un diametru comparabil cu al Pământului, dar o masă comparabilă cu a Soarelui, a fost dificil să se înțeleagă stabilitatea piticelor albe, care ar fi trebuit să colapseze gravitațional. Calculați presiunea internă a piticei albe, considerând că aceasta este determinată de electronii aflați într-o stare specială (electroni complet degenerați) care formează un gaz ideal având densitatea volumică $n_e = \dfrac{\rho}{2m_p}$, unde $\rho$ este densitatea piticei albe, iar $m_p$ masa protonului. Comparați rezultatul obținut cu cel calculat la punctul a.

c) [3 p] Verificați dacă exoplaneta care orbitează în jurul piticei albe având semiaxa mare $a = 0{,}5$ UA, excentricitatea $e = 0{,}1$, albedoul $\alpha = 0{,}1$ și o mișcare de rotație proprie rapidă se află în zona de habitabilitate (în sens larg, zona în care forțele mareice exercitate de pitica albă nu dezintegrează planeta, respectiv este posibilă existența apei sub formă lichidă la suprafața planetei).

Se cunosc: constanta atracției universale $k = 6{,}67\cdot 10^{-11}\ \text{N m}^2/\text{kg}^2$, $1\ \text{UA} = 150\,000\,000$ km, densitatea exoplanetei $\rho_{ex} = 5{,}5\ \text{g/cm}^3$, constanta Planck $h = 6{,}626\cdot 10^{-34}$ J s, masa de repaus a electronului $m_e = 9{,}1\cdot 10^{-31}$ kg, masa protonului $m_p = 1{,}67\cdot 10^{-27}$ kg, masa Soarelui $M_\odot = 1{,}99\cdot 10^{30}$ kg, raza Pământului $R_\oplus = 6370$ km, temperatura la suprafața Soarelui $T_\odot = 5800$ K, raza Soarelui $R_\odot = 696\,340$ km.

## Solution

**a)** Echilibrul hidrostatic: $\dfrac{dp}{dr} = -\rho(r)\,k\dfrac{m(r)}{r^2}$. Pentru o stea omogenă, cu presiunea nulă la $r = R$, presiunea centrală este $p_c = \dfrac{\rho k M}{R}$, iar cu $\rho = \dfrac{3M}{4\pi R^3}$:
$$p_c = \frac{3kM^2}{4\pi R^4} \approx 1{,}13\cdot 10^{23}\ \text{N/m}^2.$$
Raportul față de presiunea din centrul Soarelui este $p_c/p_{c,\odot} \approx 4{,}22\cdot 10^8$.

**b)** Din principiul de nedeterminare, $\Delta p_x\,\Delta x \geq \hbar$ pe fiecare direcție. Un electron ocupă un cub de volum $(\Delta x)^3$, deci $n_e = \dfrac{1}{(\Delta x)^3}$, iar $p = \sqrt3\,\Delta p_x \geq \sqrt3\,\hbar\sqrt[3]{n_e}$. Presiunea gazului ideal electronic este $P = \dfrac13 n_e m_e\overline{v^2}$.

*Cazul nerelativist:* $P = \dfrac23 n_e\dfrac{p^2}{2m_e}$, de unde
$$P = \frac{\hbar^2}{m_e}\left(\frac{\rho}{2m_p}\right)^{5/3} \approx 1{,}6\cdot 10^{22}\ \text{N/m}^2.$$
*Cazul relativist* ($p \approx E_c/c$): $P = \dfrac23 n_e p c$, de unde
$$P = \frac{2c\hbar}{\sqrt3}\left(\frac{\rho}{2m_p}\right)^{4/3} \approx 4{,}57\cdot 10^{22}\ \text{N/m}^2.$$

**Notă:** Baremul scrie $2{,}87\cdot 10^{23}$ N/m$^2$, valoare obținută cu $h$ în loc de $\hbar$ (de $2\pi$ ori mai mare); formula din barem, cu $\hbar$, dă $4{,}57\cdot 10^{22}$ N/m$^2$.

Valoarea relativistă este de aproximativ $2{,}5$ ori mai mică decât presiunea hidrostatică estimată la a). La precizia acestor estimări, cele două sunt comparabile: presiunea electronilor degenerați poate echilibra gravitația.

**c)** Orbita este stabilă dacă se află în afara razei Roche, $r_R = 2{,}44R_p\left(\dfrac{M}{m}\right)^{1/3} \approx 5{,}35\cdot 10^6$ km. Distanța minimă față de pitica albă este $r_{min} = a(1-e) = 0{,}45$ UA $> r_R$, deci orbita exoplanetei este stabilă.

Temperatura efectivă a piticei albe: $T = T_\odot\left(\dfrac{R_\odot}{R}\right)^{1/2}\left(\dfrac{L}{L_\odot}\right)^{1/4} \approx 21440$ K. Pentru o planetă cu rotație rapidă, temperaturile extreme la suprafață sunt
$$T_{min} = T(1-\alpha)^{1/4}\sqrt{\frac{R}{2r_{max}}} \approx 116\ \text{K},\qquad T_{max} = T(1-\alpha)^{1/4}\sqrt{\frac{R}{2r_{min}}} \approx 128\ \text{K},$$
cu $r_{max} = a(1+e) = 0{,}55$ UA. Întregul interval de temperatură nu permite apă lichidă la suprafață, deci planeta **nu** se află în zona de habitabilitate, chiar dacă orbita este stabilă.
