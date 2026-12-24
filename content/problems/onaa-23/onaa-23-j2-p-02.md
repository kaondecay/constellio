---
id: onaa-23-j2-p-02
title: Distanța dintre două puncte pe sferă
contest: ONAA
year: 2023
round: Juniori 2
topics: [Spherical astronomy, Coordinates]
difficulty: 3
answer: $d = \arccos(\sin\varphi_1\sin\varphi_2 + \cos\varphi_1\cos\varphi_2\cos\Delta L) \approx 58{,}13^\circ \approx 3488$ mile
numericAnswer: 3488
numericUnit: mile
numericTolerance: 0.02
---

## Problem

(8 puncte)

Să se determine distanța cea mai scurtă dintre două puncte A și B de pe suprafața Terrei în mile, dacă sunt cunoscute coordonatele geografice ale punctelor respective A($L_1$, $\varphi_1$) și B($L_2$, $\varphi_2$). O milă corespunde la un arc de un minut măsurat pe suprafața Terrei. Aplicație numerică: $L_1 = 3{,}30^\circ$ V, $\varphi_1 = 45{,}40^\circ$ N și $L_2 = 50{,}50^\circ$ V, $\varphi_2 = 4{,}20^\circ$ N.

## Solution

Fie $PP'$ axa polilor, $L$ longitudinea geografică, $\varphi$ latitudinea. În triunghiul sferic $PAB$: $\widehat{P} = L_2 - L_1 = \Delta L$, $PA = 90^\circ - \varphi_1$, $PB = 90^\circ - \varphi_2$. Teorema cosinusului:
$$\cos\widehat{AB} = \cos(90^\circ - \varphi_1)\cos(90^\circ - \varphi_2) + \sin(90^\circ - \varphi_1)\sin(90^\circ - \varphi_2)\cos\Delta L,$$
$$d = \widehat{AB} = \arccos\left[\sin\varphi_1\sin\varphi_2 + \cos\varphi_1\cos\varphi_2\cos\Delta L\right].$$
Numeric:
$$d = \arccos\left[\sin 45{,}40^\circ\sin 4{,}20^\circ + \cos 45{,}40^\circ\cos 4{,}20^\circ\cos(50{,}50^\circ - 3{,}30^\circ)\right] = \arccos(0{,}0521474 + 0{,}4757905) = 58{,}13^\circ.$$
Partea zecimală: $0{,}13^\circ = 7{,}8' \cong 8'$, deci $d = 58^\circ 8' = 58\cdot 60 + 8 = 3488$ mile.
