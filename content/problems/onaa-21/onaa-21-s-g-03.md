---
id: onaa-21-s-g-03
title: Impact cosmic
contest: ONAA
year: 2021
round: Seniori
topics: [Celestial mechanics]
difficulty: 5
answer: d (barem oficial; conservarea momentului cinetic este aplicată greșit, fără variantă corectă)
---

## Problem

Un meteorit, în cădere liberă spre o planetă (de-a lungul liniei care trece prin centrul planetei), se ciocnește cu un laborator spațial automat, care se deplasa în jurul planetei pe o orbită circulară cu raza $R$. După impact, meteoritul rămânând încorporat în stația orbitală, sistemul evoluează în jurul planetei pe o nouă orbită, astfel încât distanța minimă față de centrul planetei este $r_{\min} = R/2$.

În aceste condiții, viteza meteoritului înaintea ciocnirii a fost:

a) $v_2 = \sqrt{\dfrac{KM}{R}\left(\dfrac{m_1}{m_2}+1\right)^2 - \left(\dfrac{m_1}{m_2}\right)^2\dfrac{KM}{2R}}$
b) $v_2 = \sqrt{\dfrac{2KM}{R}\left(\dfrac{m_1}{m_2}+1\right)^2 - \left(\dfrac{m_1}{m_2}\right)^2\dfrac{KM}{2R}}$
c) $v_2 = \sqrt{\dfrac{KM}{R}\left(\dfrac{m_1}{m_2}+1\right)^2 - \left(\dfrac{m_1}{m_2}\right)^2\dfrac{KM}{R}}$
d) $v_2 = \sqrt{\dfrac{2KM}{R}\left(\dfrac{m_1}{m_2}+1\right)^2 - \left(\dfrac{m_1}{m_2}\right)^2\dfrac{KM}{R}}$

Se cunosc: masa planetei, $M$; constanta atracției universale, $K$; $m_1$ – masa laboratorului spațial; $m_2$ – masa meteoritului.

## Solution

Răspunsul din baremul oficial este varianta **d**. Schema de rezolvare a baremului: viteza laboratorului pe orbita circulară este $v_1 = \sqrt{KM/R}$; conservarea impulsului la ciocnire dă viteza ansamblului $v = \dfrac{\sqrt{m_1^2 v_1^2 + m_2^2 v_2^2}}{m_1 + m_2}$. Pentru noua orbită, cu distanța minimă $R/2$, se scriu conservarea energiei mecanice și conservarea momentului cinetic (legea a doua a lui Kepler) între punctul de impact (distanța $R$) și periheliu (distanța $R/2$):
$$\frac{v^2}{2} - \frac{KM}{R} = \frac{v_{\max}^2}{2} - \frac{2KM}{R}, \qquad v_1 R = v_{\max}\frac{R}{2} \;\Rightarrow\; v_{\max} = 2v_1,$$
de unde $v^2 = \dfrac{2KM}{R}$. Înlocuind în expresia lui $v$ se obține
$$v_2 = \sqrt{\frac{2KM}{R}\left(\frac{m_1}{m_2}+1\right)^2 - \left(\frac{m_1}{m_2}\right)^2\frac{KM}{R}}.$$

Răspuns corect: **d**.
