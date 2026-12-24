---
id: usaaao-25-nao-p-07
title: Planetary defense against asteroid B612
contest: USAAAO
year: 2025
round: NAO
topics: [Celestial mechanics, Planetary science]
difficulty: 5
answer: a) $R_{eff}\approx 1.61R_\oplus$ with $v = 8.8$ km/s, b) $6.5\times10^{16}$ J, c) 12.5 cm/s, d) along or against the velocity, e) 4100 km, f) 7.6 min and $1.37\times10^4$ km, g) $46^\circ$, h) about $1.03R_{eff}$, a narrow miss
numericParts: [{"label": {"en": "(a) Relative velocity $v$", "ro": "(a) Viteza relativă $v$"}, "value": 8.82, "unit": "km/s", "tolerance": 0.015}, {"label": "(a) $R_{eff}$", "value": 10300, "unit": "km", "tolerance": 0.015}, {"label": {"en": "(b) Kinetic energy of the collision", "ro": "(b) Energia cinetică a impactului"}, "value": 6.5e16, "unit": "J", "tolerance": 0.03}, {"label": "(c) $\\Delta v$", "value": 12.5, "unit": "cm/s", "tolerance": 0.02}, {"label": {"en": "(e) Distance $PP'$", "ro": "(e) Distanța $PP'$"}, "value": 4100, "unit": "km", "tolerance": 0.03}, {"label": "(f) $|t'-t|$", "value": 7.65, "unit": "min", "tolerance": 0.03}, {"label": {"en": "(f) Distance of the Earth from $P$ at $t'$", "ro": "(f) Distanța Pământului față de $P$ la momentul $t'$"}, "value": 13700, "unit": "km", "tolerance": 0.03}, {"label": {"en": "(g) Angle to the ecliptic plane", "ro": "(g) Unghiul față de planul eclipticii"}, "value": 46, "unit": "°", "toleranceAbs": 1}, {"label": {"en": "(h) Minimum approach distance $d$", "ro": "(h) Distanța minimă de apropiere $d$"}, "value": 10600, "unit": "km", "tolerance": 0.02}]
---
## Problem
Oh no! Asteroid B612 is on a collision course with the Earth. Its relevant orbital and physical parameters are as follows:

$$
\begin{array}{c|c}
\text{Parameter} & \text{Value} \\
\hline
\text{Semi-major axis } a & 2.00\ \mathrm{AU} \\
\text{Eccentricity } e & 0.50 \\
\text{Inclination } i & 10.0^\circ \\
\text{Argument of perihelion } \omega & 0^\circ \\
\text{Mass } m & 6.40\times10^8\ \mathrm{kg}
\end{array}
$$

![Orbits of the Earth and asteroid B612](/problems/usaaao-25-nao-p-07-orbit.png)

The orbit is shown in the diagram (not to scale). B612's orbit crosses Earth's orbit at B612's perihelion. B612 is currently at its aphelion, and is on a course to impact Earth at B612's next perihelion, half an orbit from now. Specifically, its trajectory puts it on a course to precisely intersect the center of the Earth (if it could pass through the surface). Assume for all parts that Earth is on a circular orbit with zero inclination.

(a) The effect of Earth's gravity can make this problem tricky. But there is a useful simplification that you can make. Consider an asteroid that is approaching Earth at relative velocity $v$. If unperturbed by Earth's gravity, it would pass a distance $b$ from the Earth's center ($b$ is known as the impact parameter). In the presence of Earth's gravity, this trajectory might be deflected so that the asteroid impacts Earth, even if $b$ is larger than $R_\oplus$ (see diagram). The largest $b$ such that the asteroid impacts Earth is called $R_{eff}$, the effective collision radius. Find an expression for $R_{eff}$. What are $v$ and $R_{eff}$ for B612's approach?

![Hyperbolic trajectory of an asteroid with impact parameter b](/problems/usaaao-25-nao-p-07-trajectory.png)

Once we have calculated $R_{eff}$, we can ignore Earth's gravity for the remaining parts by just assuming there will be an impact if $b < R_{eff}$.

(b) If B612 were to hit Earth, what would be the kinetic energy of the collision? For comparison, a typical nuclear explosion has an energy of around $10^{15}$ to $10^{16}$ J.

Thankfully, a spacecraft similar to the 2022 Double Asteroid Redirection Test (DART) mission has just arrived at B612 to impact it at high speed and deflect its trajectory away from Earth. For the rest of this problem, we will determine whether this mission can succeed.

(c) The kinetic deflector is similar to DART, with a moderate upgrade to mass and speed. It has a mass of 2000 kg and will impact B612 with a relative velocity of 10 km/s. DART observed a momentum transfer of about 4 times what would be expected from a fully inelastic collision, due to recoil from ejecta produced by the collision. Assume this collision will have the same enhancement. How much of a change in velocity $\Delta v$ can we expect to impart with this kinetic deflector?

