=== onaa-21-j-g-01
A satellite moves on a circular orbit around the Earth. If at its altitude the Earth's gravitational pull on it is $n$ times weaker than when it was on the ground, its orbital speed is:

Given: the Earth's radius $R$ and the gravitational acceleration at the ground $g_0$.

## Choices
- $v = \dfrac{1}{2}\sqrt{\dfrac{g_0 R}{\sqrt{n}}}$
- $v = \sqrt{\dfrac{g_0 R}{\sqrt{n}}}$
- $v = \sqrt{\dfrac{g_0 R}{n}}$
- $v = \sqrt{\dfrac{2 g_0 R}{\sqrt{n}}}$

## Solution
On the ground, $F_0 = K\dfrac{mM}{R^2} = mg_0$. At the orbital radius $r$ the force is $n$ times weaker: $K\dfrac{mM}{r^2} = \dfrac{F_0}{n}$, so $r = R\sqrt{n}$.

Gravity provides the centripetal force, $m\dfrac{v^2}{r} = K\dfrac{mM}{r^2}$, so
$$v^2 = \frac{KM}{r} = \frac{g_0 R^2}{R\sqrt{n}} = \frac{g_0 R}{\sqrt{n}}.$$

Correct answer: **b**.

=== onaa-21-j-g-02
A comet orbits the Sun with period $T_c$, and its minimum distance from the Sun is $r_{c,\min}$. Its maximum distance from the Sun is then:

Given: the radius of the Earth's circular orbit around the Sun, $r_P$, and the Earth's orbital period, $T_P$. Also $m_{comet} \ll M_{Sun}$ and $m_{Earth} \ll M_{Sun}$.

## Choices
- $r_{c,\max} = \dfrac{1}{2}\, r_P \sqrt[3]{\dfrac{T_c^2}{T_P^2}} - r_{c,\min}$
- $r_{c,\max} = 2 r_P \sqrt[3]{\dfrac{T_c^2}{2 T_P^2}} - r_{c,\min}$
- $r_{c,\max} = r_P \sqrt[3]{\dfrac{T_c^2}{T_P^2}} - r_{c,\min}$
- $r_{c,\max} = 2 r_P \sqrt[3]{\dfrac{T_c^2}{T_P^2}} - r_{c,\min}$

## Solution
The comet's semi-major axis is $a_c = \dfrac{r_{c,\min} + r_{c,\max}}{2}$. Kepler's third law for the comet and for the Earth (both with negligible mass compared with the Sun) gives
$$\frac{T_c^2}{a_c^3} = \frac{T_P^2}{r_P^3} \;\Rightarrow\; a_c = r_P \sqrt[3]{\frac{T_c^2}{T_P^2}}.$$
So $r_{c,\max} = 2a_c - r_{c,\min} = 2 r_P \sqrt[3]{\dfrac{T_c^2}{T_P^2}} - r_{c,\min}$.

Correct answer: **d**.

=== onaa-21-j-g-03
A star $\Sigma$ has luminosity $L_\Sigma = 100 L_S$, where $L_S$ is the Sun's luminosity, and surface temperature $T_\Sigma = \dfrac{1}{2} T_S$, where $T_S$ is the Sun's surface temperature.

How does the radius of $\Sigma$ compare with the Sun's?

## Choices
- $R_\Sigma / R_S = 10$
- $R_\Sigma / R_S = 20$
- $R_\Sigma / R_S = 40$
- $R_\Sigma / R_S = 60$

## Solution
By the Stefan-Boltzmann law, $L = 4\pi R^2 \sigma T^4$, so
$$\frac{L_\Sigma}{L_S} = \frac{R_\Sigma^2}{R_S^2}\cdot\frac{T_\Sigma^4}{T_S^4} = 100 \;\Rightarrow\; \frac{R_\Sigma^2}{R_S^2} = 100 \cdot 2^4 = 1600,$$
and $R_\Sigma / R_S = 40$.

Correct answer: **c**.

