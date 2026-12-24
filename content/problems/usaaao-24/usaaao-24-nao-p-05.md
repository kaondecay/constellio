---
id: usaaao-24-nao-p-05
title: Neutrino decoupling and the early expansion history
contest: USAAAO
year: 2024
round: NAO
topics: [Cosmology]
difficulty: 4
answer: a) $\rho_m\propto a^{-3}$, $\rho_r\propto a^{-4}$, b) $a_m\propto t^{2/3}$, $a_r\propto t^{1/2}$, d) $b_m = (t_0 + t_r/3)^{-2/3}$, e) $T_n\approx 1.2\times10^{10}$ K
numericParts: [{"label": {"en": "e) Temperature $T_n$ at neutrino decoupling", "ro": "e) Temperatura $T_n$ la decuplarea neutrinilor"}, "value": 1.2e10, "unit": "K"}]
---
## Problem
At the beginning of the Universe, immediately following inflation, neutrinos were in thermal equilibrium with other radiation and matter, maintained through weak interactions. As the Universe expanded and the temperature of the Universe dropped, the rate of these weak interactions decreased until thermal equilibrium was no longer maintained, and neutrinos began to propagate freely through the Universe. This event is called neutrino decoupling, and occurred at about $t_n = 1$ s after the Big Bang. Initially, the energy density of radiation was greater than that of matter, but as energy of radiation decreased with cosmological expansion, eventually the energy density of radiation fell below that of matter. This earlier period is called the radiation-dominated era, while the later period is called the matter-dominated era, with a transition time of about $t_r = 50000$ yr.

(a) Write proportionalities for the energy density of matter $\rho_m(a)$ and the energy density of radiation $\rho_r(a)$ as a function of scale factor. Your answer should look like $\rho_m(a)\propto f(a)$ and $\rho_r(a)\propto g(a)$ for some single variable functions $f, g$. (Hint: radiation is redshifted with cosmological expansion, while matter is not.)

(b) Using the Friedmann equation

$$
H^2 = \left(\frac{\dot a}{a}\right)^2 = \frac{8\pi G}{3}\rho - \frac{kc^2}{a^2},
$$

where $a$ is the scale factor and $k$ is the curvature, derive proportionalities for the evolution of a matter-dominated and a radiation-dominated Universe, $a_m(t)$ and $a_r(t)$. Take $t$ to be the time since the start of the Universe in each case, assuming the Universe was always made of only matter or only radiation. Assume no curvature or cosmological constant. Derivation required for credit. (Hint: guess a form $a(t) = bt^c$ with $b, c$ constants, and equate exponents.)

From this point forwards, take the simple (and unrealistic) assumption that in the radiation-dominated era, our Universe was entirely made up of radiation from the start up to some time $t_r$, then was entirely made up of matter afterwards in the matter-dominated era.

(c) Using the conditions that the scale factor $a(t)$ and expansion rate $H(t) = \dot a(t)/a(t)$ of our Universe must be continuous, write expressions for the scale factor $a(t)$ of our Universe for $t < t_r$ and $t > t_r$, up to a single scaling constant. Do not substitute in the value of $t_r$ yet. (Hint: naively trying to equate the expressions of the previous part will not allow both $a(t)$ and $H(t)$ to be continuous. What assumption holds in those expressions that no longer holds here, giving us an extra degree of freedom?)

(d) Solve for the scaling constant in the previous part in terms of $t_r$ and $t_0$, the current age of our Universe. (Hint: what is the current value of $a_0 = a(t_0)$?)

(e) For a boundary between matter and radiation-dominated eras of $t_r = 50000$ yr, estimate the temperature $T_n$ of the Universe at the time of neutrino decoupling. The current age of the Universe is $t_0 = 13.8$ billion years, and the current temperature of the Universe is $T_0 = 2.73$ K.

## Solution
(a) The number of matter particles is conserved while the volume grows as $a^3$, so $\rho_m\propto a^{-3}$. Photons are also conserved, but each loses energy as $1/a$ through redshift, so $\rho_r\propto a^{-4}$.

(b) With $k = 0$ and $a = bt^c$, the left side $(\dot a/a)^2\propto t^{-2}$. For matter, $t^{-2}\propto t^{-3c}$, so $c = 2/3$ and $a_m\propto t^{2/3}$. For radiation, $t^{-2}\propto t^{-4c}$, so $c = 1/2$ and $a_r\propto t^{1/2}$.

(c) With $a_r = b_r t^{1/2}$ and $a_m = b_m t^{2/3}$ one has $H_r = 1/(2t)$ and $H_m = 2/(3t)$, which can never match. The matter-dominated expression assumed that the Universe was matter-dominated from $t = 0$, so we introduce a time offset, $a_m = b_m(t - t^*)^{2/3}$. Continuity of $H$ at $t_r$ gives

$$
\frac{1}{2t_r} = \frac{2}{3(t_r - t^*)} \implies t^* = -\frac{t_r}{3}
$$

Continuity of $a$ then gives $b_r = b_m(4/3)^{2/3}t_r^{1/6}$. So

$$
a(t) = \begin{cases} b_m\left(\frac{4}{3}\right)^{2/3} t_r^{1/6}\, t^{1/2} & t < t_r \\ b_m\left(t + \frac{t_r}{3}\right)^{2/3} & t > t_r \end{cases}
$$

(d) Setting $a(t_0) = 1$ gives $b_m = \left(t_0 + \frac{t_r}{3}\right)^{-2/3}$.

(e)

$$
a(1\ \mathrm{s}) = \left(t_0+\frac{t_r}{3}\right)^{-2/3}\left(\frac{4}{3}\right)^{2/3}t_r^{1/6}\,(1\ \mathrm{s})^{1/2} \approx 2.28\times10^{-10}
$$

Since temperature is inversely proportional to the scale factor, $T_n = T_0/a(1\ \mathrm{s}) \approx 1.2\times10^{10}$ K.

(Adapted and extended from a problem posed by Alan Guth.)
