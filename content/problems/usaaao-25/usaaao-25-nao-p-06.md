---
id: usaaao-25-nao-p-06
title: Collapse, collisions and age of a spherical star cluster
contest: USAAAO
year: 2025
round: NAO
topics: [Stellar physics, Galaxies, Magnitudes]
difficulty: 4
answer: a) 7100 pc, $3''$, 4 cm, b) $R_f = R_i/2\approx 13.4$ pc, c) $\tau = v^3/(4\pi G^2nm^2)\approx 5\times10^{10}$ yr (official key: 1.3 Gyr), d) $\mu\approx 0.60$, e) about $0.0030$ of the solar ratio, f) about 13 to 14 Gyr, halo
numericParts: [{"label": {"en": "(a) Distance", "ro": "(a) Distanța"}, "value": 7100, "unit": "pc", "range": [6850, 7450]}, {"label": {"en": "(a) Mean angular separation", "ro": "(a) Separarea unghiulară medie"}, "value": 3.1, "unit": "''", "range": [2.85, 3.6]}, {"label": {"en": "(a) Diameter of the lens", "ro": "(a) Diametrul obiectivului"}, "value": 0.041, "unit": "m", "range": [0.035, 0.05]}, {"label": {"en": "(b) New radius", "ro": "(b) Raza nouă"}, "value": 13.4, "unit": "pc", "range": [12.9, 14.2]}, {"label": {"en": "(d) Mean molecular weight of the Sun, fully ionized", "ro": "(d) Masa moleculară medie a Soarelui, complet ionizat"}, "value": 0.6, "toleranceAbs": 0.01}, {"label": {"en": "(e) $(N_{Fe}/N_H)$ of the cluster / solar value", "ro": "(e) $(N_{Fe}/N_H)$ al roiului / valoarea solară"}, "value": 0.00295, "tolerance": 0.04}, {"label": {"en": "(f) Age of the cluster", "ro": "(f) Vârsta roiului"}, "value": 13.5, "unit": "Gyr", "range": [12.4, 14.5]}]
---
## Problem
A spherical star cluster, which appears from Earth under a solid angle of $4.5\times10^{-5}$ sr, contains approximately $2\times10^5$ stars and has an apparent bolometric magnitude of $m_{bol} = 5.8$ mag. The spherical cluster is at rest, meaning the velocities of the stars are zero.

(a) Estimate the distance to the cluster as well as the mean angular separation between its stars. Ignore interstellar extinction. Also, compute the objective lens diameter of a telescope required to distinguish two stars of the cluster in the optical. State any assumptions you made.

(b) Suppose the cluster undergoes gravitational contraction, which stops when it reaches a state where the virial theorem holds. Find the new radius of the cluster as a function of its initial radius and compute its numerical value.

(c) Calculate the mean time $\tau$ between two successive stellar collisions as a function of the mean mass of a star in the cluster $m$, their relative velocity $v$, the numerical density of stars $n$, and any other parameters you might need. Perform a numerical substitution to find the time $\tau$, after estimating $v$ and $n$.

We define $X, Y, Z$ as the mass fractions of a star (and consequently a cluster) consisting of hydrogen, helium, and metals (elements heavier than H and He in astrophysics), respectively. Specifically, $Z$ is called the metallicity, and it is given by the relation

$$
Z = \sum_{i>\mathrm{He}}\frac{m_i}{m_{total}}
$$

(d) First, relate $X, Y, Z$ and compute the mean molecular weight of the Sun. Given are the atomic and mass numbers of ${}^1\mathrm{H}$, ${}^4\mathrm{He}$, and metals, and you may assume the mass number is approximately twice the atomic number for metals. For the Sun, we have $X_\odot = 0.739$, $Z_\odot = 0.012$.

Of particular interest for determining the age of a cluster is the quantity

$$
\left[\frac{Fe}{H}\right]\equiv\log\left(\frac{(N_{Fe}/N_H)_{\mathrm{cluster}}}{(N_{Fe}/N_H)_\odot}\right)
$$