=== onaa-21-j-g-04
An artificial satellite orbits the Earth on a circular orbit in the equatorial plane, in the same direction as the Earth's rotation. It returns above the same point of the equator every $T = 2T_P$, where $T_P$ is the Earth's rotation period. If the Earth's radius is $R$ and the gravitational acceleration at the ground is $g_0$, the radius of the satellite's orbit is:

## Choices
- $r = \sqrt[3]{\dfrac{R^2 g_0 T_P^2}{4\pi^2}}$
- $r = \sqrt[3]{\dfrac{R^2 g_0 T_P^2}{9\pi^2}}$
- $r = \sqrt[3]{\dfrac{R^2 g_0 T_P^2}{3\pi^2}}$
- $r = \sqrt[3]{\dfrac{R^2 g_0 T_P^2}{\pi^2}}$

## Solution
The satellite turns the same way as the Earth and comes back over the same point every $T = 2T_P$, so it is faster than the Earth, with relative angular velocity $\omega_S - \omega_P = \dfrac{2\pi}{T} = \dfrac{\pi}{T_P}$. With $\omega_P = \dfrac{2\pi}{T_P}$:
$$\omega_S = \frac{2\pi}{T_P} + \frac{\pi}{T_P} = \frac{3\pi}{T_P}.$$
From $\omega_S^2 r = \dfrac{KM}{r^2} = \dfrac{g_0 R^2}{r^2}$:
$$r^3 = \frac{g_0 R^2}{\omega_S^2} = \frac{g_0 R^2 T_P^2}{9\pi^2}.$$

Correct answer: **b**.

=== onaa-21-j-g-05
In their apparent motion on the geocentric celestial sphere, the planets beyond the Earth's orbit stay within the zodiac:

## Choices
- Only near the Sun
- Only in the zodiac constellations opposite the Sun
- Either near the Sun or in the zodiac constellations opposite the Sun
- Randomly distributed

## Solution
The outer planets orbit close to the plane of the ecliptic, so they stay in the zodiac constellations. Their elongation from the Sun can take any value: at conjunction the planet is near the Sun, at opposition in the constellation opposite the Sun, with every position in between.

Correct answer: **c**.

=== onaa-21-j-g-06
When Mars, the Earth and the Sun are lined up, Mars is said to be at opposition. A great opposition of Mars happens when the Earth-Mars distance is smallest. Take the Earth's orbit to be a circle and Mars' orbit an ellipse. Mars completes one orbit around the Sun in 687 Earth days.

After how long does a great opposition of Mars repeat, and how many orbits does Mars complete in that time?

## Choices
- $t = 12$ years and $n = 6$ orbits
- $t = 14$ years and $n = 12$ orbits
- $t = 10$ years and $n = 10$ orbits
- $t = 15$ years and $n = 8$ orbits

## Solution
A great opposition repeats when Mars is back at perihelion exactly at an opposition, that is, after a whole number $k$ of years (Earth orbits) in which Mars completes almost a whole number $n$ of orbits:
$$n = \frac{365\,k}{687}.$$
For $k = 15$ years, $n = \dfrac{15 \cdot 365}{687} \approx 7.97 \approx 8$ orbits. The other choices are far from whole numbers ($k=12 \to 6.4$; $k=14 \to 7.4$; $k=10 \to 5.3$).

Correct answer: **d**.

=== onaa-21-j-g-08
If the total mechanical energy of the satellite-Earth system is $E$ and the satellite's angular momentum about the Earth's center is $L$, the semi-axes of the satellite's elliptical orbit are:

## Choices
- $a = -\dfrac{KmM}{2E}$; $\; b = \dfrac{L}{\sqrt{-2mE}}$
- $a = -\dfrac{KmM}{E}$; $\; b = \dfrac{L}{\sqrt{-mE}}$
- $a = +\dfrac{KmM}{2E}$; $\; b = \dfrac{L}{\sqrt{2mE}}$
- $a = \dfrac{KmM}{E}$; $\; b = \dfrac{L}{\sqrt{-3mE}}$

## Solution
For an elliptical orbit $E<0$ and $E = -\dfrac{KmM}{2a}$, so $a = -\dfrac{KmM}{2E}$. The angular momentum is $L = m\sqrt{KMa(1-e^2)} = m\sqrt{KM}\,\dfrac{b}{\sqrt{a}}$, so
$$b = \frac{L\sqrt{a}}{m\sqrt{KM}} = \frac{L}{\sqrt{-2mE}}.$$

