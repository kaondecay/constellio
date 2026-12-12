---
id: onaa-24-j2-p-01
title: Latitudinea observatorului
contest: ONAA
year: 2024
round: Juniori 2
topics: [Spherical astronomy, Coordinates]
difficulty: 4
answer: $\cos\varphi = \dfrac{\sin h}{\cos(\beta/2)}$ (sau $\varphi = +90^\circ$)
---

## Problem

(7 puncte)

Două stele de pe ecuatorul ceresc sunt observate la un moment dat, la aceeași înălțime deasupra orizontului, dintr-un loc de pe Pământ, de latitudine nordică necunoscută. Știind că diferența între ascensiile drepte ale stelelor este egală cu $\beta$ și că înălțimea deasupra orizontului a stelelor la momentul observației a fost egală cu $h$, aflați latitudinea observatorului.

## Solution

Fie $(\alpha_1,\delta_1)$ și $(\alpha_2,\delta_2)$ coordonatele ecuatoriale ale stelelor. Ele sunt pe ecuator, deci $\delta_1 = \delta_2 = 0^\circ$, iar $\alpha_1 - \alpha_2 = \beta$.

La momentul de timp sideral $s$: $s = H_1 + \alpha_1 = H_2 + \alpha_2$, deci
$$H_2 - H_1 = \alpha_1 - \alpha_2 = \beta. \qquad (1)$$

În triunghiul nautic al stelei ($PZ = 90^\circ - \varphi$, $Z\sigma = 90^\circ - h$, $P\sigma = 90^\circ - \delta$, unghiul $ZP\sigma = H$), teorema cosinusului pentru latura $Z\sigma$ dă
$$\sin h = \sin\varphi\sin\delta + \cos\varphi\cos\delta\cos H. \qquad (2)$$

Pentru $\delta = 0^\circ$: $\sin h = \cos\varphi\cos H_1$ și $\sin h = \cos\varphi\cos H_2$, deci
$$\cos\varphi\cos H_1 = \cos\varphi\cos H_2. \qquad (3)$$

**Cazul I:** $\cos\varphi \neq 0$. Atunci $\cos H_1 = \cos H_2$, adică $H_1 = -H_2$, iar împreună cu (1): $H_1 = -\beta/2$, $H_2 = \beta/2$. Rezultă
$$\cos\varphi = \frac{\sin h}{\cos(\beta/2)}.$$

**Cazul II:** $\cos\varphi = 0$, adică $\varphi = \pm 90^\circ$ (observatorul la un pol geografic). Cazul $\varphi = -90^\circ$ nu convine, observatorul fiind în emisfera nordică; rămâne $\varphi = +90^\circ$.
