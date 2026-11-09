---

id: ioaajr-24-09

title: Free Fall and Escape Velocity in a Uniform Gas Cloud

contest: IOAA-jr

year: 2024

round: Theory

topics: [Celestial Mechanics, Gravitational Potential, Escape Velocity]

difficulty: 4

answer: $t_{\text{return}} = \sqrt{\frac{3\pi}{G\rho}}$; $v_{\text{esc}} = 2R\sqrt{G\pi\rho}$

---



## Problem



Suppose you are travelling on a spacecraft that encounters a uniformly spherically distributed gas cloud with radius $R$, and volume density $\rho$. At your moment of approach, you decelarate till you are at rest with respect to the gas cloud and then turn off your engines. You may neglect gas friction in this problem.

*Note: Gravitational Potential inside the uniform solid sphere is given by
$$V(r)=-\frac{GM}{R^{3}}\left(\frac{3R^{2}}{2}-\frac{r^{2}}{2}\right)$$
where $r$ is the distance from the center of the gas cloud. You may also find the following fact useful. For an equation of the form $a=-k^{2}r$, where $k$ is some constant and $a$ is acceleration, the time period of the oscillation is given by: $T=\frac{2\pi}{k}$.

1. Once inside the gas cloud, how long will it take you to return to your original position if you are in free fall inside the cloud?
2. Start from the law of conservation of energy. Suppose you are tired of being inside the gas cloud after investigating it for a while and want to escape it (to infinity). What is your required speed if you are initially located in the center of the cloud and are at rest?



## Hint







## Solution



1. Notice that the expression for the acceleration due to gravity inside the cloud becomes:

$$a=-\frac{4}{3}G\pi\rho r$$

which can be expressed as:

$$a=-k^{2}r \quad \text{where:} \quad k=\sqrt{\frac{4}{3}G\pi\rho}$$

This is the equation for a harmonic oscillator. The time period is given by:

$$T=\frac{2\pi}{k}$$

which simplifies to:

$$T=\sqrt{\frac{3\pi}{G\rho}}$$

2. From the expression of $V$, the potential difference between $r=R$ and $r=0$ is given by $\Delta V_{\text{int}}=\frac{GM}{2R}$.

To escape:

$$\frac{1}{2}mv_{\text{esc}}^{2}-\frac{4}{3}Gm\rho\pi R^{2}-\Delta V_{\text{int}}=0$$

Collecting terms and simplifying in terms of $v_{\text{esc}}$:

$$v_{\text{esc}}=2R\sqrt{G\pi\rho}$$

---
