---
id: usaaao-21-nao-p-06
title: Time dilation with a light clock
contest: USAAAO
year: 2021
round: NAO
topics: [Data analysis]
difficulty: 3
answer: a) $2d/c$, b) $2\sqrt{d^2+(u\Delta t_S/2)^2}$, c) $\frac{2d}{c\sqrt{1-\beta^2}}$, d) $\gamma = 1/\sqrt{1-\beta^2} \geq 1$, e) $\Delta t_E\prime = \gamma\,\Delta t_S\prime$
---

## Problem

To measure the time accurately outside the Earth, the engineers build a special clock, with the design as follows: there is a source of light that sends light particles (photons) straight to the reflector that is located at the distance $d$ away from the source. The reflector sends the photons back to their starting point, where there is a detector. This can measure the time accurately, because the speed of light $c$ is constant everywhere. Then a group of engineers built a spaceship with this special clock inside. This spaceship with a clock started to move really fast at the speed $u$. While the observer in the spaceship reported no issues with the clock inside the spaceship, the observer on the Earth has noticed that the clock is functioning differently in a fast moving spaceship than it is on Earth.

![Light clock and its copies on Earth and on a moving spaceship](/problems/usaaao-21-nao-p-06-light-clock.png)

(a) Given that the clock is at rest, what is the total traveling time ($\Delta t_E$) of a photon from its source back to the detector?

(b) What is the total distance traveled by a photon $d_\gamma$ from the source back to the detector on the spaceship moving at the speed $u$ away from the Earth? (Here, we denote that the total traveling time of the photon as $\Delta t_S$.)

(c) What is the total time $\Delta t_S$ of a photon as it travels from the source to the detector on the moving spaceship? Answer in terms of $d$, $c$, and $\beta = \frac{u}{c}$.

(d) If we relate $\Delta t_E$ (non-moving frame) to $\Delta t_S$ (moving frame), as follows: $\Delta t_S = \gamma\Delta t_E$, what does $\gamma$ equal to? What is significant about the range of $\gamma$?

(e) So far, we have only analyzed the motion from the perspective of an observer on the Earth. From the perspective of an observer on the moving spaceship, how do the time on the spaceship $\Delta t_S\prime$ and the time on the Earth $\Delta t_E\prime$ relate to each other?

(f) What can we conclude about the relative passing of time on two different frames that are relatively in motion to one another?

## Solution

**(a)** $\Delta t_E = \frac{2d}{c}$.

**(b)** While the photon travels from the source to the reflector, the spaceship moves by $u\,\Delta t_S/2$. By the Pythagorean theorem,

$$d_\gamma = 2\sqrt{d^2 + \left(\frac{u\,\Delta t_S}{2}\right)^2}$$

**(c)** Light travels at $c$, so $d_\gamma = c\,\Delta t_S$. Then $4d^2 + u^2\Delta t_S^2 = c^2\Delta t_S^2$, which gives

$$\Delta t_S = \frac{2d}{\sqrt{c^2-u^2}} = \frac{2d}{c}\,\frac{1}{\sqrt{1-\beta^2}}$$

**(d)** $\gamma = \frac{1}{\sqrt{1-\beta^2}}$. No speed can exceed $c$, so $\beta < 1$, and therefore $\gamma \geq 1$.

**(e)** $\Delta t_E\prime = \gamma\,\Delta t_S\prime$. By relativity, the spaceship observer sees the Earth flying away with speed $u$, so for that observer time runs slower on the Earth.

**(f)** Time runs slower in a moving frame when observed from a frame at rest, and this is symmetric between the two frames.
