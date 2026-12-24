---
id: usaaao-26-nao-p-06
title: Building an H-R diagram of a star cluster
contest: USAAAO
year: 2026
round: NAO
topics: [Stellar physics, Data analysis, Distance Ladder]
difficulty: 4
answer: [Fe/H] $= -2$; age about 12 to 14 Gyr; distance about 5 kpc; globular cluster
numericParts: [{"label": "(b) (i) [Fe/H]", "value": -2, "toleranceAbs": 0.2}, {"label": {"en": "(b) (ii) Age of the cluster", "ro": "(b) (ii) Vârsta roiului"}, "value": 13, "unit": "Gyr", "range": [11.5, 14.5]}, {"label": {"en": "(b) (iii) Distance to the cluster", "ro": "(b) (iii) Distanța până la roi"}, "value": 5, "unit": "kpc", "range": [3.9, 6.4]}]
---
## Problem
The following table contains the apparent visual magnitudes $m_v$ and color indices $B-V$ for a sample of stars in a cluster.

$$
\begin{array}{ccc|ccc|ccc|ccc}
\# & B-V & m_v & \# & B-V & m_v & \# & B-V & m_v & \# & B-V & m_v \\ \hline
1 & 0.66 & 20.0 & 11 & 0.80 & 20.5 & 21 & 0.93 & 21.0 & 31 & 0.53 & 16.5 \\
2 & 0.45 & 18.3 & 12 & 0.46 & 16.8 & 22 & 0.39 & 17.0 & 32 & 0.43 & 18.1 \\
3 & 0.73 & 19.9 & 13 & 0.12 & 21.1 & 23 & 1.01 & 11.9 & 33 & 0.62 & 19.4 \\
4 & 0.72 & 14.2 & 14 & 0.20 & 13.7 & 24 & 0.60 & 19.5 & 34 & 0.70 & 12.3 \\
5 & 0.38 & 17.5 & 15 & 0.77 & 20.0 & 25 & -0.03 & 14.3 & 35 & 0.85 & 13.0 \\
6 & 0.03 & 13.9 & 16 & 0.51 & 19.3 & 26 & 0.65 & 15.5 & 36 & 0.06 & 20.9 \\
7 & 0.55 & 18.9 & 17 & 0.74 & 13.9 & 27 & 0.49 & 18.9 & 37 & 0.61 & 16.2 \\
8 & 0.70 & 14.3 & 18 & 0.99 & 12.0 & 28 & 0.61 & 13.2 & 38 & 0.72 & 20.0 \\
9 & 0.57 & 16.3 & 19 & 0.53 & 13.1 & 29 & 0.62 & 15.0 & 39 & 0.68 & 19.7 \\
10 & 0.91 & 12.3 & 20 & 0.50 & 16.4 & 30 & 0.53 & 19.0 & 40 & 0.11 & 13.9
\end{array}
$$

For the purposes of this problem, the values have been corrected for extinction and reddening from the interstellar medium.

(a) Plot the data on an H-R diagram using grid paper. Label at least three of the main features.

Any population of stars that formed together (such as the stars in a cluster) should all be of about the same age and metallicity and should lie along a given curve on the H-R diagram, because their position on the H-R diagram is only a function of their initial mass. These curves are known as isochrones.

The following figure shows a selection of modeled isochrones for different ages and metallicities [Fe/H]. The isochrones range in age from 2 Gyr (lightest) to 14 Gyr (darkest) in 2 Gyr steps.

![Isochrones for three metallicities](/problems/usaaao-26-nao-p-06-isochrones.png)

Notes: the isochrones use absolute magnitude $M_v$ on the vertical axis rather than apparent magnitude $m_v$. They do not include every phase of stellar evolution. The data plotted in part (a) will not fall perfectly along a single curve because of measurement scatter.

(b) By comparing your H-R diagram to the isochrones, estimate: (i) the metallicity of the cluster (to the nearest integer); (ii) the age of the cluster (to the nearest Gyr); (iii) the distance to the cluster (to the nearest kpc).

(c) Is this cluster more likely to be an open cluster or a globular cluster? Explain your reasoning.

## Solution
(a) The data with the main features labeled (main sequence, main sequence turnoff, red giant branch, horizontal branch, asymptotic giant branch and white dwarfs):

![H-R diagram of the cluster data](/problems/usaaao-26-nao-p-06-hr.png)

(b) The diagram is a close match to isochrones with [Fe/H] $= -2$ and an age of about 12 to 14 Gyr, judged mainly from the shape and color of the main sequence turnoff. Since the distance modulus is unknown, compare colors and magnitude differences between features. The vertical shift needed is $m_v - M_v\approx 13.5$ (13 to 14 accepted), so from

$$
m_v - M_v = 5\log_{10}\left(\frac{d}{10\ \mathrm{pc}}\right)
$$

we get $d\approx 5$ kpc.

(c) A metallicity of [Fe/H] $= -2$ (1% of the solar metal abundance) and an age of 12 to 14 Gyr are characteristic of globular clusters, not open clusters.
