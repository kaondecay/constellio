---
id: usaaao-19-nao-p-06
title: Phase curve of the exoplanet HD 189733b
contest: USAAAO
year: 2019
round: NAO
topics: [Exoplanets, Data analysis]
difficulty: 3
answer: a) $\approx 1.28\,R_J$, b) $\approx 2\times10^{-3}$, c) $\approx 1.8$, d) atmospheric circulation (winds shifting the hottest region)
numericParts: [{"label": {"en": "(a) Radius of the planet", "ro": "(a) Raza planetei"}, "value": 1.26, "unit": "R_J", "range": [1.2, 1.32]}, {"label": {"en": "(b) Flux of the planet / flux of the star", "ro": "(b) Fluxul planetei / fluxul stelei"}, "value": 0.002, "range": [0.0017, 0.0023]}, {"label": {"en": "(c) Dayside flux / nightside flux of the planet", "ro": "(c) Fluxul părții de zi / fluxul părții de noapte ale planetei"}, "value": 1.9, "range": [1.6, 2.3]}]
---

## Problem
Figure 2 shows a full-phase light curve (phase curve) of the exoplanet HD 189733b taken by the Spitzer space telescope. Use this figure to answer the following questions. The star HD 189733 has an effective temperature of 4785 K and a radius of 0.805 solar radii.

![Figure 2: full-phase light curve of HD 189733b (Knutson et al. 2012), full range above and zoomed below](/problems/usaaao-19-nao-p-06-phasecurve.png)

(a) Use the depth of the planet's transit to estimate the radius of HD 189733b, in Jupiter radii.

(b) Use the depth of the eclipse of the planet by the host star to estimate the ratio of the flux of the planet HD 189733b to that of the host star HD 189733.

(c) HD 189733b is so close to its host star that it is expected to be tidally locked. Use the phase curve to estimate the ratio of the dayside flux emitted by the planet to the nightside flux emitted by the planet.

(d) This phase curve also noticeably has an offset: the maximum in planet and star flux does not occur exactly at secondary eclipse. What process that occurs in a planetary atmosphere could cause such a phase curve offset?

## Solution
**(a)** The transit depth read from the upper plot is about $0.025 = (R_p/R_s)^2$, so
$$R_p = 0.805\,R_\odot\sqrt{0.025} \approx 8.9\times10^7\text{ m} \approx 1.28\,R_J$$

**(b)** The eclipse depth is about $0.002$, with the bottom of the eclipse (star alone) at a flux of $0.9985$, so $F_p/F_s \approx 2\times10^{-3}$.

**(c)** The maximum flux is about $1.0005$, so the planet contributes $1.0005 - 0.9985 = 2\times10^{-3}$. The minimum is about $0.9996$, giving $1.1\times10^{-3}$. The dayside to nightside ratio is about $1.8$.

**(d)** Atmospheric circulation, driven by the large day to night pressure gradient of a tidally locked planet, carries the hottest region away from the substellar point.
