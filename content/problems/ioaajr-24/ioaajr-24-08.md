---

id: ioaajr-24-08

title: Rise Time and Separation of Star Sagarmatha

contest: IOAA-jr

year: 2024

round: Theory

topics: [Spherical astronomy, Coordinates, Time]

difficulty: 3

answer: $t_{\text{rise}} = 6:10\text{ AM}$; $\Delta\theta = 4.92^{\circ}$

numericParts: [{"label": {"en": "2. Angular separation", "ro": "2. Separarea unghiulară"}, "value": 4.92, "unit": "°", "tolerance": 0.02}]

---



## Problem



As we saw in the group competition, Nepal got the chance to name a star in the constellation of Leo. The name given to that star is Sagarmatha. The coordinates of this star are $\alpha=11^{\text{h}}35^{\text{m}}52^{\text{s}}$, $\delta=-4^{\circ}45^{\prime}21^{\prime\prime}$. Given that the Autumnal equinox for the year 2024 happened on Sep 22 at 6:28 pm Nepal time, and neglecting the effects of atmospheric refraction,

1. Find the rise time of Sagarmatha as seen from Kathmandu on $6^{\text{th}}$ October 2024. (Note: The rise time here refers to local time in Kathmandu)
2. We want to find Sagarmatha through a telescope. Since Sagarmatha is too faint, we first point to $\rho$ Leo ($\alpha=11^{\text{h}}16^{\text{m}}38^{\text{s}}$, $\delta=-3^{\circ}38^{\prime}58^{\prime\prime}$). Find angular separation between $\rho$ Leo and Sagarmatha.



## Hint







## Solution



1. At rise, altitude $a=0$.

$$\sin(a)=\sin(\phi)\sin(\delta)+\cos(\phi)\cos(\delta)\cos(H)$$

$$\cos(H)=-\tan(\phi)\tan(\delta)$$

Solve for $H$ to get $H=5\text{ hours } 49\text{ minutes } 59\text{ seconds}$.

$$t_{\text{rise}}=12\text{pm}-H=6:10\text{ am}$$

2. Since the stars are very close, you can use planar geometry to solve this problem:

$$d=\sqrt{(\Delta\alpha\cos\delta)^{2}+(\Delta\delta)^{2}}$$

Substitute $\Delta\alpha=0.08376\text{ rad}$ and $\Delta\delta=0.01927\text{ rad}$.
Solving in the original equation, obtain $d=0.08595\text{ rad}$ or in degrees, $4.92^{\circ}$.

---
