---
id: usaaao-14-nao-p-01
title: Hohmann transfer to Mars
contest: USAAAO
year: 2014
round: NAO
topics: [Celestial mechanics]
difficulty: 3
answer: a) $0.707$ yr, b) elongation $\approx 95^\circ$
numericParts: [{"label": {"en": "(a) Travel time", "ro": "(a) Durata călătoriei"}, "value": 0.707, "unit": "yr", "tolerance": 0.02}, {"label": {"en": "(b) Elongation of Mars at launch", "ro": "(b) Elongația lui Marte la lansare"}, "value": 95, "unit": "°", "toleranceAbs": 1.5}]
---
## Problem
One way to send a spacecraft to Mars would be to employ an elliptical orbit with Earth at its perihelion and Mars at its aphelion. You may assume that Mars revolves around the Sun in a circular orbit of radius 1.52 AU.

(a) How long does it take for the spacecraft to reach Mars?

(b) Assuming that the spacecraft is launched in the prograde direction, at what elongation angle of Mars should it be launched to ensure that the spaceship reaches its destination? (A prograde direction is the same direction as that of the orbits of the planets. The elongation angle of Mars is the angle between the Sun and Mars as seen from the Earth.)

## Solution
(a) The semi-major axis of the transfer orbit is $a = \frac{1}{2}(1 + 1.52) = 1.26$ AU. Its period is $T = a^{3/2} = 1.41$ yr, and the trip takes half of it:

$$t = 0.707\text{ yr}$$

(b) The period of Mars is $1.52^{3/2} = 1.87$ yr, so during the flight Mars moves through

$$\theta = \frac{0.707}{1.87}\times 360^\circ = 136^\circ$$

The spacecraft arrives $180^\circ$ from the launch point, so at launch Mars must be $180^\circ - 136^\circ = 44^\circ$ ahead of the Earth. The Earth-Mars distance is then

$$ME^2 = r_m^2 + r_e^2 - 2r_m r_e\cos 44^\circ \Rightarrow ME = 1.06\text{ AU}$$

The elongation $\varphi$ follows from the cosine rule:

$$r_m^2 = r_e^2 + ME^2 - 2r_e\,ME\cos\varphi \Rightarrow \varphi \approx 95^\circ$$
