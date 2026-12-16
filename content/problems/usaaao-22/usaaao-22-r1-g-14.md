---
id: usaaao-22-r1-g-14
title: Which transits are hidden by Kepler noise
contest: USAAAO
year: 2022
round: First Round
topics: [Exoplanets, Data analysis]
difficulty: 3
answer: a
---

## Problem

Figure 6 shows a 6-hr root-mean-square (rms) Combined Differential Photometric Precision (CDPP) curve for 150,000 stars observed by the Kepler space telescope. CDPP is a measure of the white noise contained in a light curve, so for a target with 6-hour CDPP of 100 parts per million (ppm), a 6-hour transit with depth 100 ppm would be considered a 1-$\sigma$ detection.

![Distribution of 6-hour rms CDPP against Kepler magnitude](/problems/usaaao-22-r1-g-14-cdpp.png)

Figure 6 (from Christiansen et al.). The distribution of the 6-hour rms CDPP values with Kp magnitude for all Quarter 3 planetary targets.

Consider a $1R_\odot$ target with Kepler magnitude $K_p = 13.5$ that is among the best targets for its magnitude with respect to noise in Figure 6. Also consider three independent exoplanet scenarios for exoplanets with radii: I. $0.5R_\oplus$, II. $1R_\oplus$, III. $10R_\oplus$.

Using a 1-$\sigma$ detection threshold (and assuming 6-hour transit durations), which planet(s) transits would we likely **fail** to observe due to noise?

a) I
b) III
c) I and II
d) II and III
e) I, II, and III

## Solution

The best targets at $K_p = 13.5$ have a 6-hour CDPP of about 40 ppm. The transit depths $(R_p/R_\odot)^2$ are about 21 ppm (I), 84 ppm (II) and 8400 ppm (III). Only planet I falls below the noise, so it is the one we would likely fail to detect.
