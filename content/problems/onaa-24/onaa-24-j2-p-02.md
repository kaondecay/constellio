---
id: onaa-24-j2-p-02
title: Navă spațială și satelit
contest: ONAA
year: 2024
round: Juniori 2
topics: [Celestial mechanics]
difficulty: 4
answer: a) $a = \dfrac{3R_P}{1-e}$, $b = 3R_P\sqrt{\dfrac{1+e}{1-e}}$, $c = \dfrac{3R_P e}{1-e}$. b) $\dfrac{v}{v_1} = \sqrt{\dfrac{1+e}{2}}$; $\dfrac{v_2}{v_1} = \dfrac{1}{\sqrt 2}$
---

## Problem

(8 puncte)

O navetă spațială orbitează în jurul ecuatorului terestru pe o traiectorie în formă de elipsă cu excentricitatea $e$. Pământul se află în focarul elipsei la distanța $3R_P$ față de perigeu. După expulzarea unui satelit cu destinație interplanetară, în sensul inițial de mișcare al navetei spațiale, ea se va deplasa pe o traiectorie circulară. Să se determine:

a) (4 puncte) semiaxele $a$ și $b$, respectiv parametrul $c$ ale traiectoriei elipsei;

b) (4 puncte) raportul vitezelor navetei înaintea expulzării satelitului $v$ și viteza minimă a satelitului expulzat $v_1$; raportul vitezelor navetei $v_2$ după expulzarea satelitului și a satelitului expulzat $v_1$.

## Solution

**a)** Distanța minimă față de centrul Pământului este $r_{min} = a(1-e) = 3R_P$, deci
$$a = \frac{3R_P}{1-e}.$$
Din $a^2 = b^2 + c^2$ și $c = a - r_{min}$: $b^2 = (2a - r_{min})\,r_{min}$, deci
$$b = 3R_P\sqrt{\frac{1+e}{1-e}}.$$
Parametrul $c$ (distanța focală):
$$c = a - 3R_P = \frac{3R_P e}{1-e}.$$

**b)** La perigeu viteza navetei (cu satelitul) este
$$v = v_{max} = \sqrt{kM_P\left(\frac{2}{3R_P} - \frac{1-e}{3R_P}\right)} = \sqrt{\frac{kM_P}{3R_P}(1+e)}.$$
Viteza minimă a satelitului expulzat pentru destinație interplanetară este viteza de evadare (parabolică) la distanța $3R_P$:
$$v_1 = \sqrt{\frac{2kM_P}{3R_P}}.$$
După expulzare naveta evoluează pe un cerc de rază $3R_P$:
$$v_2 = \sqrt{\frac{kM_P}{3R_P}}.$$
Rezultă
$$\frac{v}{v_1} = \sqrt{\frac{1+e}{2}}, \qquad \frac{v_2}{v_1} = \frac{1}{\sqrt 2}.$$
