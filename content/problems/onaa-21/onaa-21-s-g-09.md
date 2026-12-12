---
id: onaa-21-s-g-09
title: Timpul de zbor al rachetei
contest: ONAA
year: 2021
round: Seniori
topics: [Celestial mechanics]
difficulty: 4
answer: a
---

## Problem

O rachetă decolează de pe suprafața Pământului, cu prima viteză cosmică și revine pe Pământ nu departe de locul lansării. Timpul de zbor al rachetei poate fi aproximat ca fiind:

a) $t = (2 + \pi)\sqrt{\dfrac{R}{g_0}}$
b) $t = (2 - \pi)\sqrt{\dfrac{R}{g_0}}$
c) $t = (1 + \pi)\sqrt{\dfrac{R}{g_0}}$
d) $t = (2 + \pi)\sqrt{\dfrac{R}{2g_0}}$

Se cunosc: $R$ – raza Pământului; $g_0$ – accelerația căderii libere la suprafața Pământului.

## Solution

Racheta decolează pe verticală cu $v_1 = \sqrt{g_0R}$, deci energia ei specifică este $E = \dfrac{v_1^2}{2} - \dfrac{g_0R^2}{R} = -\dfrac{g_0R}{2} = -\dfrac{g_0R^2}{2a}$, adică semiaxa mare este $a = R$. Mișcarea este o elipsă degenerată (rectilinie), cu $r = a(1 - \cos\eta)$ și $t = \sqrt{\dfrac{a^3}{g_0R^2}}\,(\eta - \sin\eta)$. Racheta pornește de la $r = R = a$ ($\eta = \pi/2$) și urcă până la $r_{\max} = 2a$ ($\eta = \pi$); timpul de urcare este $\sqrt{\dfrac{R}{g_0}}\left(\dfrac{\pi}{2} + 1\right)$, iar timpul total (urcare + coborâre)
$$t = 2\sqrt{\frac{R}{g_0}}\left(\frac{\pi}{2} + 1\right) = (2 + \pi)\sqrt{\frac{R}{g_0}}.$$

Răspuns corect: **a**.
