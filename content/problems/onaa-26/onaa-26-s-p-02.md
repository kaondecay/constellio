---
id: onaa-26-s-p-02
title: Aceeași stea, aceeași înălțime
contest: ONAA
year: 2026
round: Seniori
topics: [Spherical astronomy, Time, Coordinates]
difficulty: 4
answer: a) $H_1 = 24^h - H_2$; b) $T_{local} - f = T_G$; c) $\lambda_2 = 6^\circ$ E
numericParts: [{"label": {"en": "c) Diana's longitude $\\lambda_2$ (east)", "ro": "c) Longitudinea Dianei $\\lambda_2$ (est)"}, "value": 6, "unit": "°", "toleranceAbs": 0.1}]
---

## Problem

Teodor și Diana fac observații astronomice în locații diferite, aflate la aceeași latitudine, la același moment de timp (același Timp Universal). Amândoi observă steaua Antares la aceeași înălțime $h$. Știind că Teodor se află în emisfera vestică și Diana în emisfera estică, iar observațiile au loc în ziua echinocțiului de primăvară, ascensia dreaptă a stelei Antares este $\alpha = 16^h 30^m$ și timpul local la Greenwich este $T_G = 18^h 18^m$:

a) [2 p] Determinați o relație între unghiurile orare ale stelei Antares observate de cei doi: $H_{Teodor} = H_1$ și $H_{Diana} = H_2$.

b) [2 p] Determinați o relație generală între timpul legal al locului, timpul local la Greenwich și fusul orar în ziua echinocțiului de primăvară. Neglijați ecuația timpului.

c) [2 p] Știind că Teodor se află la longitudinea $\lambda_1 = 60^\circ$ V, determinați longitudinea $\lambda_2$ a Dianei.

## Solution

**a)** Din triunghiul sferic Pol–zenit–stea: $\sin h = \sin\varphi\sin\delta + \cos\varphi\cos\delta\cos H$. Steaua, latitudinea și înălțimea sunt aceleași, deci $\cos H_1 = \cos H_2$.

Cazul $H_1 = H_2$ este imposibil: timpul sideral $T_{sid} = H + \alpha$ ar fi același, iar la același Timp Universal asta ar implica $\lambda_1 = \lambda_2$, contrazicând faptul că Teodor este în emisfera vestică și Diana în cea estică. Rămâne
$$H_1 = 24^h - H_2.$$

**b)** În general $T_{local} = T_{sid} - \alpha_\odot + 12^h - \lambda + f$, iar la echinocțiul de primăvară $\alpha_\odot = 0$, deci $T_{local} = T_{sid} + 12^h - \lambda + f$, adică Timpul Universal este $T_{sid} + 12^h - \lambda = T_{local} - f$. La Greenwich $f = 0$, deci
$$T_{local} - f = T_G.$$

**c)** La echinocțiul de primăvară $T_{sid} = T_G - 12^h + \lambda$ (cu $\lambda$ în ore, pozitiv spre est). Pentru Teodor, $\lambda_1 = -4^h$:
$$T_{sid,1} = 18^h 18^m - 12^h - 4^h = 2^h 18^m,\qquad H_1 = T_{sid,1} - \alpha = -14^h 12^m \equiv 9^h 48^m.$$
Din a): $H_2 = 24^h - 9^h 48^m = 14^h 12^m$, deci $T_{sid,2} = \alpha + H_2 = 30^h 42^m \equiv 6^h 42^m$. Atunci
$$\lambda_2 = T_{sid,2} - T_G + 12^h = 6^h 42^m - 18^h 18^m + 12^h = 24^m = 6^\circ,$$
adică Diana se află la $\lambda_2 = 6^\circ$ E.
