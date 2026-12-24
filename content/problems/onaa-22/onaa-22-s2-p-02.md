---
id: onaa-22-s2-p-02
title: Sateliți geostaționari
contest: ONAA
year: 2022
round: Seniori 2
topics: [Celestial mechanics]
difficulty: 4
answer: a) $h_0 \approx 35\,800$ km, $v \approx 3{,}08$ km/s, $\omega = \omega_0 = 2\pi/T_0$, $T = 24$ h; b) 3 sateliți, la $120^\circ$ unul de altul, la distanța $l = \sqrt{3}\,(R + h_0) \approx 7{,}3\cdot 10^4$ km; c) $t = \dfrac{\beta + \gamma}{2\pi}\,T_0\,\dfrac{\left(\frac{R+h}{R+h_0}\right)^{3/2}}{\left(\frac{R+h}{R+h_0}\right)^{3/2} - 1}$, cu $\sin\beta = \dfrac{R}{R+h}$, $\sin\gamma = \dfrac{R}{R+h_0}$
numericParts: [{"label": {"en": "a) Altitude $h_0$", "ro": "a) Altitudinea $h_0$"}, "value": 35850, "unit": "km", "tolerance": 0.01}, {"label": {"en": "a) Speed $v$", "ro": "a) Viteza $v$"}, "value": 3.07, "unit": "km/s", "tolerance": 0.01}, {"label": {"en": "a) Angular speed $\\omega$", "ro": "a) Viteza unghiulară $\\omega$"}, "value": 7.27e-5, "unit": "rad/s", "tolerance": 0.01}, {"label": {"en": "b) Minimum number of satellites", "ro": "b) Numărul minim de sateliți"}, "value": 3, "toleranceAbs": 0.1}, {"label": {"en": "b) Angular distance between satellites", "ro": "b) Distanța unghiulară dintre sateliți"}, "value": 120, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "b) Linear distance between satellites", "ro": "b) Distanța liniară dintre sateliți"}, "value": 73130, "unit": "km", "tolerance": 0.01}]
---

## Problem

(30 puncte)

a) Să se determine parametrii de zbor ($h_0$ – altitudine; $\vec v$ – viteză; $\vec\omega$ – viteză unghiulară; $T$ – perioadă) ai unui satelit geostaționar, $S_{gs}$, care evoluează în jurul Pământului, pe o orbită circulară, în planul ecuatorului, rămânând tot timpul pe verticala unui același punct, $P$, de pe ecuator, așa cum indică desenul din figura 1.

![Fig. 1: satelitul geostaționar S_gs pe orbita circulară din planul ecuatorului, la altitudinea h deasupra punctului P de pe ecuator; viteza unghiulară a Pământului ω0](/problems/onaa-22-s2-p-02-geostationar.png)

Se cunosc: raza Pământului, $R = 6370$ km; accelerația gravitațională la sol, $g_0 = 9{,}81\ \mathrm{m/s^2}$; perioada rotației proprii a Pământului, $T_0 = 24$ h.

b) Să se precizeze numărul minim al unor astfel de sateliți, care să asigure vizibilitatea întregii suprafețe a Pământului și să se determine distanțele unghiulare, precum și distanțele liniare dintre acești sateliți.

c) Să se determine durata vizibilității reciproce dintre satelitul geostaționar, $S_{gs}$, și un alt satelit, $S$, care evoluează în jurul Pământului pe o orbită circulară mai înaltă, în același sens, la altitudinea $h > h_0$. La momentul inițial cei doi sateliți se află la distanța minimă.

## Solution

**a)** Satelitul geostaționar are perioada de revoluție egală cu perioada de rotație a Pământului, $T = T_0 = 24$ h, deci $\omega = \omega_0 = \dfrac{2\pi}{T_0}$. Din $\omega^2(R + h_0) = \dfrac{g_0R^2}{(R + h_0)^2}$:
$$h_0 = \sqrt[3]{\frac{g_0R^2}{\omega_0^2}} - R \approx 35\,800 \text{ km},$$
iar viteza este $v = \omega_0(R + h_0) = R\sqrt{\dfrac{g_0}{R + h_0}} \approx 3{,}08$ km/s.

**b)** Trei sateliți geostaționari, dispuși în vârfurile unui triunghi echilateral înscris în orbită, asigură vizibilitatea (aproape a întregii) suprafețe a Pământului; numărul minim este **3**. Distanța unghiulară dintre doi sateliți este $120^\circ$, iar distanța liniară
$$l = 2(R + h_0)\cos 30^\circ = \sqrt{3}\,(R + h_0) \approx 7{,}3\cdot 10^4 \text{ km}$$
(baremul indică $72\,955$ km).

**c)** Cei doi sateliți se văd reciproc cât timp dreapta care îi unește nu intersectează Pământul. În momentul limită, unghiurile la centrul Pământului dintre satelit și direcția tangentei sunt $\beta$ (pentru $S$) și $\gamma$ (pentru $S_{gs}$), cu
$$\sin\beta = \frac{R}{R + h}, \qquad \sin\gamma = \frac{R}{R + h_0}.$$
Unghiul dintre razele vectoare ale celor doi sateliți crește cu viteza unghiulară relativă $\omega_0 - \omega$ (satelitul geostaționar este mai rapid, deoarece $h > h_0$); vizibilitatea durează până când acest unghi atinge $\beta + \gamma$:
$$t = \frac{\beta + \gamma}{\omega_0 - \omega} = \frac{\beta + \gamma}{2\pi}\cdot\frac{T_0T}{T - T_0},$$
cu $T = T_0\left(\dfrac{R + h}{R + h_0}\right)^{3/2}$ (legea a treia a lui Kepler), de unde
$$t = \frac{\beta + \gamma}{2\pi}\,T_0\,\frac{\left(\dfrac{R + h}{R + h_0}\right)^{3/2}}{\left(\dfrac{R + h}{R + h_0}\right)^{3/2} - 1}.$$
