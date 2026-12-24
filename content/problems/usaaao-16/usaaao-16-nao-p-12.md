---
id: usaaao-16-nao-p-12
title: Planet radius with error bounds
contest: USAAAO
year: 2016
round: NAO
topics: [Exoplanets, Data analysis]
difficulty: 2
answer: $R_p = 0.055 \pm 0.006\,R_\odot$
numericParts: [{"label": {"en": "Radius of the planet", "ro": "Raza planetei"}, "value": 0.0546, "unit": "R_\\odot", "tolerance": 0.03}, {"label": {"en": "Uncertainty (±), with the depth taken as exact", "ro": "Incertitudinea (±), cu adâncimea considerată exactă"}, "value": 0.0055, "unit": "R_\\odot", "range": [0.0054, 0.0061]}]
---
## Problem
A star has a radius $R_* = 0.897 \pm 0.091\,R_\odot$. An orbiting exoplanet causes a 0.37 percent dip in brightness. Calculate the size of the planet in solar radii, including error bounds.

## Solution
$$R_p = R_*\sqrt{0.0037} = 0.897\times0.0608 = 0.0546\,R_\odot$$

With the depth taken as exact, the uncertainty scales the same way: $\Delta R_p = 0.091\times0.0608 = 0.0055\,R_\odot$.

$$R_p = 0.055\pm0.006\,R_\odot$$
