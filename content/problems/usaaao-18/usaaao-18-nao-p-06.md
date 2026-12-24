---
id: usaaao-18-nao-p-06
title: Blackbody radiation of a human body
contest: USAAAO
year: 2018
round: NAO
topics: [Radiation]
difficulty: 2
answer: $P \approx 733$ W, $\lambda_{max} \approx 9.4\,\mu\text{m}$ (infrared)
numericParts: [{"label": {"en": "Power radiated", "ro": "Puterea radiată"}, "value": 733, "unit": "W", "range": [685, 745]}, {"label": {"en": "Peak wavelength", "ro": "Lungimea de undă a maximului"}, "value": 9.35, "unit": "\\mu\\text{m}", "range": [9.2, 9.55]}]
---

## Problem
The average person has $1.4$ m$^2$ of skin. What is the energy per second radiated by the average person in the form of blackbody radiation? What is the peak wavelength of the emitted radiation? Why can't we see it with our eyes?

## Solution
Take the body temperature as $37^\circ$C, that is $310$ K:
$$P = A\sigma T^4 = 1.4\times5.67\times10^{-8}\times310^4 \approx 733\text{ W}$$
(Answers of about $700$ to $730$ W arise from different assumed temperatures. This is the gross emitted power; absorption from the surroundings is ignored.)

Wien's law:
$$\lambda_{max} = \frac{2.9\times10^7}{310}\text{ Å} = 93{,}548\text{ Å} \approx 9.4\,\mu\text{m}$$
This is in the infrared, to which the human eye is not sensitive.