(d) Make the (completely unrealistic) assumption that the kinetic deflector can hit B612 in any direction, and the achievable impact velocity is independent of the direction. What direction(s) would be most effective for deflecting B612 away from the Earth? Justify your reasoning, though you don't need to prove it rigorously.

Given everything you found in parts (a) through (d), we will now determine whether it is possible to deflect B612 so that it misses Earth. Denote the point in the heliocentric reference frame where B612's and Earth's orbits intersect as point $P$, and the time of the collision as $t$ (when B612 and Earth are both at point $P$). It is highly recommended that you draw a picture for the remaining parts.

(e) Before the deflection (which occurs at B612's aphelion), the perihelion of B612's orbit is at point $P$. After the deflection, the new perihelion is at point $P'$. What is the distance between $P'$ and $P$? Is this distance on its own enough for B612 to miss the Earth? Hint: we are doing small perturbations, so make use of first-order Taylor expansions!

(f) After the deflection, B612 reaches point $P'$ at time $t'$. What is $|t'-t|$? Knowing that Earth still reaches point $P$ at time $t$, how far is Earth from point $P$ at time $t'$?

(g) Shift to a reference frame where Earth is at rest as B612 passes by. As seen in this reference frame, what is the angle between B612's trajectory and the ecliptic plane as B612 is approaching Earth? Hint: it's not $10^\circ$.

(h) After the deflection, what is the minimum approach distance $d$ of B612 to Earth? Hints: the closest approach does not occur at time $t'$. Keep using the reference frame from part (g); it makes this part much easier as well. You will need all the results you got in parts (e) through (g). How does this compare to $R_{eff}$? Is the deflection successful?

## Solution
(a) For $b = R_{eff}$ the asteroid just grazes the surface with speed $v_s$. Angular momentum gives $v_sR_\oplus = vR_{eff}$ and energy gives $\frac12v_s^2 - \frac{GM_\oplus}{R_\oplus} = \frac12v^2$. Hence

$$
R_{eff} = R_\oplus\sqrt{1+\frac{2GM_\oplus}{R_\oplus v^2}}
$$

At perihelion the heliocentric speed of B612 is

$$
v_p = \sqrt{GM_\odot\left(\frac{2}{1\ \mathrm{AU}}-\frac{1}{2\ \mathrm{AU}}\right)} = 36.5\ \mathrm{km/s}
$$

at $10^\circ$ to the Earth's velocity of 29.8 km/s. The relative speed is

$$
v = \sqrt{v_p^2+v_\oplus^2-2v_pv_\oplus\cos10^\circ} = 8.8\ \mathrm{km/s}
$$

so $R_{eff} = 1.61R_\oplus = 1.03\times10^4$ km.

(b) The impact speed is $v_s$, so $E = \frac12mv^2 + \frac{GM_\oplus m}{R_\oplus} = 6.5\times10^{16}$ J, comparable to a large nuclear bomb.

(c) A perfectly inelastic collision gives $\Delta v = m_1v_1/m_2 = 3.1$ cm/s. With the factor of 4, $\Delta v = 12.5$ cm/s.

(d) Hit along (or against) the direction of motion. This changes the kinetic energy, and therefore the period, far more than a sideways kick, and a perpendicular kick does not change the orbital angular momentum or move the perihelion or its timing to first order.

(e) The aphelion distance $r_a = 3$ AU is unchanged. The aphelion speed is $v_a = 12.2$ km/s. From the vis-viva equation,

$$
r_p = \frac{r_a^2v_a^2}{2GM_\odot - r_av_a^2}, \qquad \frac{dr_p}{dv_a} = \frac{8}{9}\frac{r_a}{v_a}
$$

so $\Delta r_p\approx 4.10\times10^3$ km $= 0.40R_{eff}$. This alone is not enough.

(f) The period is $T = 2.83$ years, and $dT/dr_p = 3T/(4a)$, so $\Delta T = 15.3$ min. The perihelion time changes by half of this, $|t'-t| = 7.6$ min. In that time the Earth moves $d_\oplus = 1.37\times10^4$ km.

(g) By the sine rule for the velocity triangle,

$$
\sin\theta = \sin10^\circ\,\frac{36.5}{8.8} \implies \theta = 46^\circ
$$

(h) In the Earth's frame the trajectory is shifted by $d_\oplus$ along the direction of the Earth's orbit, which gives a perpendicular miss distance $d_\perp = d_\oplus\sin\theta = 9.86\times10^3$ km $= 0.96R_{eff}$. The orbit is also shifted radially by $\Delta r_p$, perpendicular to both, so

$$
d = \sqrt{d_\perp^2+\Delta r_p^2} = 1.06\times10^4\ \mathrm{km}\approx 1.03R_{eff}
$$

which is just barely enough for B612 to miss the Earth. The mission succeeds.
