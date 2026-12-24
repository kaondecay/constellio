---
id: usaaao-26-nao-p-02
title: Night at the observatory on the celestial sphere
contest: USAAAO
year: 2026
round: NAO
topics: [Spherical astronomy, Time, Coordinates]
difficulty: 2
answer: (a) $H = -1^\mathrm{h}30^\mathrm{m}$, east of the meridian; (b) $h\approx 65.9^\circ$; (c) $1^\mathrm{h}29^\mathrm{m}45^\mathrm{s}$; (d) about $16^\mathrm{h}08^\mathrm{m}$
numericParts: [{"label": {"en": "b) Altitude $h$ of star A", "ro": "b) Înălțimea $h$ a stelei A"}, "value": 65.9, "unit": "°", "range": [65, 67]}]
---
## Problem
An observer is located at latitude $\phi = +42.0^\circ$ (Northern Hemisphere). Assume the Earth is a perfect sphere and ignore atmospheric refraction.

Star A has equatorial coordinates $\alpha = 6^\mathrm{h}40^\mathrm{m}$, $\delta = +62.0^\circ$.

On a particular night, the local sidereal time (LST) is $5^\mathrm{h}10^\mathrm{m}$ at 10:00 PM local clock time. You may assume that one sidereal day equals $23^\mathrm{h}56^\mathrm{m}$ of clock time.

(a) Compute the hour angle $H$ of star A at 10:00 PM. State whether the star is east or west of the meridian at that moment.

(b) Compute the altitude $h$ of star A at 10:00 PM. Give your answer in degrees.

(c) How much clock time will pass after 10:00 PM until star A reaches upper culmination? Express your answer in hours, minutes, and seconds.

Suppose star B has declination $\delta = +30.0^\circ$.

(d) For star B, compute the total clock-time duration during which the star is above the horizon during one sidereal day. Express your final answer in hours and minutes of clock time.

## Solution
(a) With $H = \mathrm{LST} - \alpha$,

$$
H = 5^\mathrm{h}10^\mathrm{m} - 6^\mathrm{h}40^\mathrm{m} = -1^\mathrm{h}30^\mathrm{m} = -22.5^\circ
$$

Since $H<0$, the star is east of the meridian.

(b) By the spherical law of cosines,

$$
\sin h = \sin\phi\sin\delta + \cos\phi\cos\delta\cos H \approx 0.9131
$$

so $h\approx 65.9^\circ$.

(c) Upper culmination happens at $H=0$, so 1.5 sidereal hours must pass. One sidereal hour is $23^\mathrm{h}56^\mathrm{m}/24\approx 59^\mathrm{m}50^\mathrm{s}$ of clock time, so $\Delta t\approx 1^\mathrm{h}29^\mathrm{m}45^\mathrm{s}$.

(d) The star is on the horizon when

$$
\cos H_0 = -\tan\phi\tan\delta = -\tan 42^\circ\tan 30^\circ\approx -0.520
$$

so $H_0\approx 121.3^\circ\approx 8.09$ h. It is above the horizon for $2H_0\approx 16.18$ sidereal hours, which is about $16^\mathrm{h}08^\mathrm{m}$ of clock time.
