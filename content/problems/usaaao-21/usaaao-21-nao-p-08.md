---
id: usaaao-21-nao-p-08
title: Orbit of a satellite launched radially from a space station
contest: USAAAO
year: 2021
round: NAO
topics: [Celestial mechanics]
difficulty: 4
answer: a) ellipse, $e = w\sqrt{r/GM_0}$, $a = \frac{GM_0 r}{GM_0 - rw^2}$, b) ellipse
---

## Problem

A space station of mass $m$ is orbiting a planet of mass $M_0$ on a circular orbit of radius $r$. At a certain moment, a satellite of mass $m$ is launched from the space station with a relative velocity $\vec w$ oriented towards the center of the planet. Assume that $w < \sqrt{\frac{GM_0}{r}}$.

(a) Justify the shape of the satellite's orbit after launching and, for the satellite-planet system, determine the following quantities:

(1) Satellite's velocity relative to the planet, immediately after launch, $v$

(2) Total angular momentum of the satellite-planet system, $L_{P,Sat}$

(3) Satellite's orbit semi-major and semi-minor axes, $a_{Sat}$ and $b_{Sat}$

(4) Satellite's orbit eccentricity, $\epsilon_{Sat}$

(5) Apogee and perigee distances, $r_{max,Sat}$ and $r_{min,Sat}$

(6) Satellite's minimum velocity $v_{min,Sat}$ and maximum velocity $v_{max,Sat}$ on its orbit

(7) Total energy of the satellite-planet system, $E_{Sat,P}$

(b) Determine the shape of the space station's orbit relative to the planet, after the satellite was launched.

## Solution

As in the official solution, the radial velocity given to the satellite is taken to be $\vec w$.

**(a)** (1) The satellite keeps the station's orbital velocity $u = \sqrt{GM_0/r}$ and gains the perpendicular (radial) velocity $w$:

$$v = \sqrt{w^2 + \frac{GM_0}{r}}$$

The total energy is

$$E = \frac{mv^2}{2} - \frac{GmM_0}{r} = \frac{m}{2}\left(w^2 - \frac{GM_0}{r}\right) < 0$$

so the orbit is an ellipse with the planet at one focus.

(2) The radial velocity gives no angular momentum, so $L_{P,Sat} = mru = m\sqrt{GM_0 r}$.

(3) From $E = -\frac{GmM_0}{2a}$:

$$a_{Sat} = \frac{GM_0\,r}{GM_0 - rw^2}, \qquad b_{Sat} = r\sqrt{\frac{GM_0}{GM_0 - rw^2}}$$

(4) The semi-latus rectum is $L^2/(GM_0m^2) = r = a(1-\epsilon^2)$, so

$$\epsilon_{Sat} = w\sqrt{\frac{r}{GM_0}}$$

(5)

$$r_{max,Sat} = \frac{r}{1-\epsilon_{Sat}} = \frac{r\,(GM_0 + w\sqrt{GM_0 r})}{GM_0 - w^2 r}, \qquad r_{min,Sat} = \frac{r}{1+\epsilon_{Sat}} = \frac{r\,(GM_0 - w\sqrt{GM_0 r})}{GM_0 - w^2 r}$$

(6) Angular momentum conservation, $r_{min}v_{max} = r_{max}v_{min} = \sqrt{GM_0 r}$, gives

$$v_{max,Sat} = \sqrt{\frac{GM_0}{r}} + w, \qquad v_{min,Sat} = \sqrt{\frac{GM_0}{r}} - w$$

(7)

$$E_{Sat,P} = -\frac{m\,(GM_0 - rw^2)}{2r}$$

**(b)** By momentum conservation the station gains a radial velocity $W$ directed away from the planet, with $W \leq w$. Its total energy is therefore still negative, so its orbit is also an ellipse.

**Note.** The satellite and station have equal masses in the statement, so if $w$ is read strictly as the velocity of one relative to the other, each receives a radial speed $w/2$; then replace $w$ by $w/2$ in part (a). The official part (b) writes the recoil speed as $mw/M$ with a station mass $M > m$, which does not match the statement. The shapes of both orbits are ellipses in every case.