where $N_{Fe}, N_H$ represent the number densities of iron and hydrogen, respectively.

(e) If the cluster has $[Fe/H] = -2.53$ dex, find the ratio $(N_{Fe}/N_H)_{\mathrm{cluster}}$. What does the negative sign in $[Fe/H]$ indicate?

(f) Give an estimate for the age of the cluster $t$. Compare it to the result in question (a) and to the age of the Universe. Comment on how much the given cluster serves as an indicator of the Universe's age. In which stellar population of the Milky Way do you think it belongs to? You may use the figure below.

![Age-metallicity relation of the Galaxy](/problems/usaaao-25-nao-p-06-age-metallicity.png)

## Solution
(a) Assume all stars are Sun-like, so $L = 2\times10^5L_\odot$ and

$$
M_{bol} = 4.8 - 2.5\log(2\times10^5) = -8.45
$$

The distance modulus then gives $d\approx 7100$ pc. Each star takes a solid angle $\Omega/N = 2.25\times10^{-10}$ sr, so the separation is about $\sqrt{2.25\times10^{-10}} = 1.5\times10^{-5}$ rad $\approx 3''$. By the Rayleigh criterion at 500 nm, $D = 1.22\lambda/\theta\approx 0.04$ m.

(b) From $\Omega = \pi R_i^2/d^2$, $R_i\approx 26.9$ pc. Initially the energy is purely potential, $E_i = -\frac35\frac{GM^2}{R_i}$. Finally the virial theorem $2K_f + U_f = 0$ gives $E_f = U_f/2 = -\frac{3}{10}\frac{GM^2}{R_f}$. Energy conservation gives $R_f = R_i/2\approx 13.4$ pc.

(c) The official solution takes two stars to collide if they become bound, $\frac12mv^2 < \frac{Gm^2}{r}$, that is $r < 2Gm/v^2$. The mean free path is $\ell = 1/(n\pi r^2)$ and $\tau = \ell/v$:

$$
\tau = \frac{v^3}{4\pi G^2nm^2}
$$

From the virial theorem $v = \sqrt{3GNm/(5R_f)}\approx 6.2$ km/s, and $n = 3N/(4\pi R_f^3)\approx 20\ \mathrm{pc^{-3}}$. With $m = M_\odot$ these give $\tau\approx 5\times10^{10}$ yr.

An alternative accepted expression uses the radius $R_\star$ of a star in the gravitationally focused cross section, $\tau = v/(\pi GnmR_\star)$, which gives a far longer time, $\tau\approx 1\times10^{15}$ yr.

**Note:** part (c) has no answer box, because the two accepted expressions give very different times, about $5\times10^{10}$ yr and $1\times10^{15}$ yr. The official solution prints 1.3 Gyr, which does not follow from its own expression.

(d) $X+Y+Z = 1$, so $Y_\odot = 0.249$. For fully ionized gas each species has $\mu = A/(Z+1)$: $\frac12$ for H, $\frac43$ for He and about 2 for metals. Hence

$$
\mu = \frac{1}{2X+\frac{3Y}{4}+\frac{Z}{2}}\approx 0.60
$$

(e)

$$
\left(\frac{N_{Fe}}{N_H}\right)_{\mathrm{cluster}} = 10^{-2.53}\left(\frac{N_{Fe}}{N_H}\right)_\odot\approx 3.0\times10^{-3}\left(\frac{N_{Fe}}{N_H}\right)_\odot
$$

With a solar value of about $3\times10^{-5}$ (not given in the problem) this is about $9\times10^{-8}$. The negative sign means the cluster is more metal poor than the Sun.

(The official solution quotes $8.6\times10^{-8}$, while also estimating the solar ratio as $Z_\odot/X_\odot = 0.016$, which is not an iron number ratio and would not give that value.)

(f) The cluster is most probably an old halo globular cluster, with an age of roughly 13 to 14 Gyr. This is comparable to the age of the universe (13.8 Gyr), so such clusters are used to constrain it.
