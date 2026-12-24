---
id: usaaao-19-nao-p-02
title: Duration of totality for the January 2019 lunar eclipse
contest: USAAAO
year: 2019
round: NAO
topics: [Celestial mechanics, Planetary science]
difficulty: 3
answer: about $59$ minutes
numericAnswer: 59.4
numericUnit: min
numericTolerance: 0.02
---

## Problem
On the night of January 21st, 2019, there was a total lunar eclipse during a supermoon. At the time, the Moon was close to perigee, at a distance of 351837 km from the Earth, which was $1.4721\times10^8$ km from the Sun. The gamma ($\gamma$) of a lunar eclipse is the closest distance between the center of the Moon and the center of the shadow, expressed as a fraction of the Earth's radius. For this eclipse, $\gamma = 0.3684$. Given this information, find the closest estimate for the duration of totality of the eclipse.

Constants: semimajor axis of the Moon's orbit 384399 km, semimajor axis of the Earth's orbit $1.4960\times10^8$ km, radius of the Sun 695700 km, radius of the Earth 6371 km, radius of the Moon 1737 km, mass of the Earth $5.972\times10^{24}$ kg, mass of the Sun $1.989\times10^{30}$ kg, and $G$.

## Solution
The radius of Earth's umbra at the Moon's distance is
$$r_u = 6371 - \frac{695700 - 6371}{1.4721\times10^8}\times351837 = 4723\text{ km}$$
Totality lasts while the whole Moon is inside the umbra, so the center of the Moon travels
$$d = 2\sqrt{(r_u - 1737)^2 - (0.3684\times6371)^2} = 3693\text{ km}$$
The vis-viva equation gives the Moon's speed about the Earth:
$$v_M = \sqrt{GM_\oplus\left(\frac{2}{r} - \frac{1}{a}\right)} = 1.108\text{ km/s}$$
The umbra also moves because the Earth orbits the Sun, with $v_E = 30.26$ km/s:
$$v_u = v_E\times\frac{351837}{1.4721\times10^8} = 0.072\text{ km/s}$$
Both motions are in the same sense, so the relative speed is $1.036$ km/s and
$$t = \frac{d}{v} = 3564\text{ s} \approx 59\text{ minutes}$$
