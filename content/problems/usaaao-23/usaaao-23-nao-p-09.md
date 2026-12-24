---
id: usaaao-23-nao-p-09
title: Sailing to bring a star to the zenith
contest: USAAAO
year: 2023
round: NAO
topics: [Spherical astronomy, Coordinates]
difficulty: 5
answer: a) $17.96^\circ$, b) $10^\circ$, d) $6.25^\circ$, e) $31.4^\circ$, f) $14^\circ$, g) $6.06^\circ$, i) $\approx 45$ s
numericParts: [{"label": {"en": "(a) Angular distance $\\gamma\\chi$", "ro": "(a) Distanța unghiulară $\\gamma\\chi$"}, "value": 17.96, "unit": "°", "toleranceAbs": 0.05}, {"label": {"en": "(b) Minimum zenith distance at rest", "ro": "(b) Distanța zenitală minimă în repaus"}, "value": 10, "unit": "°", "toleranceAbs": 0.1}, {"label": {"en": "(d) Zenith distance at the north-south meridian", "ro": "(d) Distanța zenitală la meridianul nord-sud"}, "value": 6.25, "unit": "°", "toleranceAbs": 0.03}, {"label": {"en": "(e) Zenith distance at the east-west meridian", "ro": "(e) Distanța zenitală la meridianul est-vest"}, "value": 31.4, "unit": "°", "toleranceAbs": 0.2}, {"label": {"en": "(f) Angle $\\chi XN$", "ro": "(f) Unghiul $\\chi XN$"}, "value": 14, "unit": "°", "toleranceAbs": 0.2}, {"label": {"en": "(g) Minimum zenith distance when sailing north", "ro": "(g) Distanța zenitală minimă la navigarea spre nord"}, "value": 6.06, "unit": "°", "toleranceAbs": 0.05}, {"label": "(i) $t - 20$ h", "value": 46, "unit": "s", "range": [40, 54]}]
---

## Problem

In the future, Earth is perfectly spherical and completely covered with water. Sailor Andrew is on a boat initially positioned at the equator in such a way that $\gamma$, the vernal equinox, is directly overhead. He observes a star $\chi$ with right ascension and declination $(\alpha, \delta) = (15^\circ, 10^\circ)$. He wants to chase $\chi$, and he needs your help.

You may assume the following: $R_\oplus$ is Earth's radius (same as the current day value); $\omega = 2\pi/(24\ \text{hrs})$ is Earth's angular frequency; his boat is very fast, with maximum speed $|v| = \omega R_\oplus/4$; the vernal equinox $\gamma$ has celestial coordinates $(0^\circ, 0^\circ)$.

(a) Calculate the angular distance between $\gamma$ and $\chi$. Express your answer in degrees.

In his starting position, $\chi$ is somewhere above his horizon. As he sails to different parts of the planet and time passes, $\chi$ moves around his night sky. He wants to sail his boat in order to get $\chi$ as close to his zenith as possible.

(b) If he does not move his boat from his starting position, calculate the minimum zenith distance that $\chi$ reaches. (Zenith distance is the angular distance to the zenith.)

Now, he considers what would happen if he sails straight north at all times.

(c) Starting from his initial position when $\gamma$ is overhead, he directs his boat straight north and starts sailing with speed $|v|$. Does $\chi$ first cross his north-south meridian or east-west meridian? Briefly explain why this is the case.

(d) Calculate the zenith distance of $\chi$ when it first crosses his north-south meridian.

(e) Calculate the zenith distance of $\chi$ when it first crosses his east-west meridian.

Let $X$ be the point in his trajectory (in the celestial sphere) at which $\chi$ reaches its minimum zenith distance, and $N$ be the north celestial pole. Note that $X$ is a point in the celestial sphere, and not on Earth.

(f) Argue that $\angle N\gamma X + \angle\chi XN \approx \pi/2$, where both angles are spherical angles. Then, calculate $\angle\chi XN$. For this part only, you may assume that the declination of $X$ is small.

