---
id: usaaao-16-nao-p-13
title: Sky coordinates of bright stars from Jakarta
contest: USAAAO
year: 2016
round: NAO
topics: [Spherical astronomy, Coordinates, Time]
difficulty: 4
answer: a) 12h 32m sidereal, b) none, c) alt $26.5^\circ$, az $180^\circ$, d) $16^\circ 31'$ N, $37.6^\circ$ E, e) 11h 45m sidereal from rising to setting, f) $86.4^\circ$, g) $-12.6^\circ$
numericParts: [{"label": {"en": "(a) Waiting time, to the upper culmination (decimal hours)", "ro": "(a) Timpul de așteptare, până la culminația superioară (ore, zecimal)"}, "value": 12.53, "unit": "h", "range": [12.47, 12.56]}, {"label": {"en": "(c) Altitude of Miaplacidus", "ro": "(c) Înălțimea lui Miaplacidus"}, "value": 26.47, "unit": "°", "toleranceAbs": 0.3}, {"label": {"en": "(c) Azimuth of Miaplacidus, from north", "ro": "(c) Azimutul lui Miaplacidus, de la nord"}, "value": 180, "unit": "°", "toleranceAbs": 1}, {"label": {"en": "(d) Latitude (north positive, decimal degrees)", "ro": "(d) Latitudinea (nord pozitiv, grade zecimale)"}, "value": 16.52, "unit": "°", "toleranceAbs": 0.1}, {"label": {"en": "(d) Longitude (east positive, decimal degrees)", "ro": "(d) Longitudinea (est pozitiv, grade zecimale)"}, "value": 37.57, "unit": "°", "toleranceAbs": 0.3}, {"label": {"en": "(e) Time from rising to setting (decimal hours)", "ro": "(e) Timpul de la răsărit la apus (ore, zecimal)"}, "value": 11.75, "unit": "h", "range": [11.69, 11.79]}, {"label": {"en": "(f) Angular separation", "ro": "(f) Separarea unghiulară"}, "value": 86.4, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "(g) Altitude of Miaplacidus (negative below the horizon)", "ro": "(g) Înălțimea lui Miaplacidus (negativă sub orizont)"}, "value": -12.6, "unit": "°", "toleranceAbs": 0.4}]
---
## Problem
Use the given table to answer the following questions.

$$\begin{array}{|l|c|c|} \hline \text{Star} & \text{Right ascension} & \text{Declination} \\ \hline \text{Aldebaran} & 4^h\,36^m & 16^\circ\,31' \\ \text{Miaplacidus} & 9^h\,13^m & -69^\circ\,42' \\ \text{Deneb} & 20^h\,41^m & 45^\circ\,20' \\ \text{Regulus} & 10^h\,08^m & 12^\circ\,18' \\ \text{Hadar} & 14^h\,04^m & -60^\circ\,24' \\ \hline \end{array}$$

(a) If the star Deneb crosses your local meridian, how long must you wait until Miaplacidus crosses your local meridian?

(b) The coordinates of Jakarta, Indonesia are 6.17 degrees South and 106.82 degrees East. Which of these stars would never be visible to an observer in Jakarta?

(c) At the instant Miaplacidus crosses the local meridian of an observer in Jakarta, what is its altitude and azimuth?

(d) At the instant Miaplacidus crosses the local meridian of an observer in Jakarta, what is the latitude and longitude of an observer who will see Aldebaran at the zenith?

(e) For an observer at Jakarta, how long will Aldebaran be above the horizon, from sunset to sunrise?

(f) What is the angular separation between Regulus and Hadar?

(g) When Aldebaran is rising, what is the altitude of Miaplacidus as seen by an observer in Jakarta?

## Solution
(a) $\Delta t = 9^h13^m - 20^h41^m + 24^h = 12^h32^m$ of sidereal time (about 12h 30m of solar time), taking the upper culmination.

(b) A star never rises in Jakarta only if $\delta > 90^\circ - 6.17^\circ = 83.8^\circ$. None of the five stars does, so each is above the horizon for part of the day.

(c) $h = 90^\circ - |-6.17^\circ - (-69.70^\circ)| = 26.5^\circ$, due south (azimuth $180^\circ$ measured from north).

(d) The local sidereal time in Jakarta is $9^h13^m$. Aldebaran is at the zenith where the latitude is $16^\circ31'$ N and the sidereal time is $4^h36^m$, that is $4^h37^m = 69.25^\circ$ west of Jakarta: longitude $37.6^\circ$ E.

(e) $\cos H = -\tan\phi\tan\delta = 0.032$, so $H = 88.16^\circ$ and Aldebaran is up for $2H = 11^h45^m$ of sidereal time (11h 43m solar). The part of this that falls between sunset and sunrise depends on the date, which the problem does not give.

(f) $\cos s = \sin\delta_1\sin\delta_2 + \cos\delta_1\cos\delta_2\cos\Delta\alpha$ with $\Delta\alpha = 59^\circ$ gives $s = 86.4^\circ$.

(g) At Aldebaran's rising the sidereal time is $4^h36^m - 5^h53^m = 22^h43^m$, so the hour angle of Miaplacidus is $13^h30^m = 202.6^\circ$.

$$\sin h = \sin\phi\sin\delta + \cos\phi\cos\delta\cos H \Rightarrow h = -12.6^\circ$$

It is below the horizon.
