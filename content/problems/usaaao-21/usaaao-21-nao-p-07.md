---
id: usaaao-21-nao-p-07
title: Hohmann and bi-elliptic transfers to Jupiter
contest: USAAAO
year: 2021
round: NAO
topics: [Celestial mechanics]
difficulty: 4
answer: b) $T = \frac12\left(\frac{r_E+r_J}{2}\right)^{3/2} \approx 2.6$ yr, c) unlimited, d) $\approx 20.7$ yr, g) Hohmann
numericParts: [{"label": {"en": "(b) Time to reach Jupiter", "ro": "(b) Timpul până la Jupiter"}, "value": 2.6, "unit": "yr", "tolerance": 0.02}, {"label": {"en": "(d) Time to reach Jupiter by the bi-elliptic transfer", "ro": "(d) Timpul până la Jupiter prin transferul bieliptic"}, "value": 20.7, "unit": "yr", "tolerance": 0.01}]
---

## Problem

You want to send a rocket with an instrument to analyze the atmosphere of Jupiter. In order to get there, you decide to use a Hohmann transfer orbit. $r_E = 1$ AU and $r_J = 5$ AU represent the radii of Earth's and Jupiter's circular orbits around the Sun, respectively. $m$, $M_E$, $M_J$, and $M_S$ represent the masses of your rocket, Earth, Jupiter, and Sun, respectively. Ignore planetary gravitational influences. You may use any other variables you would like if you clearly define them first. Refer to the figures below. Show your work for all derivations.

(a) Explain which two (relevant) physical quantities are conserved during this transfer orbit. Write down their statements mathematically.

(b) How long will it take to reach Jupiter?

(c) Halfway through its path to Jupiter, an unrealistic comet passes right next to your rocket and its icy tail freezes your rocket fuel. What is the **maximum** amount of time that you can afford to pass until you need the fuel to be once again unfrozen?

(d) Knowing that this comet will come in the way, your colleague suggests a bi-elliptic transfer orbit instead, with a peak distance of $12 r_E$. Write equations describing how long it will now take to reach Jupiter. Will this solution always avoid the comet?

Now that you've compared the orbital times, you want to try and calculate the difference in efficiency.

(e) Derive the $\delta v$ for each orbital transition in the Hohmann transfer, and sum them to find the total $\delta v$.

(f) Derive the $\delta v$ for each orbital transition in the bi-elliptic transfer, and sum them to find the total $\delta v$.

(g) Factoring in all your previous results, which transfer would you like to use? Why?

![Figure 1, Hohmann transfer; Figure 2, bi-elliptic transfer](/problems/usaaao-21-nao-p-07-transfers.png)

## Solution

**(a)** Energy and angular momentum are conserved:

$$E = \frac{mv_1^2}{2} - \frac{GmM_S}{r_1} = \frac{mv_2^2}{2} - \frac{GmM_S}{r_2}$$

and, at the apsides, $L = mv_1r_1 = mv_2r_2$.

**(b)** The semi-major axis is $a = (r_E+r_J)/2$. With $a$ in AU, Kepler's third law gives the period in years as $P = a^{3/2}$. The trip takes half a period:

$$T = \frac{1}{2}\left(\frac{r_E+r_J}{2}\right)^{3/2} \approx 2.6\ \text{yr}$$

**(c)** The time is unlimited. Planetary gravity is ignored, so the rocket stays on the same ellipse, with apoapsis at Jupiter's orbit and periapsis at Earth's orbit. Whenever the fuel unfreezes, one simply waits for the next apoapsis before the second burn. (This ignores the need for Jupiter itself to be there.)

**(d)** A bi-elliptic transfer uses two half-ellipses with common apoapsis $X = 12r_E$, with $a_1 = \frac{12r_E+r_E}{2} = 6.5$ AU and $a_2 = \frac{12r_E+r_J}{2} = 8.5$ AU:

$$T = \frac{1}{2}a_1^{3/2} + \frac{1}{2}a_2^{3/2} \approx 20.7\ \text{yr}$$

It will not necessarily avoid the comet. The joint apoapsis is a free parameter of a bi-elliptic transfer: with an apoapsis just beyond Jupiter's orbit, for instance, the first half-ellipse is almost identical to the Hohmann orbit.

**(e)** Use the vis-viva equation $v^2 = GM_S\left(\frac{2}{r} - \frac{1}{a}\right)$:

$$\delta v_1 = \sqrt{GM_S\left(\frac{2}{r_E}-\frac{2}{r_E+r_J}\right)} - \sqrt{\frac{GM_S}{r_E}}$$

$$\delta v_2 = \sqrt{\frac{GM_S}{r_J}} - \sqrt{GM_S\left(\frac{2}{r_J}-\frac{2}{r_E+r_J}\right)}$$

The total $\delta v = \delta v_1 + \delta v_2$ is about 14.3 km/s.

**(f)** With $a_1 = (r_E+X)/2$ and $a_2 = (r_J+X)/2$:

$$\delta v_1 = \sqrt{GM_S}\left(\sqrt{\frac{2}{r_E}-\frac{1}{a_1}} - \sqrt{\frac{1}{r_E}}\right)$$

$$\delta v_2 = \sqrt{GM_S}\left(\sqrt{\frac{2}{X}-\frac{1}{a_2}} - \sqrt{\frac{2}{X}-\frac{1}{a_1}}\right)$$

$$\delta v_3 = \sqrt{GM_S}\left(\sqrt{\frac{2}{r_J}-\frac{1}{a_2}} - \sqrt{\frac{1}{r_J}}\right)$$

(the third burn slows the rocket down; its magnitude is written here). With $X = 12r_E$ the total is about 16.4 km/s.

**(g)** The Hohmann transfer: it is both faster and cheaper in $\delta v$.
