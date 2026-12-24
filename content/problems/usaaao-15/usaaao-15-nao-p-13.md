---
id: usaaao-15-nao-p-13
title: Separation and position angle of Rigel and Betelgeuse
contest: USAAAO
year: 2015
round: NAO
topics: [Spherical astronomy, Coordinates]
difficulty: 4
answer: separation $18.6^\circ$, position angle $213^\circ$ (official key: $33.12^\circ$, measured from the south), focal length about $3$ times the frame width (110 mm for a 36 mm frame)
numericParts: [{"label": {"en": "Angular separation", "ro": "Separarea unghiulară"}, "value": 18.6, "unit": "°", "toleranceAbs": 0.2}, {"label": {"en": "Position angle of Rigel at Betelgeuse, from north through east (0° to 360°)", "ro": "Unghiul de poziție al lui Rigel față de Betelgeuse, de la nord spre est (0° – 360°)"}, "value": 213.2, "unit": "°", "toleranceAbs": 1}, {"label": {"en": "Maximum focal length, for a frame $36$ mm wide", "ro": "Distanța focală maximă, pentru un cadru lat de $36$ mm"}, "value": 109.9, "unit": "mm", "tolerance": 0.03}]
---
## Problem
Rigel has equatorial coordinates RA = 05h 14m 32.3s, Dec = $-08^\circ 12' 06''$, and Betelgeuse has coordinates RA = 05h 55m 10.3s, Dec = $+07^\circ 24' 25''$. What is the angular separation between the two stars, and the position angle of Rigel relative to Betelgeuse? If a photographer wants to take a photo containing both stars, what is the maximum focal length they can use?

## Solution
Use the spherical triangle formed by the two stars and the north celestial pole. The spherical cosine rule gives a separation of $18.6^\circ$.

The position angle is measured at Betelgeuse from north through east. Rigel lies to the south and west of Betelgeuse, and the triangle gives a position angle of $213.2^\circ$.

**Note:** the official solution quotes $33.12^\circ$, which is the same angle measured from the south. The answer box checks the angle from north through east.

To fit both stars along a frame of width $w$, the field must span $18.6^\circ$:

$$f = \frac{w}{2\tan(18.6^\circ/2)} \approx 3.05\,w$$

For a 36 mm frame width this is about 110 mm. The paper does not specify the film or sensor size; along the 43 mm diagonal of a 35 mm frame the limit would be about 132 mm.
