---
id: onaa-22-j-p-02
title: Trei asteroizi
contest: ONAA
year: 2022
round: Juniori
topics: [Celestial mechanics]
difficulty: 4
answer: $m_3 = \dfrac{104\,m_1 + 63\,m_2}{19}$
---

## Problem

(30 puncte)

Pe o aceeași direcție, fixă în raport cu stelele, se află trei asteroizi cu dimensiuni mici, care, datorită interacțiunilor lor gravitaționale, se apropie unul față de altul, pozițiile lor relative, la un anumit moment, fiind cele reprezentate în figura alăturată.

![Fig.: asteroizii A1, A2, A3 aflați pe aceeași dreaptă, A1A2 = r și A2A3 = 2r](/problems/onaa-22-j-p-02-asteroizi.png)

Să se determine masa $m_3$ a asteroidului $A_3$, cunoscând masele $m_1$ și $m_2$ ale asteroizilor $A_1$ și respectiv $A_2$. Se știe că raportul distanțelor de la asteroidul central până la asteroizii marginali rămâne constant, pe toată durata interacțiunii acestora, $n = \dfrac{d_{23}}{d_{21}} = 2$. Asteroizii sunt departe de stele.

## Solution

Accelerațiile absolute (față de o stea fixă), cu sensul pozitiv de la $A_1$ spre $A_3$:
$$a_1 = \frac{K}{r^2}\left(m_2 + \frac{m_3}{9}\right), \qquad a_2 = \frac{K}{r^2}\left(\frac{m_3}{4} - m_1\right), \qquad a_3 = \frac{K}{r^2}\left(\frac{m_1}{9} + \frac{m_2}{4}\right)$$
(accelerația lui $A_3$ este îndreptată spre $A_1$, în sens negativ).

Accelerațiile lui $A_1$ și $A_2$ față de $A_3$ sunt $a_{13} = a_1 + a_3$ și $a_{23} = a_2 + a_3$. Raportul distanțelor rămâne constant pe toată durata apropierii, deci și raportul accelerațiilor relative este egal cu raportul distanțelor, $\dfrac{d_{13}}{d_{23}} = \dfrac{3r}{2r} = \dfrac{3}{2}$:
$$\frac{a_1 + a_3}{a_2 + a_3} = \frac{3}{2} \;\Rightarrow\; \frac{m_2 + \dfrac{m_3}{9} + \dfrac{m_1}{9} + \dfrac{m_2}{4}}{\dfrac{m_3}{4} - m_1 + \dfrac{m_1}{9} + \dfrac{m_2}{4}} = \frac{3}{2}.$$
Rezolvând în raport cu $m_3$:
$$m_3 = \frac{104\,m_1 + 63\,m_2}{19}.$$
