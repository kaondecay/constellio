---
id: usaaao-24-nao-p-06
title: Spaceman Spiff and the planet Ash
contest: USAAAO
year: 2024
round: NAO
topics: [Stellar physics, Exoplanets, Magnitudes]
difficulty: 3
answer: a) $5/2$, limb darkening, b) about 151 K, too cold for life, c) $9.46\times10^4$ s, d) $m\approx 10.0$, not visible to the naked eye
numericParts: [{"label": {"en": "(a) Intensity at the centre / at the edge", "ro": "(a) Intensitatea în centru / la margine"}, "value": 2.5, "toleranceAbs": 0.03}, {"label": {"en": "(b) Equilibrium temperature", "ro": "(b) Temperatura de echilibru"}, "value": 151, "unit": "K", "toleranceAbs": 2}, {"label": {"en": "(c) Duration of the transit", "ro": "(c) Durata tranzitului"}, "value": 94600, "unit": "s", "tolerance": 0.01}, {"label": {"en": "(d) Apparent magnitude", "ro": "(d) Magnitudinea aparentă"}, "value": 10, "unit": "mag", "toleranceAbs": 0.06}]
---
## Problem
You may attempt subsections without attempting the previous parts by making appropriate assumptions.

Spaceman Spiff is exploring the distant reaches of the Milky Way. He ends up crashing on a very cold planet. He calls the corresponding star Burner and the planet Ash. Though there aren't signs of life nearby, Spiff wants to determine if Ash is habitable. In addition to the constants from the table of constants, you can assume the apparent magnitude of the Sun is $-26.74$.

(a) The first thing Spiff observes is that Burner (seen through safe equipment!) is not uniformly bright over its disc in the sky. Indeed, the edges seem to be less bright than the center. Spiff opens up an astrophysics book (his computer is not working) and finds the following equation:

$$
I(\tau,\mu) = \frac{3}{4\pi}\left(\tau+\mu+\frac{2}{3}\right)F(0)
$$

Here, $I(\tau,\mu)$ gives the intensity of light at optical depth $\tau$ and $\mu = \cos\theta$ where the angle $\theta$ is the angle between the direction of the ray and the radial direction. $F(0)$ is the net flux at the surface. Help Spiff find the ratio of intensity of the center of Burner to the edge (as it appears to Spiff). What is this phenomenon called?

(b) Spiff walks for a few days but doesn't find any life nearby. Over the many nights and days, Spiff makes several observations about Burner and Ash:

The peak wavelength of Burner appears to be 500 nm.

Before the ship crashed, Spiff had found the planet has a radius twice that of Earth and that it has a circular orbit around Burner.

Precise calculation yields that each solar (Burnar?) day is 192 hours long and that Burner moved 1 degree against the background stars over a day.

The mass and radius of Burner are similar to that of the Sun.

Comparing the rotation of Burner (found by tracking a Burnerspot) to the sky, Spiff finds out that Ash has an axial tilt of 60 degrees! Spiff hypothesises that, because of a thin atmosphere and other effects, the heat received from the star never redistributes to the part of Ash that is not exposed to the star, and is only emitted by the exposed part. Also somewhat peculiarly, the unexposed part always remains unexposed (Ash is always tilted towards Burner). Assume that Ash is at thermal equilibrium.

What is the equilibrium temperature of Ash? Is it theoretically possible to have life on this planet?

(c) Spiff, being the genius he is, manages to fix the spaceship on his own, weaves through a dangerous meteor field and escapes Burner's system. When he is around 10 parsecs away, he stops and looks back at Burner. He realises that he is still on Ash's plane of revolution when it starts transiting across Burner's disc. How long will the transit of Ash across Burner take in seconds?

(d) Now Spiff has moved away further to 100 parsecs and has finally reached home. He looks back at Burner one last time. What is the apparent magnitude of the star (assume that the transit of Ash is not happening) for Spiff? Can he see it with his naked eye (Spiff is indeed human)? Assume that extinction is significant, and is equal to 2 mag/kpc.

## Solution
(a) At the edge of the disc $\tau = 0$ and $\mu = \cos 90^\circ = 0$, so $I = F(0)/(2\pi)$. At the center $\tau = 0$ and $\mu = 1$, so $I = 5F(0)/(4\pi)$. The ratio is $5/2$. This phenomenon is **limb darkening**.

(b) By Wien's law $T_B = b/\lambda_{max} = 5796$ K, so $L_B = 4\pi R_B^2\sigma T_B^4 = 3.89\times10^{26}$ W.

Burner moves 1 degree per day, so a year has 360 days of 192 hours, or 7.885 Earth years. By Kepler's third law, $a = 7.885^{2/3} = 3.961$ AU $= 5.93\times10^{11}$ m.

The power absorbed by Ash is

$$
\frac{\pi R_A^2}{4\pi a^2}L_B = 4.51\times10^{16}\ \mathrm{W}
$$

The part never exposed to the star is a polar cap of angular radius $60^\circ$, with solid angle $2\pi(1-\cos 60^\circ) = \pi$, one quarter of the sphere. So

$$
\frac{3}{4}\cdot 4\pi R_A^2\sigma T^4 = 4.51\times10^{16}\ \mathrm{W} \implies T\approx 151\ \mathrm{K}
$$

Water freezes at 273 K, so the planet is probably too cold for life (and the unexposed part is colder still).

(c) Ash must cover the diameter of Burner plus its own diameter, $2(R_B + R_A)$. The corresponding orbital angle is $2\arcsin\frac{R_A+R_B}{a} = 0.137^\circ$, so the time is $\frac{0.137}{360}\times 7.885$ years $\approx 9.46\times10^4$ s.

(d) The extinction over 100 pc is 0.2 mag. Using the Sun seen from Earth as a reference,

$$
m = -26.74 - 2.5\log_{10}\frac{L_B/(100\ \mathrm{pc})^2}{L_\odot/(1\ \mathrm{AU})^2} + 0.2 = -26.74 + 36.55 + 0.2 = 10.01
$$

The limiting magnitude of the human eye is about 6, so he cannot see it.
