---
id: onaa-25-s-p-08
title: Asteroid care cade spre o stea
contest: ONAA
year: 2025
round: Seniori
topics: [Celestial mechanics]
difficulty: 4
answer: a) $\Delta t = (\pi/2 - 1)\,d\sqrt{d/(GM)}$; b) $\Delta t = (3\pi/2 + 1)\,d\sqrt{d/(GM)}$
---

## Problem

Un asteroid ciudat cu masa $m$, a fost observat, la o distanță $d$, de o stea de masă $M$. Momentul vitezei asteroidului la momentul observării a fost $V = \sqrt{\dfrac{GM}{d}}$, unde $G$ este constanta atracției universale. Se consideră $d$ mult mai mare decât raza stelei. Pentru ambele cerințe de mai jos, exprimați-vă răspunsurile în termeni de $M$, $d$ și constante fizice sau matematice.

a) (10p) Dacă asteroidul se deplasează inițial exact spre stea, în cât timp se va ciocni de stea?

b) (5p) Dacă asteroidul se îndepărtează inițial exact de stea în cât timp se va ciocni acum de stea?

## Solution

Energia totală este
$$E = \frac{mV^2}{2} - \frac{GMm}{d} = -\frac{GMm}{2d} = -\frac{GMm}{2a},$$
deci semiaxa mare a orbitei este $a = d$. Orbita este o elipsă degenerată ($b \to 0$), cu steaua într-un capăt. Din a treia lege a lui Kepler,
$$T = 2\pi d\sqrt{\frac{d}{GM}}.$$

**a)** Asteroidul se mișcă spre stea: mătură zona I (un triunghi, cu aria $\dfrac{ab}{2}$) plus un sfert de elipsă, adică $A_I = \dfrac{\pi ab}{4} - \dfrac{ab}{2}$. Din a doua lege a lui Kepler:
$$\frac{\Delta t}{T} = \frac{A_I}{\pi ab} = \frac14 - \frac{1}{2\pi} \ \Rightarrow\ \Delta t = \left(\frac{\pi}{2} - 1\right) d\sqrt{\frac{d}{GM}}.$$

**b)** Asteroidul se îndepărtează: mătură zonele II și III înainte de a ajunge la stea:
$$\frac{\Delta t}{T} = \frac{A_{II} + A_{III}}{\pi ab} = \frac34 + \frac{1}{2\pi} \ \Rightarrow\ \Delta t = \left(\frac{3\pi}{2} + 1\right) d\sqrt{\frac{d}{GM}}.$$
