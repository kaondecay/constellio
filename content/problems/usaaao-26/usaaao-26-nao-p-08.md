---
id: usaaao-26-nao-p-08
title: Relativistic signals and a collision between spaceship and asteroid
contest: USAAAO
year: 2026
round: NAO
topics: [Data analysis, Spectroscopy]
difficulty: 4
answer: $\lambda' = \lambda\sqrt{(1+\beta)/(1-\beta)}\approx 1070$ nm; $P' = P(1-\beta)/(1+\beta)$; $M\approx 6.13m$, $v_0\approx 0.426c$, $v_0'\approx 0.032c$
numericParts: [{"label": "(c) (v) $\\lambda'$", "value": 1069, "unit": "nm", "tolerance": 0.01}, {"label": "(c) (vi) $\\lambda''$", "value": 458, "unit": "nm", "tolerance": 0.01}, {"label": {"en": "(d) $p_i$, in units of $mc$", "ro": "(d) $p_i$, în unități $mc$"}, "value": 2.89, "tolerance": 0.01}, {"label": {"en": "(d) $E_i$, in units of $mc^2$", "ro": "(d) $E_i$, în unități $mc^2$"}, "value": 6.77, "tolerance": 0.01}, {"label": {"en": "(e) $M$, in units of $m$", "ro": "(e) $M$, în unități $m$"}, "value": 6.13, "tolerance": 0.01}, {"label": {"en": "(e) $v_0$, in units of $c$", "ro": "(e) $v_0$, în unități $c$"}, "value": 0.426, "tolerance": 0.01}, {"label": {"en": "(f) $M'$, in units of $m$", "ro": "(f) $M'$, în unități $m$"}, "value": 6.13, "tolerance": 0.01}, {"label": {"en": "(f) $v_0'$, in units of $c$ (either sign)", "ro": "(f) $v_0'$, în unități $c$ (orice semn)"}, "value": 0.0316, "range": [0.0295, 0.0345], "acceptAbs": true}]
---
## Problem
Starting at time $t=0$, two spaceships A and B begin traveling apart from each other at a relative speed of $v = \beta c$. Let a given ship's reference frame be the frame in which it is constantly at position $x=0$. For a given event, if it occurs at position $x$ and time $t$ in A's reference frame (frame $S$), let $x'$ and $t'$ be the position and time of the event in B's reference frame (frame $S'$). Assume that the spaceships start at the same position, at which point their clocks are synchronized.

(a) Using only Newtonian mechanics, and neglecting all relativistic corrections, write $x'$ and $t'$ in terms of $x$, $t$, and $v$.

(b) Explain the primary physical contradiction that arises in the above system if $\beta$ is significantly larger than 0.

Now account for relativistic effects. When switching between reference frames moving at a speed $v$ relative to each other, the relativistically correct transformations are

$$
x' = \gamma(x-vt), \qquad t' = \gamma\left(t-\frac{v}{c^2}x\right), \qquad \gamma = \frac{1}{\sqrt{1-v^2/c^2}}
$$

You may also find the relativistic momentum ($\vec p = \gamma m\vec v$) and total energy ($E = \gamma mc^2$) formulas helpful.

The spaceships have agreed to communicate through light signals. In particular, red light ($\lambda = 700$ nm) indicates imminent danger ahead. Spaceship B, equipped with a better radar system, detects a cluster of asteroids along the path of spaceship A and sends a red laser signal of wavelength $\lambda$ that lasts a time $\Delta t_0$. Both $\lambda$ and $\Delta t_0$ are measured in B's reference frame, and the emitted power in B's frame is $P$. Use $\beta = 0.4$ for all numeric answers. You may use the following approximate colors:

$$
\begin{array}{|c|c|} \hline
\lambda\ \text{(nm)} & \text{Color} \\ \hline
\le 390 & \text{ultraviolet} \\
390-420 & \text{purple} \\
420-480 & \text{blue} \\
480-560 & \text{green} \\
560-585 & \text{yellow} \\
585-610 & \text{orange} \\
610-720 & \text{red} \\
\ge 720 & \text{infrared} \\ \hline
\end{array}
$$

(c) (i) In terms of $\Delta t_0$ and $\beta$, how long does B spend emitting the signal in A's reference frame? Denote this $\Delta t_1$.

