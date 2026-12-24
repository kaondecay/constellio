---
id: usaaao-20-nao-p-09
title: Orbits around a black hole with a relativistic correction
contest: USAAAO
year: 2020
round: NAO
topics: [Black Holes, Celestial mechanics]
difficulty: 4
answer: a) only the law of areas, b) $r = \frac{L^2}{2GMm^2}\left(1+\sqrt{1-\frac{12G^2M^2m^2}{L^2c^2}}\right)$, c) $R_{ISCO} = 6GM/c^2 \approx 0.21$ AU, d) $v_p \approx 5.2\times10^7$ m/s, $v_a \approx 7.0\times10^6$ m/s
numericParts: [{"label": {"en": "(c) $R_{ISCO}$ of Sagittarius A*", "ro": "(c) $R_{ISCO}$ pentru Sagittarius A*"}, "value": 0.213, "unit": "AU", "tolerance": 0.02}, {"label": {"en": "(d) Speed at periapsis", "ro": "(d) Viteza la periapsidă"}, "value": 5.23e7, "unit": "m/s", "tolerance": 0.01}, {"label": {"en": "(d) Speed at apoapsis", "ro": "(d) Viteza la apoapsidă"}, "value": 6970000, "unit": "m/s", "range": [6800000, 7050000]}]
---

## Problem
In general relativity, the orbits of satellites around a massive object (like a black hole) are known as geodesics and do not obey all of Kepler's laws. However, for objects that are moving at non-relativistic speeds, we can analyze the orbit using classical mechanics, with a corrective term added to Newton's law of gravity. In this case, the potential energy of an object in orbit around a black hole is
$$V_s(r) = -\frac{GMm}{r} - \frac{GML^2}{c^2mr^3}$$
where $M$ and $m$ are the masses of the black hole and the object respectively, $c$ is the speed of light, $L$ is the angular momentum of the object in orbit and $r$ is the distance of that object from the black hole. Likewise, the gravitational force from a black hole has magnitude
$$F_s(r) = \frac{GMm}{r^2} + \frac{3GML^2}{c^2mr^4}$$
You may assume that both conservation of energy and conservation of angular momentum hold in this regime.

(a) Argue which of Kepler's laws are still true.

(b) Calculate the radius of a stable circular orbit with an angular momentum $L$ (you will get two solutions, the stable orbit generates the classical result under the proper limits).

(c) What is the radius $R_{ISCO}$ of the innermost stable circular orbit (the smallest stable circular orbit) for a black hole of mass $M$? What is the numerical value of $R_{ISCO}$ for Sagittarius A*, which has mass $3.6\times10^6$ solar masses?

(d) Suppose we discovered a new star orbiting Sagittarius A*, S99, that has a periapsis of $10R_{ISCO}$ and an apoapsis of 16 AU. Find the magnitude of the velocity of S99 at both periapsis and apoapsis.

## Solution
**(a)** Only Kepler's second law (the law of areas) still holds, because the force is still radial and angular momentum is conserved.

**(b)** Setting the gravitational force equal to the centripetal force,
$$\frac{L^2}{mr^3} = \frac{GMm}{r^2} + \frac{3GML^2}{c^2mr^4}$$
which gives
$$r^2 - \frac{L^2}{GMm^2}r + \frac{3L^2}{m^2c^2} = 0$$
$$r = \frac{L^2}{2GMm^2}\left(1 \pm \sqrt{1 - \frac{12G^2M^2m^2}{L^2c^2}}\right)$$
The plus sign reduces to the classical result as $c \to \infty$ and is the stable orbit; the minus sign is the unstable one.

**(c)** The smallest allowed angular momentum is $L^2 = 12G^2M^2m^2/c^2$, giving
$$R_{ISCO} = \frac{6GM}{c^2} = 3.2\times10^{10}\text{ m} \approx 0.21\text{ AU}$$

**(d)** Here $r_1 = 2.13$ AU, $r_2 = 16$ AU and $R_s = 2GM/c^2 = 0.071$ AU. At both apsides the velocity is transverse. With $l = L/m$, equating the energies at the two points gives
$$l^2 = \frac{R_s\left(\frac{1}{r_1} - \frac{1}{r_2}\right)}{\left(\frac{1}{r_1^2} - \frac{1}{r_2^2}\right) - R_s\left(\frac{1}{r_1^3} - \frac{1}{r_2^3}\right)}\,c^2$$
so $l \approx 0.37c$ AU. Then $v_1 = l/r_1 \approx 0.175c = 5.2\times10^7$ m/s and $v_2 = l/r_2 \approx 0.023c = 7.0\times10^6$ m/s. (The official solution rounds to $l = 0.36c$ AU and quotes $5.19\times10^7$ and $6.82\times10^6$ m/s.)
