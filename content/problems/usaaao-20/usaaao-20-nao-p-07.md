---
id: usaaao-20-nao-p-07
title: Rotation curve and dark matter in a spiral galaxy
contest: USAAAO
year: 2020
round: NAO
topics: [Galaxies, Data analysis]
difficulty: 4
answer: a) $T \approx 3.34\times10^8$ yr, $M \approx 7.88\times10^{10}\,M_\odot$, b) $\omega \approx 1.08\times10^{-15}$ rad/s, c) $\sigma = \frac{V_0^2}{2\pi Gr}$, d) $\approx 85\%$
numericParts: [{"label": {"en": "(a) Period at $10$ kpc", "ro": "(a) Perioada la $10$ kpc"}, "value": 3.34e8, "unit": "yr", "tolerance": 0.03}, {"label": {"en": "(a) Mass within $10$ kpc", "ro": "(a) Masa din interiorul a $10$ kpc"}, "value": 7.88e10, "unit": "M_\\odot", "tolerance": 0.03}, {"label": {"en": "(b) Angular velocity near the centre", "ro": "(b) Viteza unghiulară lângă centru"}, "value": 1.08e-15, "unit": "rad/s", "tolerance": 0.03}, {"label": {"en": "(d) Dark matter share of the mass", "ro": "(d) Ponderea materiei întunecate în masă"}, "value": 85.2, "unit": "%", "toleranceAbs": 1.2}]
---

## Problem
The rotation curve of a particular spiral galaxy is modeled by an exponential function of the form $V(r) = V_0(1 - e^{-r/R})$, where $V_0 = 250$ km/s, $R = 7.5$ kpc, and $r$ is measured radially from the center of the galaxy. Throughout parts (a)-(d), you may assume the galaxy is disk-shaped. Further, we assume that the distribution of mass in the galaxy depends only on the radial coordinate $r$ (and is thus radially symmetric).

(a) Find the period of rotation (in years) of a particle 10 kpc from the center of the galaxy. Also, find the mass enclosed within the (circular) orbit in solar masses, i.e. the mass within $r = 10$ kpc from the center of the galaxy.

(b) Find the angular velocity of the galaxy very close to the center ($r \ll R$). Hint: $e^x \approx 1 + x$ for $|x| \ll 1$.

(c) Determine how the (gravitational) mass per unit area must vary with distance from the center of the galaxy in order to yield the given rotation curve. Find the expressions only for regions very far from the galactic center.

(d) An astronomer measures the absolute bolometric magnitude of the galaxy to be $-21.2$. For comparison, the bolometric magnitude of the Sun is 4.75. Assume that the luminous mass per unit area follows a profile given by $\sigma_L = \frac{k}{r}$ for $k = 2.55\times10^8\,M_\odot$/kpc and that all of the luminous mass is in the form of Sun-like stars. Approximate the percentage of the galaxy's mass that is dark matter, out to the maximum distance (radius) that is still visibly defined.

## Solution
**(a)** $V(10\text{ kpc}) = 184$ km/s, so $T = 2\pi r/V = 3.34\times10^8$ years. Equating gravity and centripetal force,
$$M = \frac{V^2r}{G} = 7.88\times10^{10}\,M_\odot$$

**(b)** For $r \ll R$, $e^{-r/R} \approx 1 - r/R$, so
$$\omega = \frac{V}{r} \approx \frac{V_0}{R} = 1.08\times10^{-15}\text{ rad/s}$$

**(c)** Far out $V \approx V_0$ and $M(r) = V_0^2r/G$. A ring of width $\delta r$ holds $\delta M = 2\pi r\sigma\,\delta r = V_0^2\,\delta r/G$, so
$$\sigma = \frac{V_0^2}{2\pi Gr}$$

**(d)** From $-21.2 = 4.75 - 2.5\log_{10}(L/L_\odot)$, $L = 2.40\times10^{10}\,L_\odot$, so the luminous mass is $2.40\times10^{10}\,M_\odot$. With $\sigma_L = k/r$ the luminous mass inside $r$ is $2\pi kr$, which gives $r_{max} = 14.97$ kpc. The total mass inside that radius is
$$M = \frac{V^2r_{max}}{G} = 1.63\times10^{11}\,M_\odot$$
The dark matter fraction is
$$1 - \frac{2.40\times10^{10}}{1.63\times10^{11}} \approx 85\%$$
