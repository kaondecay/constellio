---
id: usaaao-23-nao-p-06
title: Testing gravity in a miniature solar system
contest: USAAAO
year: 2023
round: NAO
topics: [Celestial mechanics, Stellar physics]
difficulty: 3
answer: a) yes, b) $G\prime M = 4.39\times10^8\ \text{m}^3/\text{s}^2$, c) $G\prime = 9.4\times10^{-6}$, d) $4.7\times10^{13}$ kg, e) $\approx 3\times10^5$ yr
numericParts: [{"label": "(b) $G'M$", "value": 4.39e8, "unit": "\\text{m}^3/\\text{s}^2", "tolerance": 0.05}, {"label": "(c) $G'$", "value": 9.4e-6, "unit": "\\text{m}^3 \\text{kg}^{-1} \\text{s}^{-2}", "tolerance": 0.03}, {"label": {"en": "(d) Mass of the star", "ro": "(d) Masa stelei"}, "value": 4.67e13, "unit": "kg", "tolerance": 0.06}, {"label": {"en": "(e) Lifetime of the star", "ro": "(e) Durata de viață a stelei"}, "value": 310000, "unit": "yr", "range": [260000, 350000]}]
---

## Problem

You are an astronaut exploring uncharted parts of space in your trusty spaceship, when suddenly you fall into a magical portal to another universe!

Looking for a way back home, you fly to the nearest solar system. Just like normal solar systems, it is home to several planets in orbit around a star, except with one minor difference: it is miniature! The star is only 4 kilometers in diameter, and the whole solar system could fit within a small country back home on Earth.

You know your astrophysics well enough to know that this should be impossible! The only explanation is that some law of physics works differently in this universe. Since you are still alive, chemistry must be unchanged, so quantum mechanics and electromagnetism must work the same as you are used to. Therefore, the only thing that can be different is gravity. You decide to do some experiments around the solar system to figure out exactly what is different about gravity here.

(a) First you measure the orbital periods $t_i$ and orbital semi-major axes $a_i$ of the planets in the solar system. You name the planets $P_1$ through $P_5$, because you are incredibly unoriginal. Your data is as follows:

$$\begin{array}{|c|c|c|} \hline \text{Planet} & a\ \text{(km)} & t\ \text{(minutes)} \\ \hline P_1 & 5.1 & 1{:}51 \\ \hline P_2 & 9.0 & 4{:}10 \\ \hline P_3 & 12.1 & 6{:}38 \\ \hline P_4 & 17.0 & 11{:}02 \\ \hline P_5 & 20.3 & 14{:}46 \\ \hline \end{array}$$

Based on this data, do you think that gravity here follows an inverse square law? Justify your answer with calculations and/or drawing an appropriate plot. (You need not be too formal with statistics here.)

(b) If the mass of the star is $M$ and the gravitational constant in this universe is $G\prime$, then what is $G\prime M$?

This is a good start! Unfortunately, without a known mass, you cannot determine the gravitational constant $G\prime$. You decide to give the planets a closer look to see what else you can find out. You start from the outermost and work your way in.

(c) After narrowly escaping being eaten by $P_5$'s local fauna, you penetrate the stormy atmosphere of $P_4$ to find that it is made almost entirely of water ($\rho = 997\ \text{kg/m}^3$) with a radius of 500 m. While standing in your ship floating on the water's surface, you experience a heavy gravitational pull, 2 times what you are used to on Earth. What is the gravitational constant in this universe?

(d) What is the mass of this solar system's star?

(e) You notice that this star looks yellowish-orange, suggesting its surface temperature is a little lower than that of the Sun. Taking a spectrum, you measure that this star's spectral radiance peaks at a wavelength of 916 nm. The lifetime of a star can be roughly estimated based on its luminosity and the mass of fuel it has available to burn. Use a simple scaling argument to roughly estimate the lifetime of this solar system's sun. Explain your reasoning. (Hint: use our Sun's lifetime of $10^{10}$ years as a reference point.)

A more careful calculation shows that the temperature at the core of the star would not actually be enough to ignite fusion, so nuclear physics must work differently here in order for fusion to be possible. Ignore that for the sake of this question.

## Solution

**(a)** For an inverse square law $t^2/a^3$ is the same for all planets. In units of $10^{-2}\ \text{min}^2\,\text{km}^{-3}$ the values are about 2.58, 2.38, 2.48, 2.47 and 2.6: the mean is 2.50 with a small scatter consistent with measurement errors. Equivalently, a plot of $\log a$ against $\log t$ is a straight line whose slope matches Kepler's third law. So the data support an inverse square law.

**(b)**

$$G\prime M = \frac{4\pi^2a^3}{t^2} \approx 4.39\times10^8\ \text{m}^3\,\text{s}^{-2}$$

**(c)** The mass of $P_4$ is $m = \frac43\pi r^3\rho = 5.22\times10^{11}$ kg. With surface gravity $g = 2\times9.81 = G\prime m/r^2$,

$$G\prime = \frac{gr^2}{m} \approx 9.4\times10^{-6}\ \text{m}^3\,\text{kg}^{-1}\,\text{s}^{-2}$$

**(d)** $M = \frac{G\prime M}{G\prime} \approx 4.7\times10^{13}$ kg.

**(e)** Empirical mass-lifetime relations cannot be used since gravity differs, but the lifetime still scales as fuel mass over luminosity. Wien's law gives $T = 2898\ \mu\text{m K}/916\ \text{nm} \approx 3160$ K, so with $r = 2$ km

$$L = 4\pi r^2\sigma T^4 \approx 2.9\times10^{14}\ \text{W}$$

(the official solution quotes $3.23\times10^{14}$ W). Then

$$t = 10^{10}\ \text{yr}\times\frac{M/M_\odot}{L/L_\odot} \approx 3\times10^5\ \text{yr}$$

The data in this problem are taken from the video game Outer Wilds.
