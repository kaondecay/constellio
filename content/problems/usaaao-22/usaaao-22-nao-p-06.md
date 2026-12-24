---
id: usaaao-22-nao-p-06
title: Romer and the speed of light from eclipses of Io
contest: USAAAO
year: 2022
round: NAO
topics: [Planetary science, Time]
difficulty: 3
answer: a) 42h 28m 21s and 42h 28m 40s, c) $c \approx 4.8\times10^8$ m/s, d) $c \approx a/(5\text{m}\,12\text{s})$
numericParts: [{"label": {"en": "c) Speed of light $c$", "ro": "c) Viteza luminii $c$"}, "value": 4.8e8, "unit": "m/s"}]
---

## Problem

The year is 1671 and you are astronomer Ole Rømer, measuring the period of Io's orbit around Jupiter by timing the passages of Io into or out of Jupiter's shadow.

In December of 1671, Jupiter is at its first quadrature and you observe eclipses at the following times: December 18 at 06:17:48, December 20 at 00:46:09, December 21 at 19:14:30.

In June of 1672, Jupiter is at its second quadrature and you observe eclipses at the following times: June 19 at 08:42:50, June 21 at 03:11:30, June 22 at 21:40:10.

(a) What is the interval between eclipses of Io as measured in December 1671, and what is it in June 1672?

(b) These orbital periods are slightly different. Rømer hypothesized that this is evidence that light has a finite speed. Explain why he thought this.

(c) Calculate the speed of light from these observations, and what you know about the orbits of Earth and Jupiter. Explain any simplifying assumptions that you make. How close is this speed of light to the correct value? (Hint: at second quadrature Earth is moving directly away from Jupiter, and at first quadrature Earth is moving directly towards Jupiter.)

(d) In 1672, Rømer did not have an accurate measurement of the distance from the Earth to the Sun. Write the speed of light **as he would have had to write it**, in terms of the unknown Earth-Sun distance $a$. (Be careful: Rømer also did not know the gravitational constant or the mass of the Sun!)

## Solution

**(a)** The interval is 42 h 28 min 21 s in December 1671 and 42 h 28 min 40 s in June 1672. They differ by 19 s.

**(b)** Light takes time to arrive, so eclipses are seen with a delay. When the Earth-Jupiter distance is decreasing, the delay shrinks from one eclipse to the next and the interval seems shorter; when the distance is increasing, the interval seems longer. This is similar to the Doppler effect.

**(c)** Let the true period be $p$ and the relative radial velocity $v$. The delay changes by $pv/c$ between successive eclipses, so $\Delta p = pv/c$ and $c = pv/\Delta p$. Jupiter moves more slowly than Earth and almost entirely tangentially, so take $v$ to be the Earth's orbital speed, about 30 km/s. The true period is about the average, $p = 42$h 28m 30.5s, and $\Delta p = 9.5$ s. This gives

$$c \approx 4.8\times10^8\ \text{m/s}$$

about 60% larger than the true value.

**(d)** Writing $v = \sqrt{GM_\odot/a}$ would use quantities Rømer did not know. He did know that the Earth's orbital period is one year, so $v = 2\pi a/(1\ \text{yr})$ and

$$c = \frac{2\pi p}{(1\ \text{yr})\,\Delta p}\,a = \frac{a}{5\ \text{min}\ 12\ \text{s}}$$

That is, light takes 5 min 12 s to travel from the Sun to the Earth.