(g) Calculate the minimum zenith distance that $\chi$ reaches. You may no longer assume that the declination of $X$ is small. However, you may use the value of $\angle\chi XN$ derived in part (f). You are given that the right ascension of $X$ is within $(\alpha \pm 2^\circ)$. **His trajectory in the celestial sphere is not necessarily a great circle.** Be careful when computing angles and lengths!

He is not satisfied with these results. He feels there should be an optimal way to get $\chi$ directly overhead, as fast as possible.

(h) Given that he is allowed to maneuver his boat however he wants throughout the duration of his journey, and that he starts from his initial position with $\gamma$ overhead, show that $\chi$ cannot be at his zenith the first time it culminates, i.e., crosses his north-south meridian.

(i) Let $t$ be the fastest time he can get $\chi$ to his zenith. Compute the quantity $(t - 20\ \text{hrs})$, in seconds.

## Solution

**(a)** In the triangle $N\gamma\chi$, $\cos d = \cos\delta\cos\alpha$, so $d \approx 17.96^\circ$.

**(b)** At rest on the equator the star is closest to the zenith at culmination, at distance $\delta = 10^\circ$.

**(c)** The zenith moves along $(\omega t, \omega t/4)$. When its right ascension reaches $\alpha$ its declination $\alpha/4$ is still smaller than $\delta$, so the star culminates in the northern sky: it crosses the north-south meridian first.

**(d)** Culmination is at $\omega t = \alpha$, so the zenith distance is $\delta - \alpha/4 = 6.25^\circ$.

**(e)** Let $D$ be the zenith when $\angle ND\chi = 90^\circ$. The great circle through $D$ and $\chi$ perpendicular to the meridian of $D$ meets the equator $90^\circ$ from the foot of $D$. Applying the four-parts formula to it gives $\tan\frac{\omega t}{4} = \frac{\tan\delta}{\cos(\omega t - \alpha)}$. Iterating, $\omega t \approx 46.97^\circ$. Then

$$\chi D = \arccos\left(\sin\delta\sin\frac{\omega t}{4} + \cos(\omega t-\alpha)\cos\delta\cos\frac{\omega t}{4}\right) \approx 31.4^\circ$$

**(f)** At closest approach the arc $\chi X$ is perpendicular to the trajectory. For small declination the trajectory rises from $\gamma$ with slope $1/4$ to the equator, so $\angle N\gamma X = 90^\circ - \arctan\frac14$ and the perpendicular makes an angle $\arctan\frac14$ with the meridian. Hence $\angle N\gamma X + \angle\chi XN \approx 90^\circ$ and $\beta = \angle\chi XN \approx 14^\circ$.

**(g)** In the triangle $NX\chi$ we know $N\chi = 90^\circ - \delta$, $NX = 90^\circ - \omega t/4$, the angle at $N$ equal to $\omega t - \alpha$ and the angle at $X$ equal to $\beta$. The four-parts formula gives

$$\sin\frac{\omega t}{4}\cos(\omega t-\alpha) = \cos\frac{\omega t}{4}\tan\delta - \sin(\omega t-\alpha)\cot\beta$$

whose solution near $\alpha$ is $\omega t \approx 16.5^\circ$. The sine law then gives

$$\chi X = \arcsin\frac{\cos\delta\sin(\omega t-\alpha)}{\sin\beta} \approx 6.06^\circ$$

**(h)** Reaching latitude $\delta$ takes at least (sailing due north) a time with $\omega t = 4\delta = 40^\circ$. The star's first culmination happens no later than $\omega t = 4\alpha/3 = 20^\circ$ (sailing due west throughout). Since $4\alpha/3 < 4\delta$, he cannot have it at the zenith then.

**(i)** He should aim for the next passage, sailing along a great circle on Earth to the point of latitude $\delta$ and longitude $2\pi + \alpha - \omega t$, at angular distance $\omega t/4$ from the start:

$$\cos\frac{\omega t}{4} = \cos\delta\cos(\alpha - \omega t)$$

Solving numerically, $\omega t \approx 300.19^\circ$, so $t - 20\ \text{h} \approx 45$ s. (The official solution quotes 48 s and accepts a range of values.)
