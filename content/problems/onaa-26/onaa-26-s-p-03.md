---
id: onaa-26-s-p-03
title: Stele diferite, același azimut
contest: ONAA
year: 2026
round: Seniori
topics: [Spherical astronomy, Coordinates]
difficulty: 3
answer: a) $\cos A = \dfrac{\sin\varphi\sin h_1 - \sin\delta_1}{\cos\varphi\cos h_1}$; b) $\varphi = 70^\circ$
numericParts: [{"label": {"en": "b) Latitude $\\varphi$", "ro": "b) Latitudinea $\\varphi$"}, "value": 70, "unit": "°", "toleranceAbs": 0.5}]
---

## Problem

Matei observă în același moment de timp două stele $S_1$ și $S_2$ care au același azimut $A$, măsurat din sud spre vest. Prima stea are înălțimea $h_1 = 30^\circ$ și declinația $\delta_1 = 10^\circ$, iar a doua are înălțimea $h_2 = 60^\circ$ și declinația $\delta_2 = 40^\circ$. Se neglijează refracția atmosferică. Se cunoaște faptul că $\varphi \neq 90^\circ$.

a) [2 p] Exprimați trigonometric $A$ în funcție de $\varphi$, $h_1$ și $\delta_1$.

b) [2 p] Determinați latitudinea $\varphi$ a locului de observație.

## Solution

**a)** Din triunghiul sferic Pol–zenit–stea: $\sin\delta = \sin\varphi\sin h - \cos\varphi\cos h\cos A$. Pentru $S_1$:
$$\cos A = \frac{\sin\varphi\sin h_1 - \sin\delta_1}{\cos\varphi\cos h_1}.$$

**b)** Aceeași relație pentru $S_2$ dă $\cos A = \dfrac{\sin\varphi\sin h_2 - \sin\delta_2}{\cos\varphi\cos h_2}$. Egalând, $\cos\varphi$ se simplifică:
$$(\sin\varphi\sin h_1 - \sin\delta_1)\cos h_2 = (\sin\varphi\sin h_2 - \sin\delta_2)\cos h_1,$$
de unde $\sin\varphi\,\sin(h_1 - h_2) = \sin\delta_1\cos h_2 - \sin\delta_2\cos h_1$ și
$$\varphi = \arcsin\frac{\sin\delta_1\cos h_2 - \sin\delta_2\cos h_1}{\sin(h_1 - h_2)} = 70^\circ.$$