Correct answer: **a**.

=== onaa-21-j-g-09
Mission control decides that a satellite of mass $m$, on a circular orbit of radius $r$ around the Earth, should leave its orbit and continue so that its velocity vector, as it was when the command reached its thrusters, stays constant.

How does the Earth's gravitational pull on the satellite depend on time from the moment it leaves the circular orbit?

Given: $M$, the mass of the Earth, and $K$, the gravitational constant.

## Choices
- $F_g = \dfrac{mr}{\dfrac{2r^3}{KM} + t^2}$
- $F_g = \dfrac{mr}{\dfrac{r^3}{2KM} + t^2}$
- $F_g = \dfrac{mr}{\dfrac{r^3}{KM} + t^2}$
- $F_g = \dfrac{mr}{\dfrac{r^3}{KM} - t^2}$

## Solution
The velocity stays constant as a vector, so the motion is uniform and straight, at the orbital speed on the circle of radius $r$: $v^2 = \dfrac{KM}{r}$. The velocity is tangent to the orbit, so at time $t$ the distance from the Earth's center is
$$\rho^2 = r^2 + v^2 t^2 = r^2 + \frac{KM}{r}\,t^2.$$
Then
$$F_g = \frac{KMm}{\rho^2} = \frac{KMm}{r^2 + \dfrac{KM}{r}t^2} = \frac{mr}{\dfrac{r^3}{KM} + t^2}.$$

Correct answer: **c**.

=== onaa-21-j-g-10
The two components of a binary star have apparent magnitudes $m_1 = 3$ and $m_2 = 4$. The combined apparent magnitude $m$ of the binary is:

## Choices
- $m = 1.824$
- $m = 3.435$
- $m = 2.625$
- $m = 3.013$

## Solution
The fluxes add up, $F = F_1 + F_2$:
$$10^{-0.4m} = 10^{-0.4m_1} + 10^{-0.4m_2} = 10^{-1.2} + 10^{-1.6} \approx 0.0882,$$
so $m = -2.5\lg(0.0882) \approx 2.64$. The closest choice is $2.625$ (choice **c**); the others are much farther away.

Correct answer: **c**.

=== onaa-21-s-g-02
A star system has five planets moving on concentric circular orbits around a star, at distances $R_1$, $2R_1$, $4R_1$, $5R_1$ and $6R_1$ from the star. The pair of planets whose orbital periods have a ratio of about $5.2$ is:

## Choices
- Planets 2 and 1
- Planets 4 and 1
- Planets 5 and 2
- Planets 5 and 4

## Solution
By Kepler's third law, $\dfrac{T_i}{T_j} = \left(\dfrac{R_i}{R_j}\right)^{3/2}$. A ratio of $5.2$ corresponds to a radius ratio of $5.2^{2/3} \approx 3$, and the only such pair is planet 5 ($6R_1$) and planet 2 ($2R_1$):
$$\frac{T_5}{T_2} = \left(\frac{6R_1}{2R_1}\right)^{3/2} = 3^{3/2} = 5.196 \approx 5.2.$$

Correct answer: **c**.

=== onaa-21-s-g-04
One spaceflight project proposed a craft with a flat solar panel of area $S$. The panel opens when the craft is on the Earth's orbit around the Sun, of radius $r_P$. The pressure of sunlight on the panel, once it is open and the craft is still on the Earth's orbit, is $p$. The panel always faces the Sun's rays perpendicularly.

The Sun's gravity on the craft combined with the push of sunlight, once the panel is open and the craft is still on the Earth's orbit, is equivalent to the gravity of an effective Sun with an effective mass:

where $M_S$ is the mass of the Sun, $K$ the gravitational constant and $m$ the mass of the craft.

## Choices
- $M_{S,eff} = M_S - \dfrac{pSr_P^2}{2Km}$
- $M_{S,eff} = M_S - \dfrac{pSr_P^2}{Km}$
- $M_{S,eff} = M_S - \dfrac{2pSr_P^2}{Km}$
- $M_{S,eff} = M_S - \dfrac{pSr_P^2}{4Km}$

