---
id: ojaa-13-j-p-02
title: Parametrii orbitali ai satelitului lunar
contest: OJAA
year: 2013
round: Juniori
topics: [Celestial mechanics]
difficulty: 3
answer: a) 2078 km; b) 0,125; c) 81
numericParts: [{"label": {"en": "a) Semi-major axis of the satellite", "ro": "a) Semiaxa mare a satelitului"}, "value": 2078, "unit": "km", "tolerance": 0.01}, {"label": {"en": "b) Eccentricity", "ro": "b) Excentricitatea"}, "value": 0.125, "tolerance": 0.03}, {"label": {"en": "c) Mass of the Earth / mass of the Moon", "ro": "c) Masa Pământului / masa Lunii"}, "value": 80.1, "tolerance": 0.03}]
---

## Problem
Perioada de revoluție a unui satelit artificial al Lunii este 2h 20min. Distanțele sale minimă și maximă față de solul lunar sunt, respectiv, 80 și 600 km. Raza Lunii este 1738 km, raza orbitei Lunii este 384400 km, iar perioada siderală a acesteia este 27,(3) zile. Să se determine:
a. semiaxa mare a orbitei satelitului artificial al Lunii;
b. excentricitatea orbitei acestuia;
c. raportul dintre masa Pământului și a Lunii.

## Solution
*   **a.** Semiaxa mare se calculează ca media aritmetică a distanțelor la centrul Lunii (apocentru și pericentru):
$$a = \frac{h_{max} + h_{min} + 2R}{2}$$
$$a = \frac{600 + 80 + 2 \cdot 1738}{2} = 2078\text{ km}$$
*   **b.** Excentricitatea rezultă din distanța la pericentru $r_{min} = a(1-e) = R + h_{min}$:
$$e = \frac{a - (R + h_{min})}{a} = \frac{2078 - (1738 + 80)}{2078} = 0,125$$
*   **c.** Aplicăm legea a III-a a lui Kepler generalizată pentru cele două sisteme (Satelit-Lună și Lună-Pământ):
$$T_s^2 = 2\pi \cdot \frac{a_s^3}{k \cdot (m_L + m_s)}$$
Deoarece $m_s \ll m_L$, obținem $T_s^2 \propto \frac{a_s^3}{m_L}$.
La fel, pentru sistemul Pământ-Lună, $m_L \ll m_p$:
$$T_L^2 = 2\pi \cdot \frac{a_L^3}{k \cdot (m_L + m_p)} \approx 2\pi \cdot \frac{a_L^3}{k \cdot m_p}$$
Raportând cele două ecuații:
$$\left(\frac{T_s}{T_L}\right)^2 = \left(\frac{a_s}{a_L}\right)^3 \cdot \frac{m_p}{m_L}$$
Scoatem raportul maselor:
$$\frac{m_p}{m_L} = \left(\frac{T_s}{T_L}\right)^2 \cdot \left(\frac{a_L}{a_s}\right)^3$$
Înlocuim datele:
- $T_s = 140\text{ min} = 8400\text{ s}$
- $T_L = 27,333\text{ zile} = 27,333 \cdot 86400\text{ s} \approx 2,36 \cdot 10^6\text{ s}$
- $a_s = 2078\text{ km}$
- $a_L = 384400\text{ km}$
$$\frac{m_p}{m_L} \approx \left( \frac{8400}{2361600} \right)^2 \cdot \left( \frac{384400}{2078} \right)^3 \approx 81$$

