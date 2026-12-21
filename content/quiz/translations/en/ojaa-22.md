=== ojaa-22-s1-g-01
Relative to the apparent position of the Sun, the apparent positions of Venus on the geocentric celestial sphere show:

## Choices
- A circular motion
- An oscillating motion
- A motion along an ellipse with the Sun at one focus
- None of these answers is correct

## Solution
Venus is an inferior planet (it orbits closer to the Sun than the Earth does), so seen from Earth it never gets far from the Sun (its greatest elongation is about $47^\circ$). Its apparent motion relative to the Sun is therefore an oscillation, alternating between western and eastern elongation.
Correct answer: **b**.

=== ojaa-22-s1-g-02
When the angular distance between the Sun and the Moon is $45^\circ$, an observer on Earth sees the Moon's image on the celestial sphere as:

## Choices
- A circular disk with a narrow lit crescent along its edge, the rest of the disk dark
- A disk with a narrow dark crescent along its edge, the rest of the disk lit
- A circular disk with one half lit and the other half dark
- A circular disk with one quarter lit and the rest dark

## Solution
The phase of the Moon depends on its elongation from the Sun. At $0^\circ$ it is a new Moon (completely dark) and at $90^\circ$ first quarter (half lit). At $45^\circ$ it is in between (the first eighth of the synodic cycle) and appears as a thin crescent with a lit edge, the rest of the disk dark.
Correct answer: **a**.

=== ojaa-22-s1-g-03
A star system has five planets moving on concentric circular orbits around a star, at distances $R_1$, $2R_1$, $4R_1$, $5R_1$ and $6R_1$ from the star. Identify the pair of planets whose orbital periods have a ratio of about 5.2.

## Choices
- Planets 2 and 1
- Planets 4 and 1
- Planets 5 and 2
- Planets 5 and 4

## Solution
By Kepler's third law, the squares of the periods are proportional to the cubes of the semi-major axes (the radii, for circular orbits): $T^2 \propto R^3 \implies T \propto R^{3/2}$.
We need $\left(\frac{R_i}{R_j}\right)^{3/2} \approx 5.2$, so $\left(\frac{R_i}{R_j}\right)^3 \approx 5.2^2 \approx 27.04$ and the radius ratio must be $\sqrt[3]{27} = 3$.
The only pair with ratio 3 is planet 5 ($6R_1$) and planet 2 ($2R_1$), with a period ratio of $3^{1.5} = \sqrt{27} \approx 5.196 \approx 5.2$.
Correct answer: **c**.

=== ojaa-22-s1-g-04
A plane flying from west to east takes off on the evening of July 26, not long before midnight, from an airport west of the $180^\circ$ meridian, and crosses the $180^\circ$ meridian at midnight. Landing right after crossing the meridian, the passengers learn that they have arrived on:

## Choices
- July 25
- July 26
- July 27
- July 28

## Solution
Flying eastwards from west of the $180^\circ$ meridian (the eastern hemisphere, where the date is ahead) to east of it (the western hemisphere), the plane crosses the International Date Line, which means going back one whole day.
The crossing happens exactly as July 26 turns into July 27. Going back one day from the midnight that starts July 27 brings the passengers back to the midnight that starts July 26, so the date is still July 26.
Correct answer: **b**.

=== ojaa-22-s1-g-05
Vega has an apparent magnitude of 0.00 and an absolute magnitude of 0.57. How far is it from the Earth?

## Choices
- 7.86 ly
- 12.26 ly
- 72.6 ly
- 25.04 ly

## Solution
The distance modulus is
$$ m - M = 5 \log_{10}(d) - 5 $$
With $m = 0.00$ and $M = 0.57$:
$$ 0.00 - 0.57 = 5 \log_{10}(d) - 5 \implies 5 \log_{10}(d) = 4.43 \implies \log_{10}(d) = 0.886 $$
So the distance in parsecs is
$$ d = 10^{0.886} \approx 7.691\text{ pc} $$
and in light-years (1 pc = 3.26 ly)
$$ d \approx 7.691 \times 3.26 \approx 25.07\text{ ly} $$
The closest value is 25.04 ly.
(The original paper swaps the two magnitudes, which would give about 42 ly and match no choice.)
Correct answer: **d**.

=== ojaa-22-s1-g-06
Mercury's orbital period around the Sun is 88 Earth days and its rotation period about its own axis is 59 Earth days. How long does a day and night last on Mercury? (An Earth day is 24 hours.)

## Choices
- $\approx 179$ days
- $\approx 154$ days
- $\approx 44$ days
- $\approx 118$ days

## Solution
"A day and night" is the solar day (the rotation period relative to the Sun). The frequency of the Sun's apparent motion across the sky is the sidereal rotation frequency minus the orbital frequency:
$$ \frac{1}{T_{solar}} = \frac{1}{T_{rot}} - \frac{1}{T_{rev}} $$
With $T_{rot} = 59$ days and $T_{rev} = 88$ days:
$$ \frac{1}{T_{solar}} = \frac{1}{59} - \frac{1}{88} = \frac{88 - 59}{59 \times 88} = \frac{29}{5192} $$
$$ T_{solar} = \frac{5192}{29} \approx 179.03\text{ Earth days} $$
Correct answer: **a**.

=== ojaa-22-s1-g-07
The apparent magnitude of the Sun seen from planet X equals the apparent magnitude of the full Moon seen from Earth. Find the orbital period of planet X, on a circular orbit around the Sun. Given: the apparent magnitudes of the Moon and of the Sun seen from Earth ($m_{L,P}=-12.7$; $m_{S,P}=-26.8$) and the Earth's orbital period $T_P=1$ year.