## Solution
The radiation pressure force is $F_{rad} = pS$, pointing away from the Sun (against gravity). The net force is
$$F = K\frac{M_S m}{r_P^2} - pS = K\frac{M_{S,eff}\, m}{r_P^2} \;\Rightarrow\; M_{S,eff} = M_S - \frac{pSr_P^2}{Km}.$$

Correct answer: **b**.

=== onaa-21-s-g-05
The components of a binary star, $S$ and $\Sigma$, with masses $m_1$ and $m_2 > m_1$, move under their mutual gravity so that the distance $r$ between their centers stays constant.

The relative speed $v_{rel}$ of the secondary $S$ with respect to the primary $\Sigma$ is then:

Given: the gravitational constant $K$. The center of mass is at rest relative to an observer on Earth.

## Choices
- $v_{rel} = \sqrt{K\dfrac{m_1 + m_2}{r}}$
- $v_{rel} = \sqrt{K\dfrac{m_1 + m_2}{2r}}$
- $v_{rel} = \sqrt{2K\dfrac{m_1 + m_2}{r}}$
- $v_{rel} = \sqrt{K\dfrac{m_1 - m_2}{r}}$

## Solution
A constant distance means circular orbits around the center of mass with the same angular velocity $\omega$: $v_1 = \omega r_1$, $v_2 = \omega r_2$, $r_1 + r_2 = r$. The relative speed is $v_{rel} = v_1 + v_2 = \omega r$. From $m_1 \omega^2 r_1 = m_2\omega^2 r_2 = \dfrac{Km_1m_2}{r^2}$ we get $\omega^2 r^3 = K(m_1 + m_2)$, so
$$v_{rel}^2 = \omega^2 r^2 = K\frac{m_1 + m_2}{r}.$$

Correct answer: **a**.

