---
id: onaa-14-s-p-05
title: Războiul stelelor
contest: ONAA
year: 2014
round: Seniori
topics: [Magnitudes, Stellar physics]
difficulty: 3
answer: $m_{final} \approx 2{,}5^m$ (cu $0{,}5^m$ mai strălucitoare decât steaua inițială)
numericAnswer: 2.5
numericUnit: mag
numericToleranceAbs: 0.1
---

## Problem

(2 puncte)

**Războiul stelelor.** În „Războiul stelelor”, o stea cu magnitudinea aparentă $m_{initial} = 3^m$ a fost tăiată și din ea s-au format patru stele identice, având aceleași densități și aceleași temperaturi ca și steaua inițială.

Să se determine magnitudinea stelei cvadruple, care a rezultat și să se compare cu magnitudinea inițială a stelei.

## Solution

Fiecare stea nouă are volumul $V/4$ și aceeași densitate, deci raza $R = R_0/4^{1/3}$. Fluxul primit de la o stea este proporțional cu $\sigma R^2 T^4/d^2$, iar cele patru stele dau

$$E_{final} = 4\cdot\frac{\sigma R_0^2T^4}{d^2\,4^{2/3}} = 4^{1/3}\,E_{initial}.$$

Cu formula lui Pogson, $\log\dfrac{E_{initial}}{E_{final}} = -0{,}4\,(m_{initial}-m_{final})$, rezultă

$$m_{initial}-m_{final} = 2{,}5\log 4^{1/3} \approx 0{,}5^m,\qquad m_{final} \approx 2{,}5^m < m_{initial}.$$

Steaua cvadruplă este mai strălucitoare decât cea inițială.

*Notă a redactorilor:* baremul oficial publicat scrie $m_{initial}-m_{final} = 2^m$ (deci $m_{final}=1^m$), ceea ce nu rezultă din formulele sale: $2{,}5\log 4^{1/3} = 0{,}50$. Răspunsul de mai sus este cel recalculat.
