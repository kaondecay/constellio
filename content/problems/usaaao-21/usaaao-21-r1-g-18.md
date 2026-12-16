---
id: usaaao-21-r1-g-18
title: Predicting the next transit time of TOI 402.01
contest: USAAAO
year: 2021
round: First Round
topics: [Exoplanets, Data analysis]
difficulty: 2
answer: d or c (official key: d)
---

## Problem

TESS Object of Interest (TOI) 402.01 has an orbital period of $4.756 \pm 0.000023$ days and was last observed to transit on $2139.1 \pm 0.0027008$ (in TESS Julian days, i.e. BJD $-$ 2457000). For follow-up observation, we would like to predict the next transit; this would be the 23rd transit since the last observation. In TESS Julian days, when will the next transit occur?

a) $2243.732 \pm 0.0027238$ TESS JD
b) $2248.488 \pm 0.000529$ TESS JD
c) $2248.488 \pm 0.0027238$ TESS JD
d) $2248.488 \pm 0.0032298$ TESS JD

## Solution

The predicted time is

$$t = 2139.1 + 23 \times 4.756 = 2248.488$$

The official solution adds the uncertainties linearly, a maximum-error estimate, which gives choice d:

$$\sigma = 0.0027008 + 23 \times 0.000023 = 0.0032298$$

For independent errors the standard rule is to add them in quadrature:

$$\sigma = \sqrt{0.0027008^2 + (23 \times 0.000023)^2} \approx 0.00275$$

That value is not offered, and the choice closest to it is c. The key is therefore disputed, and the question is left out of the Quiz.
