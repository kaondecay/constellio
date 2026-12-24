---
id: usaaao-20-nao-p-08
title: Latitude and sidereal time from a photo of the crescent Moon
contest: USAAAO
year: 2020
round: NAO
topics: [Spherical astronomy, Coordinates]
difficulty: 4
answer: a) Southern, b) $\varphi \approx 44.6^\circ$ S, c) $\approx 1^h42^m$
numericParts: [{"label": {"en": "b) Latitude $|\\varphi|$ (without its sign)", "ro": "b) Latitudinea $|\\varphi|$ (fără semn)"}, "value": 44.6, "unit": "°", "toleranceAbs": 2}]
---

## Problem
An astro-photographer has taken the photo of the Moon close to a new moon day shown below, right before sunset on December 21 (Winter Solstice) in a wide open area.

![Sunset sky with the Sun on the horizon, a thin crescent Moon up and to the right, and equiangular guide lines](/problems/usaaao-20-nao-p-08-moon.png)

(a) In which hemisphere (Northern or Southern) is the photographer located?

(b) Find the latitude of the photographer. Ignore the orbital inclination of the Moon and the ellipticity of the Earth's orbit. Hint: the green equiangular lines are added to the image to help you in measuring any relevant angle.

(c) Calculate the sidereal time when the photo was taken.

## Solution
**(a)** At sunset the Moon is above and to the right of the Sun, toward the north as one faces west. The ecliptic therefore leans north, so the photographer is in the Southern hemisphere.

**(b)** The angle between the horizon and the ecliptic (the line from the Sun to the Moon) is measured to be about $40^\circ$. Let $S$ be the south celestial pole, $Z$ the zenith and $K'$ the south ecliptic pole. Then $SZ = 90^\circ - \varphi$, $SK' = 23.5^\circ$, $ZK' = 40^\circ$, and the setting Sun is $90^\circ$ from both $Z$ and $K'$, on the great circle opposite $K'$ through $S$. The spherical law of cosines gives
$$\sin\varphi = \cos23.5^\circ\cos40^\circ \;\Rightarrow\; \varphi = 44.6^\circ \text{ S}$$

**(c)** At sunset
$$\cos H_\odot = -\tan23.5^\circ\tan44.6^\circ \;\Rightarrow\; H_\odot = 7^h42^m$$
At this solstice the Sun has RA $18^h$, so the sidereal time is $7^h42^m + 18^h = 1^h42^m$.
