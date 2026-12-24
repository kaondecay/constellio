---
id: usaaao-24-nao-p-04
title: Geometry and timing of a total solar eclipse
contest: USAAAO
year: 2024
round: NAO
topics: [Celestial mechanics, Planetary science]
difficulty: 4
answer: a) $3.73\times10^8$ m (perigee $3.63\times10^8$ m, apogee $4.06\times10^8$ m), b) $2.8\times10^8$ yr, c) 1.08 km/s, d) 1.00 km/s, e) about 150 km, f) 4.7 min
numericParts: [{"label": {"en": "(a) Maximum distance of the Moon", "ro": "(a) Distanța maximă a Lunii"}, "value": 3.73e8, "unit": "m", "range": [3.7e8, 3.82e8]}, {"label": {"en": "(a) Distance at perigee", "ro": "(a) Distanța la perigeu"}, "value": 3.63e8, "unit": "m", "tolerance": 0.006}, {"label": {"en": "(a) Distance at apogee", "ro": "(a) Distanța la apogeu"}, "value": 4.06e8, "unit": "m", "tolerance": 0.006}, {"label": {"en": "(b) Time until total eclipses become impossible", "ro": "(b) Timpul până când eclipsele totale devin imposibile"}, "value": 2.8e8, "unit": "yr", "range": [2.6e8, 4.8e8]}, {"label": {"en": "(c) Speed at perigee", "ro": "(c) Viteza la perigeu"}, "value": 1.076, "unit": "km/s", "tolerance": 0.01}, {"label": {"en": "(d) Speed relative to the Earth–Sun frame", "ro": "(d) Viteza în sistemul Pământ–Soare"}, "value": 1.004, "unit": "km/s", "tolerance": 0.01}, {"label": {"en": "(e) Diameter of the shadow", "ro": "(e) Diametrul umbrei"}, "value": 153, "unit": "km", "range": [144, 162]}, {"label": {"en": "(f) Duration of totality", "ro": "(f) Durata totalității"}, "value": 4.7, "unit": "min", "range": [4.4, 5]}]
---
## Problem
Throughout this question, you can use that the eccentricity of the Moon's orbit is $e = 0.055$. We will use the simplifying assumptions that the Earth's orbit is circular with a radius of 1 AU, the Earth has no axial tilt (i.e., the equator and ecliptic coincide), and the Moon's orbit lies exactly on the ecliptic.

(a) Calculate the maximum distance of the Moon from the center of the Earth for a total solar eclipse to happen. Also calculate the distance of the Moon at perigee and apogee, and compare these three numbers.

(b) The Moon is slowly moving away from the Earth due to tidal effects, with its semimajor axis increasing at 38 mm per year. Assuming its eccentricity remains the same, how many years in the future will total solar eclipses become impossible?

(c) Assume there is a new moon at **perigee**. What is the Moon's speed relative to the Earth and the fixed background stars? You may neglect the mass of the Moon in comparison with the Earth.

For the remainder of this problem, consider an observer on the equator for whom the Sun is eclipsed at noon, and the Moon is at perigee.

(d) The answer from (c) is the speed of the Moon in the geocentric frame in which the Earth and the background stars are fixed. However, for an eclipse, we are interested in the Moon's motion relative to the Sun instead of the background stars. What is the Moon's speed in a geocentric frame in which the Earth and the Sun are fixed? Hint: rotate the previous frame by the apparent angular velocity of the Sun.

(e) What is the diameter of the Moon's shadow on the observer?

(f) What is the duration of totality for the observer?

## Solution
(a) By similar triangles, the Moon's full shadow ends at 1 AU distance from the Sun when the distance of the Moon from the center of the Earth is

$$
x = 1\ \mathrm{AU}\cdot\frac{R_M}{R_\odot} = 1.496\times10^{11}\cdot\frac{1.737\times10^6}{6.96\times10^8} = 3.73\times10^8\ \mathrm{m}
$$

The Moon can be slightly farther for an eclipse at noon, because the shadow can converge at the surface of the Earth instead of its center; this gives $3.80\times10^8$ m, which is also accepted.

Perigee: $r_p = (1-e)a = 3.63\times10^8$ m. Apogee: $r_a = (1+e)a = 4.06\times10^8$ m. The limiting distance lies between them, consistent with the existence of both total and annular eclipses.

(b) Total eclipses become impossible when the perigee is farther than the distance in (a):

$$
a = \frac{3.7336\times10^8}{1-e} = 3.9509\times10^8\ \mathrm{m}
$$

The Moon must recede $1.069\times10^7$ m from $3.84399\times10^8$ m, which takes $2.8\times10^8$ years. (Using $3.80\times10^8$ m gives about $4.6\times10^8$ years.)

(c) From energy conservation,

$$
v_p = \sqrt{GM_\oplus\left(\frac{2}{r_p}-\frac{1}{a}\right)} = 1.08\times10^3\ \mathrm{m/s}
$$

(d) At new moon the apparent motion of the Sun is in the same direction as that of the Moon, so we subtract the Sun's angular velocity times the Moon's distance:

$$
v = 1076 - \frac{2\pi}{365.2564\cdot 86400\ \mathrm{s}}\cdot 3.6326\times10^8 = 1004\ \mathrm{m/s}
$$

(e) Again by similar triangles, with the observer at distance $r_p - R_\oplus$ from the Moon,

$$
D = (x - r_p + R_\oplus)\cdot\frac{2R_M}{x} \approx 153\ \mathrm{km}
$$

The curvature of the Earth can be neglected.

(f) The observer moves at $v_s = 2\pi R_\oplus/(24\ \mathrm{h})$ in the same direction, so

$$
t = \frac{D}{v - v_s} = \frac{1.53\times10^5}{1004 - 463} = 283\ \mathrm{s} \approx 4.7\ \mathrm{min}
$$

This is similar to the April 8th, 2024 total solar eclipse through North America.
