---
id: onaa-23-j2-p-04
title: Calcule cu steaua Dubhe
contest: ONAA
year: 2023
round: Juniori 2
topics: [Magnitudes, Optics and Detectors, Time]
difficulty: 4
answer: a) $m \approx 1{,}99$ (baremul: $1{,}98$); b) $D \approx 10$ mm; c) $G = 2$; d) $x \approx 7{,}45$ m; e) $s = 17^h4^m$; f) $5^h14^m$; g) $3^h14^m$
numericParts: [{"label": {"en": "a) Magnitude of the binary system (2 decimals)", "ro": "a) Magnitudinea sistemului binar (2 zecimale)"}, "value": 1.99, "unit": "mag", "range": [1.978, 1.996]}, {"label": {"en": "b) Diameter of the objective (naked-eye limit: magnitude 6)", "ro": "b) Diametrul obiectivului (limita ochiului liber: magnitudinea 6)"}, "value": 9.96, "unit": "mm", "tolerance": 0.02}, {"label": {"en": "c) Magnification", "ro": "c) Grosismentul"}, "value": 2, "toleranceAbs": 0.05}, {"label": {"en": "d) Distance to the ladybird", "ro": "d) Distanța până la mămăruță"}, "value": 7.45, "unit": "m", "tolerance": 0.02}]
---

## Problem

(12 puncte)

Steaua Dubhe are magnitudinea aparentă egală cu 2 și face parte dintr-un sistem binar, companionul stelei având magnitudinea aparentă 7,1. Calculați:

a) (2 puncte) Magnitudinea aparentă a sistemului binar format din cele două stele.

b) (2 puncte) Cât ar trebui să fie diametrul obiectivului unui telescop, pentru a putea vedea companionul stelei duble (diametrul pupilei ochiului uman este $d = 6$ mm)?

c) (1 punct) Cât este grosismentul telescopului, știind că diametrul ocularului este de 5 mm?

d) (2 puncte) De la ce distanță se poate vedea pata unei mămăruțe cu diametrul de 0,5 mm, folosind acest telescop (se cunoaște lungimea de undă a culorii galben-verzui $\lambda = 550$ nm)?

În ziua de 21 martie, la un moment dat, unghiul orar al stelei Dubhe are valoarea $H = 90^\circ$. Știind că longitudinea locului de observație este de $27^\circ 30'$ și ascensia dreaptă a stelei Dubhe este $11^h4^{min}$, să se calculeze:

e) (1 punct) Timpul sideral în acel moment;

f) (3 puncte) Timpul legal în momentul observației;

g) (1 punct) Timpul universal.

## Solution

**a)** $\dfrac{E_1}{E_2} = 2{,}5^{m_2 - m_1} = 2{,}5^{5{,}1} = 107{,}03 \Rightarrow E_1 = 107{,}03\,E_2$, $E = E_1 + E_2 = 108{,}03\,E_2$. Din $\dfrac{E_1}{E} = 2{,}5^{m - m_1}$: $\dfrac{107{,}03}{108{,}03} = 2{,}5^{m-2}$, deci $m = 2 - 0{,}010 = 1{,}99$.

**Notă:** Baremul scrie $1{,}98$, dar $\lg(107{,}03/108{,}03)/\lg 2{,}5 \approx -0{,}010$, deci $m = 1{,}99$.

**b)** $m = 6 + 5\lg\dfrac{D}{d}$: $7{,}1 = 6 + 5\lg\dfrac{D}{6}$, de unde $D = 9{,}95$ mm, aproximativ 10 mm.

**c)** $G = \dfrac{f_{ob}}{f_{oc}} = \dfrac{D}{d_{oc}} = \dfrac{10}{5} = 2$.

**d)** Rezoluția telescopului: $\theta = 1{,}22\dfrac{\lambda}{D} = \dfrac{d_m}{x}$, adică $\theta = 1{,}22\cdot\dfrac{550\cdot 10^{-9}}{10^{-2}}$ și $x = 7{,}45$ m.

**e)** $H = 90^\circ = 6^h$; timpul sideral $s = \alpha + H = 11^h4^m + 6^h = 17^h4^m$.

**f)** $t_l = 12 + H_s + \eta - L + 2$ (cu $\eta$ ecuația timpului, neglijată; fusul orar $+2$ h). Pe 21 martie Soarele se află la intersecția eclipticii cu ecuatorul ceresc, chiar în punctul vernal, deci $\alpha_s = 0$ și din $s = \alpha_s + H_s$ rezultă $H_s = 17^h4^m$. Cu $L = 27^\circ 30' = 1^h50^m$:
$$t_l = 12^h + 17^h4^m - 1^h50^m + 2^h = 5^h14^m \ (\text{modulo } 24^h).$$

**g)** $TU = t_l - 2^h = 3^h14^m$.