=== onaa-21-s-g-06
Two satellites move on the same elliptical orbit, very close together (compared with the Earth's radius $R_0$). Their separation changes periodically (with period $T$) from $L_1$ to $L_2$, values that correspond to positions of the pair symmetric about the major axis of the ellipse, as shown in figure 1.

Since the satellites are very close together, the two elliptical sectors can be approximated by triangles.

![Fig. 1: elliptical orbit with the Earth at focus P, the pair S1', S2' at distance L1 near apogee and the pair S1'', S2'' at distance L2 near perigee](/problems/onaa-21-s-g-06-sateliti.png)

The minimum and maximum distances, $r_{\min}$ and $r_{\max}$, from the Earth's center to the segment joining the two satellites are:

Given: the gravitational acceleration at the ground, $g_0$.

## Choices
- $r_{\min} = \dfrac{L_2}{L_1 + L_2}\sqrt[3]{\dfrac{2T^2R_0^2g_0}{\pi^2}}$; $\; r_{\max} = \dfrac{L_1}{L_1 + L_2}\sqrt[3]{\dfrac{2T^2R_0^2g_0}{\pi^2}}$
- $r_{\min} = \dfrac{L_1}{L_1 + L_2}\sqrt[3]{\dfrac{T^2R_0^2g_0}{\pi^2}}$; $\; r_{\max} = \dfrac{L_2}{L_1 + L_2}\sqrt[3]{\dfrac{T^2R_0^2g_0}{\pi^2}}$
- $r_{\min} = \dfrac{L_1}{L_1 + L_2}\sqrt[3]{\dfrac{T^2R_0^2g_0}{2\pi^2}}$; $\; r_{\max} = \dfrac{L_2}{L_1 + L_2}\sqrt[3]{\dfrac{T^2R_0^2g_0}{2\pi^2}}$
- $r_{\min} = \dfrac{L_1}{L_1 + L_2}\sqrt[3]{\dfrac{2T^2R_0^2g_0}{\pi^2}}$; $\; r_{\max} = \dfrac{L_2}{L_1 + L_2}\sqrt[3]{\dfrac{2T^2R_0^2g_0}{\pi^2}}$

## Solution
Both satellites have the same period $T$, hence the same semi-major axis $a$: from $T^2 = \dfrac{4\pi^2 a^3}{KM}$ and $KM = g_0R_0^2$,
$$a = \sqrt[3]{\frac{g_0R_0^2T^2}{4\pi^2}}, \qquad r_{\min} + r_{\max} = 2a = \sqrt[3]{\frac{2g_0R_0^2T^2}{\pi^2}}.$$
Between the two symmetric positions the satellites take the same time, so the two triangular sectors have the same area (Kepler's second law): $\dfrac{1}{2}L_1 r_{\max} = \dfrac{1}{2}L_2 r_{\min}$, that is $\dfrac{r_{\min}}{r_{\max}} = \dfrac{L_1}{L_2}$. Solving:
$$r_{\min} = \frac{L_1}{L_1 + L_2}\sqrt[3]{\frac{2T^2R_0^2g_0}{\pi^2}}, \qquad r_{\max} = \frac{L_2}{L_1 + L_2}\sqrt[3]{\frac{2T^2R_0^2g_0}{\pi^2}}.$$

Correct answer: **d**.

=== onaa-21-s-g-07
If the refractive index of Venus' atmosphere decreases with altitude $h$ as
$$n = n_0 - \alpha h,$$
with known constants $n_0$ and $\alpha$, then there is a very narrow optical channel in the atmosphere, in Venus' equatorial plane, along which light rays circle the planet, at an altitude of:

where $R$ is the radius of the planet.

## Choices
- $h_0 = \left(\dfrac{n_0}{\alpha} - R\right)$
- $h_0 = \dfrac{1}{2}\left(\dfrac{n_0}{\alpha} - R\right)$
- $h_0 = \left(\dfrac{n_0}{2\alpha} - R\right)$
- $h_0 = \dfrac{1}{2}\left(\dfrac{2n_0}{\alpha} - R\right)$

## Solution
In a spherically symmetric medium, $n(r)\,r\sin i = \text{const}$. A ray travelling on a circle of radius $r = R + h$ (perpendicular to the radius, $i = 90^\circ$) needs $\dfrac{d(nr)}{dr} = 0$ at that altitude (the ray's curvature equals the circle's):
$$\frac{d}{dh}\left[(n_0 - \alpha h)(R + h)\right] = 0 \;\Rightarrow\; n_0 - \alpha h - \alpha(R + h) = 0 \;\Rightarrow\; h_0 = \frac{1}{2}\left(\frac{n_0}{\alpha} - R\right).$$

Correct answer: **b**.

=== onaa-21-s-g-08
A rocket far from any other body moves in a straight line with constant acceleration $a = 9.8\ \mathrm{m/s^2}$ relative to a star $\sigma$ taken as fixed, as shown in figure 1. A statuette $S$ inside the rocket is thrown in a "horizontal" direction at $v = 20\ \mathrm{m/s}$ relative to the rocket.

![Fig. 1: the accelerating rocket (acceleration a to the right), the star sigma on the left, the horizontal direction perpendicular to the rocket's axis and the vertical direction along it](/problems/onaa-21-s-g-08-racheta.png)

An observer inside the rocket will then find that, a time $t$ after the throw, the statuette moving relative to him:

## Choices
- Has no vertical velocity
- Has a horizontal velocity of $20\ \mathrm{m/s}$ and a vertical velocity of $9.8\ \mathrm{\frac{m}{s^2}}\cdot t$, with $t$ the time in seconds since the throw
- Has a horizontal velocity of $20\ \mathrm{m/s}$ and a vertical velocity of $-9.8\ \mathrm{\frac{m}{s^2}}\cdot t$, with $t$ the time in seconds since the throw
- Has a speed of $\left(20\ \mathrm{\frac{m}{s}} + 9.8\ \mathrm{\frac{m}{s^2}}\cdot t\right)$, with $t$ the time in seconds since the throw

## Solution
Once thrown, the statuette feels no force (the rocket is far from any body), so relative to the fixed star it moves uniformly in a straight line. The rocket, however, accelerates at $a$ along the "vertical". In the rocket's frame the statuette therefore has acceleration $-a$ along the vertical: its horizontal velocity stays $20\ \mathrm{m/s}$ and its vertical velocity is $-9.8\,t$ (in $\mathrm{m/s}$, with $t$ in seconds).

Correct answer: **c**.

=== onaa-21-s-g-09
A rocket takes off from the Earth's surface at the first cosmic velocity and lands back not far from the launch site. Its flight time is approximately:

Given: $R$, the Earth's radius, and $g_0$, the free-fall acceleration at the surface.

## Choices
- $t = (2 + \pi)\sqrt{\dfrac{R}{g_0}}$
- $t = (2 - \pi)\sqrt{\dfrac{R}{g_0}}$
- $t = (1 + \pi)\sqrt{\dfrac{R}{g_0}}$
- $t = (2 + \pi)\sqrt{\dfrac{R}{2g_0}}$

## Solution
The rocket takes off vertically at $v_1 = \sqrt{g_0R}$, so its specific energy is $E = \dfrac{v_1^2}{2} - \dfrac{g_0R^2}{R} = -\dfrac{g_0R}{2} = -\dfrac{g_0R^2}{2a}$, a semi-major axis $a = R$. The motion is a degenerate (straight-line) ellipse, with $r = a(1 - \cos\eta)$ and $t = \sqrt{\dfrac{a^3}{g_0R^2}}\,(\eta - \sin\eta)$. The rocket starts at $r = R = a$ ($\eta = \pi/2$) and rises to $r_{\max} = 2a$ ($\eta = \pi$); the climb takes $\sqrt{\dfrac{R}{g_0}}\left(\dfrac{\pi}{2} + 1\right)$, and the whole flight (up and down)
$$t = 2\sqrt{\frac{R}{g_0}}\left(\frac{\pi}{2} + 1\right) = (2 + \pi)\sqrt{\frac{R}{g_0}}.$$

Correct answer: **a**.

=== onaa-21-s-g-10
An artificial satellite moves at speed $v$ on an equatorial orbit around the Earth. How often does it reappear above the same fixed point of the equator if 1) it orbits in the same direction as the Earth rotates, and 2) it orbits in the opposite direction?

Given: the Earth's rotation period $T_0$, the gravitational acceleration at the ground $g_0$ and the equatorial radius $R$.

## Choices
- $\tau_1 = \dfrac{\pi g_0R^2T_0}{T_0v^3 - 2\pi g_0R^2}$; $\; \tau_2 = \dfrac{\pi g_0R^2T_0}{T_0v^3 + 2\pi g_0R^2}$
- $\tau_1 = \dfrac{\pi g_0R^2T_0}{T_0v^3 + 2\pi g_0R^2}$; $\; \tau_2 = \dfrac{\pi g_0R^2T_0}{T_0v^3 - 2\pi g_0R^2}$
- $\tau_1 = \dfrac{2\pi g_0R^2T_0}{T_0v^3 + 2\pi g_0R^2}$; $\; \tau_2 = \dfrac{2\pi g_0R^2T_0}{T_0v^3 - 2\pi g_0R^2}$
- $\tau_1 = \dfrac{2\pi g_0R^2T_0}{T_0v^3 - 2\pi g_0R^2}$; $\; \tau_2 = \dfrac{2\pi g_0R^2T_0}{T_0v^3 + 2\pi g_0R^2}$

## Solution
The orbital radius is $r = \dfrac{g_0R^2}{v^2}$, so the satellite's angular velocity is $\omega = \dfrac{v}{r} = \dfrac{v^3}{g_0R^2}$. The Earth's is $\omega_0 = \dfrac{2\pi}{T_0}$.

1) Same direction: the relative angular velocity is $\omega - \omega_0$, so
$$\tau_1 = \frac{2\pi}{\omega - \omega_0} = \frac{2\pi g_0R^2T_0}{T_0v^3 - 2\pi g_0R^2}.$$
2) Opposite direction: the relative angular velocity is $\omega + \omega_0$, so
$$\tau_2 = \frac{2\pi}{\omega + \omega_0} = \frac{2\pi g_0R^2T_0}{T_0v^3 + 2\pi g_0R^2}.$$

Correct answer: **d**.
