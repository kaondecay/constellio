---
id: usaaao-22-nao-p-08
title: The orbit of JWST around the L2 point
contest: USAAAO
year: 2022
round: NAO
topics: [Celestial mechanics, Instruments]
difficulty: 5
answer: b) $R\sqrt[3]{m/3M} \approx 1.50\times10^6$ km, c) $\approx 1.34\times10^4$ km, d) $\frac{GM}{R^3}(9\delta x\,\hat i - 3\delta y\,\hat j)$, f) $\approx 0.28$ N
numericParts: [{"label": {"en": "(b) Distance of $L_2$ from the Earth", "ro": "(b) Distanța de la Pământ la $L_2$"}, "value": 1500000, "unit": "km", "tolerance": 0.01}, {"label": {"en": "(c) Smallest orbital radius $r$ outside the shadow", "ro": "(c) Raza minimă $r$ a orbitei în afara umbrei"}, "value": 13400, "unit": "km", "tolerance": 0.02}, {"label": {"en": "(f) Average force", "ro": "(f) Forța medie"}, "value": 0.284, "unit": "N", "tolerance": 0.03}]
---

## Problem

For his upcoming Astrophysics Club presentation, Will researches the recently launched James Webb Space Telescope (JWST), the next-generation telescope designed as the successor of the Hubble Space Telescope. The largest space telescope ever built, the JWST uses its large collecting area to observe in the infrared spectrum. It orbits around the $L_2$ Lagrange point of the Earth-Sun system. Lagrange points are equilibrium points for a small body in the Earth-Sun system; $L_2$ is the point on the Earth-Sun line located beyond Earth's orbit.

In the problem, let $M$ and $m$ be the mass of the Sun and Earth, respectively, with $M \gg m$. Additionally, consider the Sun's and Earth's radius to be $R_\odot$ and $R_\oplus$ respectively, and the Earth to orbit the Sun in a perfectly circular orbit of radius $R$.

(a) The orbit of JWST was designed to circle around $L_2$ in a big enough orbit to avoid Earth's shadow. What is the benefit of i) being at a Lagrangian point and ii) avoiding Earth's shadow?

(b) Taking first order approximations, about how far is $L_2$ from Earth? Express your answer both in terms of the variables defined and numerically, in km.

(c) In the rotating reference frame in which the Earth and the Sun are stationary, JWST orbits $L_2$ in the plane perpendicular to the Earth-Sun line that passes through $L_2$. If JWST orbits in a circle of radius $r$ around $L_2$ in this frame, what is the minimum $r$ that avoids the Earth's shadow at all times? Express your answer both in terms of the variables defined and numerically, in km.

(d) Consider a scenario where JWST is stationary in the aforementioned rotating reference frame and has a small displacement $\delta\mathbf r = \delta x\,\hat i + \delta y\,\hat j$ relative to $L_2$, where $\hat i$ is the unit vector along the Earth-Sun line away from the Sun and $\hat j$ is a unit vector perpendicular to $\hat i$. Both $\hat i$ and $\hat j$ are stationary in the rotating frame. To first order (i.e. assuming $|\delta\mathbf r| \ll x$, where $x$ is the Earth-$L_2$ distance), what is the acceleration of JWST in the rotating frame?

(e) The presence of the Coriolis force in the rotating reference frame destabilizes orbits around $L_1$, $L_2$, and $L_3$ while stabilizing orbits around $L_4$ and $L_5$. **Disregarding the Coriolis force for this part only**, are orbits stable around $L_2$ when there is no Coriolis force? Is this result generalizable? In other words, what can be said about the stability of orbits around an arbitrary, stationary point where there are no masses within the orbit and no fictitious forces involved?

(f) Suppose JWST orbits in the circle described in part (c) with a constant speed and an orbital radius of 500,000 km. Suppose further that the jet propulsion of the JWST is programmed to counteract only the Coriolis force; the rest of JWST's motion is due to the natural gravitational dynamics at $L_2$. Using the assumption that the first order expression derived in (d) still applies, if JWST has a mass of 6500 kg, what is the average magnitude of the force over a long period of time? The following averages (calculated from 0 to $2\pi$) might be helpful:

$$\overline{|\sin x|} = \frac{2}{\pi}, \qquad \overline{\sin^2 x} = \frac12, \qquad \overline{|\sin^3 x|} = \frac{4}{3\pi}$$

For reference, the magnitude of the Coriolis force is given as $|\mathbf F| = 2m|\boldsymbol\omega\times\mathbf v|$.

## Solution

**(a)** i) A Lagrangian point is stationary with respect to the Earth and the Sun, so little fuel is needed to keep the telescope there. ii) Outside Earth's shadow JWST always receives the Sun's power.

**(b)** With $x \ll R$ the Earth-$L_2$ distance and $\omega^2 = GM/R^3$,

$$\frac{GM}{(R+x)^2} + \frac{Gm}{x^2} = \omega^2(R+x)$$

The binomial approximation gives $\frac{GM}{R^2}\left(1-\frac{2x}{R}\right) + \frac{Gm}{x^2} \approx \frac{GM}{R^2}\left(1+\frac xR\right)$, so

$$x = R\sqrt[3]{\frac{m}{3M}} \approx 1.50\times10^6\ \text{km}$$

**(c)** JWST must lie outside the cone defined by the common internal tangents of the Sun and Earth (the boundary of the penumbra), whose half-angle $\theta$ satisfies $\sin\theta = (R_\odot+R_\oplus)/R$. This gives

$$r_{min} = \frac{(R+x)R_\oplus + xR_\odot}{\sqrt{R^2-(R_\odot+R_\oplus)^2}} \approx R_\oplus + \frac{x(R_\odot+R_\oplus)}{R} \approx 1.34\times10^4\ \text{km}$$

**(d)** Forces balance at $L_2$, so only first order changes matter. For each body the change in gravitational field is tidal: stretching by $+2GM_b\,\delta x/d^3$ along $\hat i$ and compression by $-GM_b\,\delta y/d^3$ along $\hat j$. The centrifugal acceleration changes by $\omega^2\delta\mathbf r$. Hence

$$\mathbf a = \left(\frac{GM}{(R+x)^3} + \frac{Gm}{x^3}\right)(2\delta x\,\hat i - \delta y\,\hat j) + \frac{GM}{R^3}(\delta x\,\hat i + \delta y\,\hat j)$$

With $x = R\sqrt[3]{m/3M}$ one has $Gm/x^3 = 3GM/R^3$, so

$$\mathbf a \approx \frac{GM}{R^3}\left(9\delta x\,\hat i - 3\delta y\,\hat j\right)$$

**(e)** A displacement along $\hat i$ gives a force in the same direction, so orbits are unstable. This is general: by Gauss's law the flux of gravitational field through a closed surface containing no mass is zero, so the force cannot point inward for displacements in every direction.

**(f)** Setting the restoring acceleration from (d) equal to the centripetal acceleration, $\frac{3GM}{R^3}r = \frac{v^2}{r}$, gives $v = r\sqrt{3GM/R^3}$. Then $|F| = 2m\omega v|\sin\theta|$ with $\theta$ the angle between $\mathbf v$ and $\boldsymbol\omega$, which sweeps through all values. Averaging,

$$\overline{|F|} = \frac{4\sqrt3\,GMmr}{\pi R^3} \approx 0.28\ \text{N}$$

(This follows the problem's simplification of using the in-plane value $-3GM/R^3$ for the whole circle.)
