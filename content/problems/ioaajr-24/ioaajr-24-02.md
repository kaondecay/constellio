---

id: ioaajr-24-02

title: Elliptic Orbit Energy and Velocity Ratio

contest: IOAA-jr

year: 2024

round: Theory

topics: [Celestial Mechanics, Orbital Mechanics, Energy Conservation]

difficulty: 3

answer: $E_{\text{tot}} = -\frac{GMm}{2a}$; $\frac{v_p}{v_a} = \frac{1+e}{1-e}$

---



## Problem



Starting from the law of conservation of energy, derive an expression for the total mechanical energy of a body of mass $m$ on an elliptical orbit, in terms of $G$, the mass of the object being orbited ($M$) and the semi-major axis of the orbit $a$. Use your derivation to then find the ratio of the speeds at perihelion and aphelion, for an object that has an orbit with eccentricity $e$.



## Hint







## Solution



$r_{p}=a(1-e)$ is the perihelion distance. $r_{a}=a(1+e)$ is the aphelion distance. Use the law of conservation of energy to get:

$$E=-\frac{GMm}{r_{p}}+\frac{mv_{p}^{2}}{2}=-\frac{GMm}{r_{a}}+\frac{mv_{a}^{2}}{2}$$

From the conservation of angular momentum,

$$mv_{a}r_{a}=mv_{p}r_{p}$$

Substitute velocities and rearrange the first equation to get (alternative expression making $v_{p}$ the subject is also possible and correct):

$$v_{a}^{2}\left(1-\frac{r_{a}^{2}}{r_{p}^{2}}\right)=2GM\left(\frac{1}{r_{a}}-\frac{1}{r_{p}}\right)$$

Then, substitute this into the equation for the total mechanical energy:

$$E=\frac{-GMm}{r_{a}}+\frac{GMmr_{p}^{2}}{r_{p}^{2}-r_{a}^{2}}\left(\frac{r_{p}-r_{a}}{r_{a}r_{p}}\right)$$

Which gives (after simplifying or any equivalent formulation):

$$E=\frac{-GMm}{2a}\left(\frac{2}{1+e}-\frac{1-e}{1+e}\right)$$

Finally giving us:

$$E=-\frac{GMm}{2a}$$

Substitute $r_{a}$ and $r_{p}$ in the energy equations to get:

$$\frac{v_{p}}{v_{a}}=\frac{1+e}{1-e}$$

(or use the conservation of angular momentum directly).

---