(ii) Due to the finite travel time of light, and given that B is moving away from A, A observes a different length $\Delta t_2$ for the signal. Calculate $\Delta t_2$ in terms of $\Delta t_0$ and $\beta$.

(iii) In terms of $\lambda$ and $\beta$, what wavelength $\lambda'$ does A observe?

(iv) Using your answers to (ii) and (iii), calculate the power $P'$ that A observes in terms of $P$ and $\beta$. Assume the entire beam hits A.

(v) Evaluate $\lambda'$ numerically. What part of the electromagnetic spectrum does it correspond to?

(vi) For A to observe red light of wavelength $\lambda$, what wavelength $\lambda''$ would B have to emit, and what part of the spectrum is it?

An asteroid of mass $5m$ is traveling directly toward spaceship A (of mass $m$) at a speed of $0.5c$ in A's frame. From A's perspective, the asteroid and spaceship B are diametrically opposite each other, and both are moving in the $+x$ direction. Let $F_0$ be the frame in which spaceship A is initially stationary at the origin. Use $\beta = 0.4$, and express all answers in terms of $m$, $c$, and numeric prefactors. Here $p$ is the momentum along the $x$ axis, $E$ the total energy, and mass means rest mass.

(d) In $F_0$, what are the combined initial momentum $p_i$ and initial total energy $E_i$ of the asteroid and spaceship A?

Spaceship A and the asteroid undergo a completely inelastic collision, with no mass or energy escaping the system.

(e) What is the mass $M$ of the resulting object, and what is its velocity $v_0$ in frame $F_0$?

(f) Switching to the frame of spaceship B, what are the mass $M'$ and velocity $v_0'$ of the resulting object? Is it moving toward or away from spaceship B? The relativistic velocity addition formula is

$$
v' = \frac{v+u}{1+vu/c^2}
$$

where $v'$ is the velocity of the object in the stationary frame, $v$ its velocity in the moving frame, and $u$ the velocity of the moving frame with respect to the stationary frame.

## Solution
(a) In Newtonian physics time is absolute, so $t' = t$, and $x' = x - vt$.

(b) The speed of light must be the same in every frame. With the Newtonian transformation, B would measure the speed of a light signal sent by A as $c - v$.

(c) (i) Inverting the transformations, $t = \gamma(t' + vx'/c^2)$. Both ends of the signal are at $x'=0$, so

$$
\Delta t_1 = \gamma\,\Delta t_0 = \frac{\Delta t_0}{\sqrt{1-\beta^2}}
$$

(ii) During emission B moves $v\Delta t_1$ farther away, so the light from the end of the signal takes $\beta\Delta t_1$ longer to arrive:

$$
\Delta t_2 = (1+\beta)\Delta t_1 = \Delta t_0\sqrt{\frac{1+\beta}{1-\beta}}
$$

(iii) By the relativistic Doppler effect,

$$
\lambda' = \lambda\sqrt{\frac{1+\beta}{1-\beta}}
$$

(iv) The signal is stretched in time and each photon loses energy:

$$
\frac{P'}{P} = \frac{\Delta t_0}{\Delta t_2}\cdot\frac{\lambda}{\lambda'} = \frac{1-\beta}{1+\beta}
$$

(v) $\lambda' = 700\sqrt{1.4/0.6}\approx 1070$ nm, which is infrared, so A does not see red light.

(vi) $\lambda'' = 700\sqrt{0.6/1.4}\approx 460$ nm, which is blue light.

(d) With $\gamma = 2/\sqrt3$ for the asteroid,

$$
p_i = \gamma(5m)(0.5c) = \frac{5}{\sqrt3}mc, \qquad E_i = \left(1+\frac{10}{\sqrt3}\right)mc^2
$$

(e) Momentum and energy are conserved, so

$$
\frac{v_0}{c} = \frac{p_ic}{E_i} = \frac{5/\sqrt3}{1+10/\sqrt3}\approx 0.426
$$

and

$$
M = \frac{E_i}{c^2}\sqrt{1-v_0^2/c^2}\approx 6.13m
$$

(f) The rest mass is invariant, $M' = M\approx 6.13m$. With $u = -0.4c$,

$$
v_0' = \frac{0.426c - 0.4c}{1 - 0.426\times0.4}\approx 0.032c
$$

The object moves slowly toward spaceship B.
