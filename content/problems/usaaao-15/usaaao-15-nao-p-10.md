---
id: usaaao-15-nao-p-10
title: Hohmann mission to Saturn
contest: USAAAO
year: 2015
round: NAO
topics: [Celestial mechanics]
difficulty: 5
answer: injection $\Delta v \approx 7.3$ km/s (official key: 2.55 km/s), night side of Earth; insertion $\Delta v \approx 8.6$ km/s (official key: 24.9 km/s), day side of Saturn, prograde orbit
numericParts: [{"label": {"en": "$\\Delta v$ for trans-Saturn injection", "ro": "$\\Delta v$ pentru injecția spre Saturn"}, "value": 7.29, "unit": "km/s", "tolerance": 0.03}, {"label": {"en": "$\\Delta v$ for insertion, orbit of radius $100\\,000$ km from Saturn's centre, prograde", "ro": "$\\Delta v$ pentru inserție, orbită progradă cu raza de $100\\,000$ km față de centrul lui Saturn"}, "value": 8.6, "unit": "km/s", "tolerance": 0.03}]
---
## Problem
An interplanetary spacecraft bound for Saturn (a = 9.6 AU) is launched into a 300 km, non-inclined parking orbit around the Earth. If the spacecraft takes a Hohmann transfer to Saturn, what is the delta-V required for trans-Saturn injection, and what is the required delta-V for insertion into a 100000 km circular orbit around Saturn? On what side of each planet should the burns occur? (Assume Saturn is in the same orbital plane as the Earth, and neglect the gravitational deflection of the ship's path after injection and before orbital insertion.)

## Solution
**Heliocentric transfer.** The transfer ellipse has $a = 5.3$ AU. By vis-viva its speed is 40.08 km/s at 1 AU and 4.18 km/s at 9.6 AU. The Earth moves at 29.78 km/s and Saturn at 9.61 km/s, so the speeds relative to the planets are 10.30 km/s at departure and 5.44 km/s at arrival.

**Departure.** The circular speed in the parking orbit ($r = 6678$ km) is 7.73 km/s. To leave the Earth with 10.30 km/s to spare, the speed after the burn must be

$$v = \sqrt{v_\infty^2 + \frac{2GM_\oplus}{r}} \approx 15.0\text{ km/s}$$

so $\Delta v \approx 7.3$ km/s.

**Arrival.** The radius of 100000 km is taken from Saturn's centre. The circular speed there is 19.48 km/s and

$$v_{peri} = \sqrt{5.44^2 + 2\times 19.48^2} \approx 28.1\text{ km/s}$$

so $\Delta v \approx 8.6$ km/s.

**Sides.** At Earth the spacecraft must end up moving along the Earth's orbital velocity, so for a prograde parking orbit the burn is on the night side. At Saturn the spacecraft is slower than the planet, so relative to Saturn it moves backwards along the orbit; for a prograde orbit around Saturn the burn is then on the day (sunward) side. These sides refer to the simple picture without bending of the hyperbola.

**Note:** the official solution gives 2.55 km/s and 24.9 km/s, obtained by adding and subtracting speeds without including the planets' gravitational potential, and puts both burns on the night side. The answer boxes check the recomputed values.
