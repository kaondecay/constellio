---
id: ioaajr-22-03
title: Problem 2. The rocket that destroys the threatening asteroid
contest: IOAA-jr
year: 2022
round: Theory
topics: [Kinematics, Celestial Mechanics]
difficulty: 3
answer: $\sin\beta = \frac{\sin\alpha \cdot \cos\alpha}{\sqrt{1 - 2\cdot\frac{v_N}{v_A}\cdot\sin^2\alpha\cdot\cos\alpha}}$
---

## Problem

Problem 2. The rocket that destroys the threatening asteroid
With the help of a rocket, R, launched from a spaceship, N, an asteroid, A, must be destroyed, approaching the Earth threateningly, coming right in the direction of the center of the Earth, as shown in the drawing in Figure 1. There are positions of the ship spacecraft, N and the asteroid A, respectively, at the time of the launch of the rocket R, to meet the asteroid A, when the speed of the spacecraft, N, relative to Earth, is constant, $\vec{v}_{N}$, oriented along the spacecraft line - asteroid, and the speed of asteroid A, relative to Earth, is considered constant, $\vec{v}_{A}$, its direction forming an angle $\alpha$ with the direction of the spacecraft, N.
During the flight of the rocket, from its launch to the impact with the asteroid, it is considered that the Earth, relative to the Sun, is at rest, and the movements of the rocket, R, the spacecraft, N, and the asteroid, A, are rectilinear and uniform movements.


![Tux, the Linux mascot](/problems/ioaajr-22-03-1.png)


Knowing that the direction of the rocket launching R was chosen in such a way that the duration of the rocket's movement, R, from launch to impact with asteroid A, is minimal, determine the angle $\beta$, at which the rocket R was launched, relative to the direction of movement spacecraft, N;

## Hint

## Solution

Reaching the target, asteroid A, by the rocket R, is done in a minimum time, if the direction of absolute displacement of the rocket R, ie the direction of movement NC, is perpendicular to the direction of absolute movement of asteroid A, ie the direction of movement AC, as indicated the drawing in Figure 2, which shows:

![Tux, the Linux mascot](/problems/ioaajr-22-03-2.png)

$$D=v_{A}\cdot t_{min}=L\cdot\cos\alpha;$$

$$d=v_{R}\cdot t_{min}=L\cdot\sin\alpha,$$

where $v_{R}$ is the absolute speed of the R rocket, from the moment of its launch;

$$t_{min}=\frac{L\cdot\cos\alpha}{v_{A}}; \quad t_{min}=\frac{L\cdot\sin\alpha}{v_{R}}$$

$$\frac{L\cdot\cos\alpha}{v_{A}}=\frac{L\cdot\sin\alpha}{v_{R}}; \quad \frac{\cos\alpha}{v_{A}}=\frac{\sin\alpha}{v_{R}};$$

$$v_{R}=v_{A}\cdot\tan\alpha,$$

where $v_{R}$ is the absolute speed of the rocket, after launch;

$$\vec{v}_{RN}=\vec{v}_{R}-\vec{v}_{N}$$

where $\vec{v}_{RN}$ is the relative speed of the rocket R, relative to the spacecraft N;

$$v_{RN}^{2}=v_{R}^{2}+v_{N}^{2}-2\cdot v_{R}\cdot v_{N}\cdot\cos(90^{0}-\alpha),$$

$$v_{RN}^{2}=v_{R}^{2}+v_{N}^{2}-2\cdot v_{R}\cdot v_{N}\cdot\sin\alpha;$$

$$v_{R}\cdot\cos\alpha=v_{RN}\cdot\cos(\beta-90^{0}),$$

where $\beta$ is the angle at which the rocket R is launched from the spacecraft, N, relative to the flight direction of the spacecraft, N;

$$v_{R}\cdot\cos\alpha=v_{RN}\cdot\sin\beta$$

$$\sin\beta=\frac{v_{R}}{v_{RN}}\cdot\cos\alpha;$$

$$v_{R}=v_{A}\cdot\tan\alpha;$$

$$\sin\beta=\frac{v_{A}\cdot\tan\alpha}{v_{RN}}\cdot\cos\alpha=\frac{v_{A}}{v_{RN}}\cdot\frac{\sin\alpha}{\cos\alpha}\cdot\cos\alpha;$$

$$\sin\beta=\frac{v_{A}}{v_{RN}}\cdot\sin\alpha;$$

$$v_{RN}^{2}=v_{R}^{2}+v_{N}^{2}-2\cdot v_{R}\cdot v_{N}\cdot\sin\alpha;$$

$$v_{R}=v_{A}\cdot\tan\alpha;$$

$$v_{RN}^{2}=v_{A}^{2}\cdot\frac{\sin^{2}\alpha}{\cos^{2}\alpha}+v_{N}^{2}-2\cdot v_{A}\cdot\frac{\sin\alpha}{\cos\alpha}\cdot v_{N}\cdot\sin\alpha;$$

$$v_{RN}^{2}=v_{A}^{2}\cdot\left(\frac{\sin^{2}\alpha}{\cos^{2}\alpha}+1\right)-2\cdot v_{A}\cdot\frac{\sin^{2}\alpha}{\cos\alpha}\cdot v_{N};$$

$$v_{RN}^{2}=v_{A}^{2}\cdot\frac{1}{\cos^{2}\alpha}-2\cdot v_{A}\cdot v_{N}\cdot\frac{\sin^{2}\alpha}{\cos\alpha};$$

$$v_{RN}=v_{A}\cdot\sqrt{\frac{1}{\cos^{2}\alpha}-2\cdot\frac{v_{N}}{v_{A}}\cdot\frac{\sin^{2}\alpha}{\cos\alpha}};$$

$$v_{RN}=v_{A}\cdot\sqrt{\frac{1}{\cos^{2}\alpha}-2\cdot\frac{v_{N}}{v_{A}}\cdot\frac{\cos\alpha\cdot\sin^{2}\alpha}{\cos^{2}\alpha}};$$

$$v_{RN}=\frac{v_{A}}{\cos\alpha}\cdot\sqrt{1-2\cdot\frac{v_{N}}{v_{A}}\cdot\sin^{2}\alpha\cdot\cos\alpha},$$

representing the relative speed of the rocket R, relative to the spacecraft N;

$$\sin\beta=\frac{v_{R}}{v_{RN}}\cdot\cos\alpha;$$

$$v_{R}=v_{A}\cdot\tan\alpha;$$

$$v_{RN}=\frac{v_{A}}{\cos\alpha}\cdot\sqrt{1-2\cdot\frac{v_{N}}{v_{A}}\cdot\sin^{2}\alpha\cdot\cos\alpha};$$

$$\sin\beta=\frac{v_{A}\cdot\frac{\sin\alpha}{\cos\alpha}}{\frac{v_{A}}{\cos\alpha}\cdot\sqrt{1-2\cdot\frac{v_{N}}{v_{A}}\cdot\sin^{2}\alpha\cdot\cos\alpha}}\cdot\cos\alpha;$$

$$\sin\beta=\frac{\sin\alpha\cdot\cos\alpha}{\sqrt{1-2\cdot\frac{v_{N}}{v_{A}}\cdot\sin^{2}\alpha\cdot\cos\alpha}},$$

$\beta$ being the angle at which the rocket R is launched from the spacecraft, N, relative to the direction of flight of the spacecraft, N, to destroy the asteroid.
