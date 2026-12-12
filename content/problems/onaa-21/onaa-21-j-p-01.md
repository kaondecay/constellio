---
id: onaa-21-j-p-01
title: Doi sateliți în jurul Pământului
contest: ONAA
year: 2021
round: Juniori
topics: [Celestial mechanics]
difficulty: 3
answer: a) $R_1 = \dfrac{g_0R_P^2}{v_1^2}$, $R_2 = \dfrac{g_0R_P^2}{v_2^2}$, $\omega_{12} = \dfrac{v_1^3 - v_2^3}{g_0R_P^2}$; b) $d_{\min} = R_2 - R_1$, $d_{\max} = R_1 + R_2$, $t = \dfrac{2\pi g_0R_P^2}{v_1^3 - v_2^3}$; c) $\alpha_1 = \dfrac{\pi v_1^3}{v_1^3 - v_2^3}$, $\alpha_2 = \dfrac{\pi v_2^3}{v_1^3 - v_2^3}$, $v_{12} = \sqrt{v_1^2 + v_2^2 - 2v_1v_2\cos\alpha}$
---

## Problem

(20 puncte)

Doi sateliți evoluează în același sens pe două orbite circumterestre coplanare, cu vitezele $v_1$ și respectiv $v_2 < v_1$. Se cunosc: raza planetei Pământ, $R_P$, și accelerația gravitațională terestră la sol, $g_0$.

Să se determine:

a) (7 puncte) razele orbitelor circulare pe care se deplasează fiecare satelit; viteza unghiulară relativă a fiecărui satelit în raport cu celălalt satelit ($\vec\omega_{12}$; $\vec\omega_{21}$);

b) (7 puncte) distanțele minimă și respectiv maximă dintre sateliți și intervalele de timp după care fiecare dintre aceste stări se repetă; viteza relativă a fiecărui satelit în raport cu celălalt satelit în punctele care corespund unei apropieri minime și respectiv unei depărtări maxime ($\vec v_{12}$; $\vec v_{21}$);

c) (6 puncte) distanța parcursă de fiecare satelit și unghiul descris de raza vectoare a fiecărui satelit din momentul apropierii minime și până în momentul următoarei depărtări maxime dintre sateliți; viteza relativă a fiecărui satelit în raport cu celălalt satelit dacă unghiul dintre razele lor vectoare este $\alpha$.

## Solution

**a)** Din $m\dfrac{v^2}{R} = \dfrac{Kmm_P}{R^2}$ și $Km_P = g_0R_P^2$ se obține $v^2 R = g_0 R_P^2$, deci
$$R_1 = \frac{g_0R_P^2}{v_1^2}, \qquad R_2 = \frac{g_0R_P^2}{v_2^2} > R_1.$$
Vitezele unghiulare sunt $\omega_1 = \dfrac{v_1}{R_1} = \dfrac{v_1^3}{g_0R_P^2}$ și $\omega_2 = \dfrac{v_2^3}{g_0R_P^2} < \omega_1$. Vitezele unghiulare relative sunt $\vec\omega_{12} = \vec\omega_1 - \vec\omega_2$ și $\vec\omega_{21} = \vec\omega_2 - \vec\omega_1 = -\vec\omega_{12}$, cu modulul
$$\omega_{12} = \omega_{21} = \frac{v_1^3 - v_2^3}{g_0R_P^2}.$$

**b)** Distanța minimă este atinsă când sateliții se află pe aceeași rază vectoare (de aceeași parte a Pământului), iar cea maximă când sunt de o parte și de alta a Pământului:
$$d_{\min} = R_2 - R_1, \qquad d_{\max} = R_1 + R_2.$$
Fiecare stare se repetă după ce satelitul mai rapid a „prins din urmă" cu o rotație completă satelitul mai lent: $\omega_1 t - \omega_2 t = 2\pi$, adică
$$t = \frac{2\pi}{\omega_1 - \omega_2} = \frac{2\pi g_0R_P^2}{v_1^3 - v_2^3}$$
(același interval pentru apropierile minime și pentru depărtările maxime).

La apropierea minimă vitezele sunt paralele și de același sens: $v_{12} = v_{21} = v_1 - v_2$ (în modul). La depărtarea maximă vitezele sunt paralele și de sensuri opuse: $v_{12} = v_{21} = v_1 + v_2$. În toate cazurile $\vec v_{21} = -\vec v_{12}$.

**c)** De la apropierea minimă la următoarea depărtare maximă unghiul relativ descris este $\pi$, deci $(\omega_1 - \omega_2)t = \pi$, adică $t = \dfrac{\pi g_0R_P^2}{v_1^3 - v_2^3}$. Unghiurile descrise de razele vectoare sunt
$$\alpha_1 = \omega_1 t = \frac{\pi v_1^3}{v_1^3 - v_2^3}, \qquad \alpha_2 = \omega_2 t = \frac{\pi v_2^3}{v_1^3 - v_2^3},$$
iar distanțele parcurse
$$s_1 = R_1\alpha_1 = \frac{\pi g_0 v_1 R_P^2}{v_1^3 - v_2^3}, \qquad s_2 = R_2\alpha_2 = \frac{\pi g_0 v_2 R_P^2}{v_1^3 - v_2^3}.$$
Dacă unghiul dintre razele vectoare (deci și dintre vectorii viteză) este $\alpha$, viteza relativă are modulul
$$v_{12} = v_{21} = \sqrt{v_1^2 + v_2^2 - 2v_1v_2\cos\alpha}, \qquad \vec v_{21} = -\vec v_{12}.$$
