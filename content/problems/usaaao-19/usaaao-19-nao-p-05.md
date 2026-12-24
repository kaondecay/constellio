---
id: usaaao-19-nao-p-05
title: Precession of the Earth's axis and the Hoover Dam star map
contest: USAAAO
year: 2019
round: NAO
topics: [Coordinates, Celestial mechanics]
difficulty: 4
answer: a) $25776$, $8188$, $4867, \ldots$ years, b) $\approx 0.055''$ per day, c) $\approx 25$ km, d) $\approx 2.8\times10^{12}$ kN
numericParts: [{"label": {"en": "(a) Longest possible period", "ro": "(a) Perioada maximă posibilă"}, "value": 25776, "unit": "years", "tolerance": 0.01}, {"label": {"en": "(a) Second longest possible period", "ro": "(a) A doua perioadă posibilă, în ordine descrescătoare"}, "value": 8188, "unit": "years", "tolerance": 0.01}, {"label": {"en": "(b) Motion of the pole on the sky per day", "ro": "(b) Deplasarea polului pe cer într-o zi"}, "value": 0.0549, "unit": "''", "tolerance": 0.03}, {"label": {"en": "(c) Baseline (with or without the factor $1.22$)", "ro": "(c) Baza interferometrului (cu sau fără factorul $1{,}22$)"}, "value": 25, "unit": "km", "range": [24, 31.5]}, {"label": {"en": "(d) Force, with the Earth's radius as lever arm", "ro": "(d) Forța, cu raza Pământului ca braț al forței"}, "value": 2.82e12, "unit": "kN", "range": [2.6e12, 3.6e12]}]
---

## Problem
An alien spaceship from the planet Kepler 62f is in search of a rocky planet for a remote base. The aliens are attracted to Earth because of a fortunate coincidence: its axis of rotation points directly at their home planet. That means they can have uninterrupted communication with home by planting fixed transmitters on the North Pole. But first, they need to find out if Earth's axis will always point in the same direction or if it undergoes precession. They can't know without years of observation, so they hope that we, its now-extinct intelligence, have left behind the answer.

While orbiting Earth, they see a few remarkable structures, including the Hoover Dam in Nevada. Zooming in on the dam, a colorful plaza with peculiar markings on its floor catches their attention. They realize the markings are a map of the sky when the dam was built, left to indicate the date to posterity. Figure 1 is an overhead architectural map of this plaza. The center point depicts the north ecliptic pole, and the large circle represents the path of the Earth's axis throughout its counter-clockwise precession. As they interpret the map, they are dismayed to realize that their star has not been and will not be Earth's north star for very long.

![Figure 1: overhead plan of the Hoover Dam plaza with Polaris and Kepler-62f marked, separated by 167.6 degrees](/problems/usaaao-19-nao-p-05-plaza.png)

For this question, assume that the Earth's axial tilt is a constant $i = 23.5^\circ$ and that its axis precesses at a constant rate.

(a) Using the values on the map, and knowing that the aliens used carbon dating to determine that the dam is 12,000 years old, find all possible values for the period of Earth's axial precession.

(b) Using the most optimistic answer (longest period) from part (a), calculate how many arcseconds the Earth's axis precesses each day. Use this period in the next two parts.

(c) If they had not come across the star map and had decided to build a radio interferometer to observe the movement of the celestial pole over the course of 30 days instead, how many kilometers would the baseline of their telescope array have to be, assuming it operated at a 20 cm wavelength?

(d) As a last resort, to keep Earth's axis fixed, the aliens decide to counter the forces that cause the Earth's precession by building giant nuclear thrusters on the Earth's surface. Assume Earth's precession is caused by external forces alone and calculate the average force (in kN) that a strategically positioned thruster would have to exert to counter them.

## Solution
**(a)** The axis has turned by $\theta = 167.6^\circ + n\times360^\circ$ in $t = 12{,}000$ years, so
$$P = \frac{360^\circ\,t}{\theta}$$
which gives $P = 25776$ years, $8188$ years, $4867$ years, and so on.

**(b)** The axis moves along a small circle of angular radius $i$, covering $2\pi\sin i$ radians each period:
$$\frac{2\pi\sin i}{25776\times365.25\text{ days}} \approx 0.055''\text{ per day}$$

**(c)** In 30 days the pole moves $\theta = 1.65'' = 8.0\times10^{-6}$ rad. Using $\theta = \lambda/D$,
$$D = \frac{0.20}{8.0\times10^{-6}} \approx 25\text{ km}$$
(about $31$ km if the factor $1.22$ is included).

**(d)** The torque needed is the rate of change of angular momentum, $\tau = L\,\frac{d\theta}{dt}$ with $L = I\omega$. The official solution uses the Earth's moment of inertia $I = 8.01\times10^{37}$ kg m$^2$, which the exam statement does not list. With $\omega = 2\pi/86400$ s$^{-1}$, $\frac{d\theta}{dt} = 0.055''$ per day and a lever arm equal to the Earth's radius,
$$F = \frac{\tau}{R_\oplus} = \frac{I\omega}{R_\oplus}\frac{d\theta}{dt} \approx 2.8\times10^{12}\text{ kN}$$
