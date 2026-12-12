---
id: ioaajr-22-01-8
title: Grid 8. Spaceship to the Sun
contest: IOAA-jr
year: 2022
round: Theory
topics: [Celestial mechanics]
difficulty: 2
answer: $t \approx 5.6 \cdot 10^6 \text{ s}$
---

## Problem

Grid 8. Spaceship to the Sun
In a future program, NASA plans to launch a spacecraft, aimed directly at the Sun, without a human crew, to gather information, on its way to the Sun, both about all the inner planets and, in particular, about the Sun.
They are known: the distance Earth Sun, $r_{ES}=1.5\cdot10^{11}$ m; the period of the Earth's rotation around the Sun, $T_{E}=3.15\cdot10^{7}$ s; the radius of the Sun, $R_{s}\approx\frac{r_{ES}}{200}.$
If the launch of the spacecraft will be done in such a way that its motion relative to the Sun is a free fall, then the approximate duration of the Earth-Sun flight is:
a) $t\approx3,6\cdot10^{5}$ s; b) $t\approx6,6\cdot10^{6}$ s; c) $t\approx5,6\cdot10^{6}$ s; d) $t\approx4,6\cdot10^{6}$ s.

## Hint

## Solution

![Tux, the Linux mascot](/problems/ioaajr-22-01-8-sol-1.png)

Imagine that a spacecraft is launched from the Earth whose speed in relation to the Sun is slightly lower than the orbital speed of the Earth in relation to the Sun. The ship will evolve around the Sun in an elliptical trajectory, with the Sun in the focus opposite the launch point. The lower this initial speed of the ship, the longer the ellipse on which the spacecraft will evolve around the Sun will be longer. For a certain value of this speed, the spacecraft, in its elliptical motion around the Sun, will touch the surface of the Sun, as shown in Figure 1. In this case, the height of the ship's orbit is equal to the Sun's radius. which we know is:

$$r_{min}=R_{S}\approx\frac{r_{ES}}{200}$$

As a result, the semi-axes of the ship's elliptical orbit, tangent to the Sun's surface, are a and $b<<a$, respectively, so that the small half-axis of this elliptical orbit can be neglected $(b\approx0)$
Under these conditions, the trajectory of the ship in relation to the Sun can be estimated to be rectilinear, joining the launching point of the ship with the Sun, so that the ship will reach the surface of the Sun, in point B, after a free fall towards it.
Conclusion: In order for the ship to fall freely on the surface of the Sun, in point B, after a rectilinear course in relation to it, at the initial moment of its launch from the surface of the Earth, the speed of the ship in relation to the Sun must have been zero.
To meet this condition, it is necessary that at the time of launching the ship from the Earth's surface, a speed relative to the Earth be imprinted on the ship, so that the speed of the ship relative to the Sun is zero.
The Earth's launch velocity relative to Earth must be inversely related to the orientation of the Earth's orbital velocity relative to the Sun, as shown in Figure b in Figure 1, and their modulus must be equal:

$$V_{ES}=\frac{2\pi r_{ES}}{T_{E}}=\frac{2\cdot3,14\cdot1,5\cdot10^{11}\text{ m}}{3,15\cdot10^{7}\text{ s}}\approx3\cdot10^{4}\text{ m/s}=30\text{ km/s}.$$

According to Kepler's third law, it can be written that:

$$\frac{T_{E}^{2}}{r_{ES}^{3}}=\frac{T_{NC}^{2}}{\left(\frac{r_{ES}}{2}\right)^{3}},$$

where $T_{NC}$ is the period of the spacecraft's motion on the elongated elliptical trajectory around the Sun;

$$T_{NC}=\frac{T_{E}}{2\sqrt{2}}$$

so that the duration of the free fall of the ship on the surface of the Sun is:

$$t=\frac{T_{NC}}{2}=\frac{T_{E}}{4\sqrt{2}}\approx5.6\cdot10^{6}\text{ s}.$$