## Choices
- $\approx 254$ years
- $\approx 876$ years
- $\approx 1700$ years
- $\approx 2450$ years

## Solution
By Pogson's formula, the difference between the magnitude of the Sun seen from planet X ($m_{S,X} = -12.7$) and from Earth ($m_{S,P} = -26.8$) follows from the ratio of the fluxes, which fall off with the square of the distance:
$$ m_{S,X} - m_{S,P} = -2.5 \log_{10}\left(\frac{F_X}{F_P}\right) = -2.5 \log_{10}\left(\frac{d_P^2}{d_X^2}\right) = 5 \log_{10}\left(\frac{d_X}{d_P}\right) $$
With $d_P = 1$ AU:
$$ -12.7 - (-26.8) = 5 \log_{10}(d_X) \implies 14.1 = 5 \log_{10}(d_X) \implies \log_{10}(d_X) = 2.82 $$
so planet X is at
$$ d_X = 10^{2.82} \approx 660.69\text{ AU} $$
By Kepler's third law ($T^2 = a^3$, with $T$ in years and $a$ in AU):
$$ T_X = d_X^{3/2} = (660.69)^{1.5} \approx 1699.7\text{ years} $$
That is about 1700 years.
Correct answer: **c**.

=== ojaa-22-s1-g-08
If the Sun became a black hole, its diameter would shrink to approximately: (The present radius of the Sun is $R_{Sun} = 696\,000$ km and its mass $M_{Sun}=2\cdot 10^{30}$ kg.)

## Choices
- 3 m
- 3 km
- 30 km
- 3000 km

## Solution
The radius of the event horizon (the Schwarzschild radius) is:
$$ R_s = \frac{2 G M_{Sun}}{c^2} = \frac{2 \times 6.67 \times 10^{-11} \times 2 \times 10^{30}}{(3 \times 10^8)^2} = \frac{26.68 \times 10^{19}}{9 \times 10^{16}} \approx 2.96 \times 10^3\text{ m} \approx 3\text{ km} $$
The diameter is about 6 km; of the choices, the closest in order of magnitude is 3 km (which is actually the Schwarzschild radius), the official answer.
Correct answer: **b**.

=== ojaa-22-s1-g-09
Which are the oldest groups of stars in our galaxy?

## Choices
- Open clusters
- Globular clusters
- Stars near the ecliptic
- Stars near the center of the galaxy

## Solution
Globular clusters are dense spherical groups of hundreds of thousands of stars orbiting in the galactic halo. They contain Population II stars (with very low metallicity) and are the oldest known stellar structures in the Milky Way (more than 10 billion years old).
Correct answer: **b**.

=== ojaa-22-s1-g-10
The Sun's angular diameter seen from Earth is $\alpha=10^{-2}$ radians. The radius of the Earth is $R_P=6400$ km and the free-fall acceleration at its surface is $g_0=10\text{ m/s}^2$. Find the ratio of the mean densities of the Earth and the Sun, given that the Earth's orbital period around the Sun is $T=1\text{ year} = 3\cdot 10^7\text{ s}$.

## Choices
- 3.5
- 4.4
- 5.4
- 7.5

## Solution
The Earth's mean density is its mass over its volume:
$$ \rho_P = \frac{M_P}{\frac{4}{3}\pi R_P^3} $$
From $g_0 = \frac{G M_P}{R_P^2}$ we get $M_P = \frac{g_0 R_P^2}{G}$, so
$$ \rho_P = \frac{3 g_0}{4\pi G R_P} $$

The Sun's mass follows from the Earth's orbital motion at distance $d$, with $\omega = \frac{2\pi}{T}$:
$$ \omega^2 d = \frac{G M_S}{d^2} \implies M_S = \frac{4\pi^2 d^3}{G T^2} $$
The angular diameter gives $R_S = \frac{\alpha d}{2}$, so the Sun's density is
$$ \rho_S = \frac{M_S}{\frac{4}{3}\pi R_S^3} = \frac{24 \pi}{G T^2 \alpha^3} $$

The ratio of the densities is
$$ \frac{\rho_P}{\rho_S} = \frac{3 g_0}{4\pi G R_P} \cdot \frac{G T^2 \alpha^3}{24 \pi} = \frac{g_0 T^2 \alpha^3}{32 \pi^2 R_P} $$
With $g_0 = 10$, $T^2 = 9\cdot 10^{14}$, $\alpha^3 = 10^{-6}$, $R_P = 6.4 \cdot 10^6\text{ m}$ and $\pi^2 \approx 10$:
$$ \frac{\rho_P}{\rho_S} = \frac{10 \cdot 9 \cdot 10^{14} \cdot 10^{-6}}{32 \cdot 10 \cdot 6.4 \cdot 10^6} = \frac{9000}{2048} \approx 4.394 $$
The closest value is 4.4.
Correct answer: **b**.

=== ojaa-22-s2-g-03
A star system has five planets moving on concentric circular orbits around a star, at distances $R_1$, $2R_1$, $4R_1$, $5R_1$ and $6R_1$ from the star. Identify the pair of planets whose orbital periods have a ratio of about 5.2.

## Choices
- Planets 2 and 1
- Planets 4 and 1
- Planets 5 and 2
- Planets 5 and 4

## Solution
By Kepler's third law, $T^2 \propto R^3$, so $T \propto R^{3/2}$. A period ratio of 5.2 needs a radius ratio of $\sqrt[3]{5.2^2} \approx 3$, and the only such pair is planet 5 ($6R_1$) and planet 2 ($2R_1$), with $3^{1.5} \approx 5.196$.
Correct answer: **c**.
