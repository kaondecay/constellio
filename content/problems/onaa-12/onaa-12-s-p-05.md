---
id: onaa-12-s-p-05
title: Azimutul și înălțimea unei stele
contest: ONAA
year: 2012
round: Seniori
topics: [Spherical astronomy, Coordinates]
difficulty: 3
answer: $h \approx 22^\circ 5'$, $A \approx 138{,}7^\circ$ (de la sud spre vest)
numericParts: [{"label": {"en": "Azimuth $A$ (from south towards west)", "ro": "Azimutul $A$ (de la sud spre vest)"}, "value": 138.7, "unit": "°", "toleranceAbs": 0.5}]
---

## Problem

(2 puncte) O stea cu declinația de $\delta = 42^\circ 21'$ N este observată când unghiul ei orar este $H = 8^h 16^m 42^s$. Dacă observatorul se află într-un loc de latitudine $\varphi = 60^\circ$, calculează azimutul stelei și înălțimea deasupra orizontului la momentul observației.

## Solution

Unghiul orar în măsură unghiulară este $H = 8^h16^m42^s = 124^\circ 10{,}5'$. În triunghiul sferic $PZX$ avem $PZ = 90^\circ - \varphi = 30^\circ$, $PX = 90^\circ - \delta = 47^\circ 39'$ și unghiul $\angle ZPX = H$.

![Triunghiul sferic PZX pe sfera cerească](/problems/onaa-12-s-p-05-sfera.png)

Teorema cosinusului în $PZX$ dă înălțimea:

$$\sin h = \sin\varphi\sin\delta + \cos\varphi\cos\delta\cos H \approx 0{,}376 \quad\Rightarrow\quad h \approx 22^\circ 5' .$$

Aplicând din nou teorema cosinusului pentru latura $PX$, cu unghiul în $Z$ egal cu $180^\circ - A$:

$$\cos 47^\circ 39' = \cos 30^\circ \sin h - \sin 30^\circ \cos h \cos A \quad\Rightarrow\quad \cos A = \frac{\cos 30^\circ \sin h - \cos 47^\circ 39'}{\sin 30^\circ \cos h} \approx -0{,}75,$$

deci $A \approx 138{,}7^\circ$, măsurat de la sud spre vest (steaua se află la vest de meridian).

*Notă:* baremul oficial indică $h = 22^\circ 4{,}6'$ și $A = 138^\circ 22' 12''$; recalculat cu aceleași formule, azimutul rezultă $A \approx 138{,}7^\circ$.
