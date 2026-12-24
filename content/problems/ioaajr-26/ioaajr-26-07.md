---
id: ioaajr-26-07
title: Patio Umbrella Shadow in Ubon Ratchathani
contest: IOAA-jr
year: 2026
round: Theory
topics: [Spherical Trigonometry, Solar Time, Geometry]
difficulty: 2
answer: $d_{min} = 0.49 \text{ m}$, $d_{max} = 1.01 \text{ m}$
numericParts: [{"label": {"en": "Minimum distance", "ro": "Distanța minimă"}, "value": 0.491, "unit": "m", "toleranceAbs": 0.007}, {"label": {"en": "Maximum distance (at least 3 significant digits)", "ro": "Distanța maximă (cel puțin 3 cifre semnificative)"}, "value": 1.008, "unit": "m", "toleranceAbs": 0.007}]
---

## Problem

On the Vernal Equinox in Ubon Ratchathani province (latitude $15^{\circ}13^{\prime}44^{\prime\prime}\text{N}$ and longitude $104^{\circ}51^{\prime}15^{\prime\prime}\text{E}$), a man of height 1.70 m stands on flat ground next to a patio umbrella. His head is 20 cm long, measured vertically from the top of his head to his chin. The umbrella canopy is a horizontal circular disk of diameter 1.00 m at a height of 3.00 m, with its pole perpendicular to the ground.

Calculate the minimum and maximum horizontal distances from the base of the pole of the canopy at which the man can stand so that his entire head remains in the canopy's shadow continuously from 10:00:00 to 11:00:00 Thailand Standard Time (UTC+7). Thailand Standard Time is the mean solar time of the meridian $105^{\circ}$ E; take into account the longitude of Ubon Ratchathani when converting the given clock times to local solar time.

For simplicity, treat the Sun as a point source at infinity. Neglect the horizontal width of the man, the equation of time and atmospheric refraction. The azimuth of the Sun changes during this interval. The man compensates for this by walking around the pole of the canopy, always standing on the side of the pole of the canopy opposite the Sun. While doing so, he keeps his distance from the pole of the canopy constant.

![first-image](/problems/ioaajr-26-07-pb-1.png)

## Hint

## Solution

Thailand's clocks follow the meridian $105^{\circ}$ E, but Ubon Ratchathani is at $104^{\circ}51^{\prime}15^{\prime\prime}\text{E}$, a little to the west. The difference in longitude is
$$105^{\circ}00^{\prime}00^{\prime\prime} - 104^{\circ}51^{\prime}15^{\prime\prime} = 0^{\circ}08^{\prime}45^{\prime\prime} = 0.1458^{\circ}.$$
The Earth turns $1^{\circ}$ in 4 minutes, so the local Sun is behind the clock by
$$0.1458^{\circ}\times4\text{ min/deg}=35\text{ s}.$$
Therefore 10:00:00 corresponds to 09:59:25 local mean time and 11:00:00 corresponds to 10:59:25 local mean time at Ubon Ratchathani. As we neglect the equation of time $(EoT=0)$ the apparent solar time is equal to the local mean time. The apparent and mean Sun transits the meridian at local noon 12:00:00 and moves $15^{\circ}$ every hour, so the meridian angle $|H|$ (how far the Sun still has to go before noon) is
$$|H_{1}|=(12:00:00-09:59:25)\times15^{\circ}/\text{h}=30.146^{\circ}\text{ (10:00)},$$
$$|H_{2}|=(12:00:00-10:59:25)\times15^{\circ}/\text{h}=15.146^{\circ}\text{ (11:00)}.$$

In the spherical triangle formed by the celestial pole, Figure 7.2, the zenith and the Sun, the spherical law of cosines gives
$$\sin a=\sin\varphi\sin\delta+\cos\varphi\cos\delta\cos|H|$$
On the equinox $\delta\cong0^{\circ}$, so $\sin a=\cos\varphi\cos|H|$ with $\varphi=15.229^{\circ}$ and $\cos\varphi=0.9649$:
$$\sin a_{1}=0.9649\times \cos 30.146^{\circ}=0.8344 \implies a_{1}=56.55^{\circ}\text{ (10:00)},$$
$$\sin a_{2}=0.9649\times \cos 15.146^{\circ}=0.9314 \implies a_{2}=68.65^{\circ}\text{ (11:00)}.$$
![first-image](/problems/ioaajr-26-07-sol-1.png)
The top of the head is $3.00-1.70=1.30$ m below the canopy. The chin is at a height of $1.70-0.20=1.50\text{ m}$ so it is $3.00-1.50=1.50$ m below the canopy. Call these vertical distances $\Delta h_{t}=1.30$ m and $\Delta h_{c}=1.50\text{ m}$. A sunray through the centre of the canopy travels downward at the angle $a$ above the horizontal. In Figure 7.3 the ray moves sideways by $x$ while it drops by $\Delta h$, so
$$\tan a=\frac{\Delta h}{x} \implies x=\Delta h\cot a$$
At each level the shadow of the canopy is a circle of radius $r=0.500$ m whose centre is a distance $x$ from the base of the pole:
10:00: $x_{t1}=1.30\cot 56.55^{\circ}=0.859\text{ m}$, $x_{c1}=1.50\cot 56.55^{\circ}=0.991\text{ m}$,
11:00: $x_{t2}=1.30\cot 68.65^{\circ}=0.508\text{ m}$, $x_{c2}=1.50\cot 68.65^{\circ}=0.586\text{ m}$,
where $t$ means the top of the head and $c$ means the chin.

![first-image](/problems/ioaajr-26-07-sol-2.png)

The man always stands on the side of the pole opposite the Sun, so he follows the changing azimuth of the Sun. The centre of the shadow circle therefore always lies on the line from the pole through the man, and only the radial distance from the pole matters. The problem reduces to one dimension.

Let $d$ be the distance from the man to the pole. A point of the head is in the shade if it is within $r=0.500$ m of the centre of the shadow circle at its level, that is, if $|d-x|\le r$. Between 10:00 and 11:00 the Sun is still rising towards the meridian, so $a$ increases and $x=\Delta h\cot a$ decreases with time, while $x$ increases with $\Delta h$. Hence, for every point of the head and at every moment of the hour,
$$x_{t2}\le x\le x_{c1},\text{ that is }0.508\text{ m}\le x\le0.991\text{ m}.$$
The whole head stays in the shade for the whole hour if $|d-x|\le r$ holds for all these values of $x$:
- At 10:00 the shadow is farthest from the pole, and it is farthest for the chin $(x_{c1}=0.991\text{ m})$. The man must be at least $x_{c1}-r$ from the pole.
- At 11:00 the shadow is nearest to the pole, and it is nearest for the top of the head $(x_{t2}=0.508\text{ m})$. The man must be at most $x_{t2}+r$ from the pole.

Hence,
$$d_{min}=x_{c1}-r=0.991-0.500=0.491\text{ m}\text{ and }d_{max}=x_{t2}+r=0.508+0.500=1.008\text{ m}.$$
Therefore the man must stand between 0.49 m and 1.01 m from the base of the pole.
