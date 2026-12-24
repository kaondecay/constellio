---
id: usaaao-16-nao-p-11
title: Out-of-eclipse magnitude of an eclipsing binary
contest: USAAAO
year: 2016
round: NAO
topics: [Binaries and Variables, Magnitudes]
difficulty: 3
answer: $m \approx 13.17$ (assuming each eclipse hides one star completely)
numericParts: [{"label": {"en": "$m$ (if each eclipse hides one star completely)", "ro": "$m$ (dacă fiecare eclipsă ascunde complet una dintre stele)"}, "value": 13.17, "unit": "mag", "toleranceAbs": 0.05}]
---
## Problem
An eclipsing binary system has a magnitude $m_p = 14.2$ during the primary transit and $m_s = 13.7$ during the secondary transit. Find the normal (non-eclipsed) apparent magnitude of the system.

## Solution
The problem needs one assumption: each eclipse completely hides one of the stars (for instance total eclipses of two equal-sized stars). Then the magnitudes during the two eclipses are those of the two stars alone, and their fluxes add:

$$m = -2.5\log\left(10^{-0.4\times14.2} + 10^{-0.4\times13.7}\right) \approx 13.17$$

**Note:** The statement does not say that the two stars have equal radii, but each eclipse can hide one star completely only if they do. With unequal radii the two magnitudes alone do not fix $m$. The answer box uses equal radii.
