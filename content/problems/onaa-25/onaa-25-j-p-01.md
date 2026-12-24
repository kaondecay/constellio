---
id: onaa-25-j-p-01
title: Planeta Marte și un satelit
contest: ONAA
year: 2025
round: Juniori
topics: [Celestial mechanics, Planetary science]
difficulty: 4
answer: a) $T \approx 47980$ s $\approx 13{,}3$ h; $a = 12R_M$, $b = R_M\sqrt{80}$, $c = 8R_M$, $e = 2/3$. b) o zi marțiană ar trebui să dureze $\approx 64{,}9$ h, iar $v \approx 1{,}05$ km/s
numericParts: [{"label": {"en": "a) Period on the circular orbit", "ro": "a) Perioada pe orbita circulară"}, "value": 13.33, "unit": "h", "tolerance": 0.01}, {"label": {"en": "a) Semi-major axis $a$", "ro": "a) Semiaxa mare $a$"}, "value": 12, "unit": "R_M", "tolerance": 0.01}, {"label": {"en": "a) Semi-minor axis $b$", "ro": "a) Semiaxa mică $b$"}, "value": 8.94, "unit": "R_M", "tolerance": 0.01}, {"label": {"en": "a) Focal distance $c$", "ro": "a) Semidistanța focală $c$"}, "value": 8, "unit": "R_M", "tolerance": 0.01}, {"label": {"en": "a) Eccentricity $e$", "ro": "a) Excentricitatea $e$"}, "value": 0.667, "toleranceAbs": 0.008}, {"label": {"en": "b) Length of the day needed on Mars", "ro": "b) Durata necesară a zilei pe Marte"}, "value": 65.5, "unit": "h", "tolerance": 0.015}, {"label": {"en": "b) Speed of the satellite", "ro": "b) Viteza satelitului"}, "value": 1.045, "unit": "km/s", "tolerance": 0.015}]
---

## Problem

(20 puncte)

a) (10 puncte) Un satelit este lansat de pe planeta Marte pe o orbită circulară de rază $r = 4R_M$, unde $R_M$ este raza planetei Marte. Determinați perioada mișcării de rotație a satelitului în jurul planetei. Primind energie suplimentară, trece de pe orbita circulară de rază $4R_M$ pe o orbită eliptică, având viteza la apoastru de 5 ori mai mică decât la periastru. Dacă distanța la periastru este $r_{min} = 4R_M$, care ar fi elementele orbitei eliptice $a$, $b$, $c$ și excentricitatea $e$?

b) (10 puncte) Cât ar trebui să dureze o zi și o noapte pe planeta Marte, pentru a putea plasa un satelit geostaționar la aceeași înălțime față de suprafața planetei ca și în cazul Pământului? Cât este viteza satelitului la această înălțime? Pentru calculele numerice ale problemei, se cunosc: $k = 6{,}67\cdot 10^{-11}\ \text{N m}^2/\text{kg}^2$; $R_M = 3393$ km; $M_M = 6{,}421\cdot 10^{23}$ kg; $m_S = 100$ kg; $M_P = 5{,}97\cdot 10^{24}$ kg; $R_P = 6400$ km.

## Solution

**a)** Forța gravitațională este forță centripetă: $\dfrac{k m_S M_M}{16 R_M^2} = m_S\omega^2\, 4R_M$, cu $\omega = \dfrac{2\pi}{T}$, deci
$$T = 2\pi\sqrt{\frac{64 R_M^3}{k M_M}} \approx 47980\ \text{s} \approx 13{,}3\ \text{h}.$$

Pe elipsă, din conservarea momentului cinetic $r_{min} v_p = r_{max} v_a$ cu $v_p = 5v_a$, deci $r_{max} = 5 r_{min}$. Cu $r_{min} = a(1-e)$, $r_{max} = a(1+e)$ rezultă $\dfrac{1+e}{1-e} = 5$, adică $e = \dfrac{2}{3}$.

Din $r_{min} = 4R_M$ și $2a = r_{min} + r_{max} = 24 R_M$: $a = 12R_M$, $c = ae = 8R_M$, $b = \sqrt{a^2 - c^2} = R_M\sqrt{80}$, $e \approx 0{,}66$.

**b)** Înălțimea orbitei geostaționare terestre ($T = 24$ h): din $F = F_{cf}$,
$$h = \sqrt[3]{\frac{k T^2 M_P}{4\pi^2}} - R_P \approx 35600\ \text{km}.$$

Aceeași înălțime în jurul lui Marte, cu $R_M + h = 3393 + 35600$ km:
$$T_M = 2\pi\sqrt{\frac{(R_M+h)^3}{k M_M}} \approx 233655\ \text{s} \approx 64{,}9\ \text{h}.$$

Viteza satelitului:
$$v = \frac{2\pi (R_M + h)}{T_M} \approx 1{,}05\ \text{km/s}.$$
