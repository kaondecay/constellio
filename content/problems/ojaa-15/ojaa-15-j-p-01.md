---
id: ojaa-15-j-p-01
title: Culminații și determinarea latitudinii/declinației
contest: OJAA
year: 2015
round: Juniori
topics: [Spherical astronomy, Coordinates]
difficulty: 3
answer: 1. \delta=45^\circ, \varphi=75^\circ (Sud); 2. \delta=75^\circ, \varphi=45^\circ (Nord)
numericParts: [{"label": {"en": "Upper culmination south of the zenith: latitude $\\varphi$", "ro": "Culminația superioară la sud de zenit: latitudinea $\\varphi$"}, "value": 75, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "Upper culmination south of the zenith: declination $\\delta$", "ro": "Culminația superioară la sud de zenit: declinația $\\delta$"}, "value": 45, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "Upper culmination north of the zenith: latitude $\\varphi$", "ro": "Culminația superioară la nord de zenit: latitudinea $\\varphi$"}, "value": 45, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "Upper culmination north of the zenith: declination $\\delta$", "ro": "Culminația superioară la nord de zenit: declinația $\\delta$"}, "value": 75, "unit": "°", "toleranceAbs": 0.5}]
---

## Problem

O stea are înălțimea de $60^\circ$ la momentul culminației superioare și respectiv $30^\circ$ la momentul culminației inferioare. Calculați declinația stelei și latitudinea locului de observație.

## Solution

Există două cazuri generale privind culminația superioară relativ la zenit, ambele bazându-se pe formula distanței zenitale $z = 90^\circ - h$. Avem așadar $z_s = 30^\circ$ și $z_i = 60^\circ$.

**Cazul a. Steaua culminează la SUD de zenit**
La trecerea la meridianul superior: $z_s = \varphi - \delta \implies \delta = \varphi - z_s = \varphi - 30^\circ$.
La trecerea la meridianul inferior (culminația inferioară are loc mereu între polul celest elevat și orizont, deci la Nord pentru $\varphi > 0$): $h_i = \delta - (90^\circ - \varphi) \implies z_i = 180^\circ - (\varphi + \delta) \implies \delta = 180^\circ - (\varphi + 60^\circ)$.
Egalând expresiile pentru $\delta$:
$$ \varphi - 30^\circ = 120^\circ - \varphi \implies 2\varphi = 150^\circ \implies \varphi = 75^\circ $$
Atunci $\delta = 75^\circ - 30^\circ = 45^\circ$.

**Cazul b. Steaua culminează la NORD de zenit**
La trecerea la meridianul superior (între zenit și pol): $z_s = \delta - \varphi \implies \delta = \varphi + 30^\circ$.
La meridianul inferior (sub pol): $z_i = 180^\circ - (\varphi + \delta) \implies \delta = 180^\circ - (\varphi + 60^\circ) = 120^\circ - \varphi$.
Egalând:
$$ \varphi + 30^\circ = 120^\circ - \varphi \implies 2\varphi = 90^\circ \implies \varphi = 45^\circ $$
Atunci $\delta = 45^\circ + 30^\circ = 75^\circ$.
