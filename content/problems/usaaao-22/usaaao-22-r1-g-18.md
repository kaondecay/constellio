---
id: usaaao-22-r1-g-18
title: Radius ratio of an eclipsing binary from eclipse depths
contest: USAAAO
year: 2022
round: First Round
topics: [Binaries and Variables, Photometry]
difficulty: 3
answer: c
---

## Problem

An astronomer observes an eclipsing binary star system from Earth and plots the following light curve.

![Light curve of an eclipsing binary, apparent magnitude against year](/problems/usaaao-22-r1-g-17-lightcurve.png)

Assume that the smaller star in this binary star system is brighter than the larger star. What is the ratio of the radius of the smaller star to the radius of the larger star?

a) 0.21
b) 0.76
c) 0.82
d) 0.95
e) 0.98

## Solution

Since the smaller star is the brighter one, the primary (deeper) eclipse occurs when the smaller star is hidden. Let $A$ and $B$ be the fractions of the total light from the smaller and larger star, with $A+B=1$. In the primary eclipse the system fades by 1.5 mag:

$$B = 10^{-0.4\times1.5} \approx 0.25, \qquad A \approx 0.75$$

In the secondary eclipse (0.2 mag) the smaller star covers a fraction $k^2$ of the larger one, where $k$ is the radius ratio:

$$A + B(1-k^2) = 10^{-0.4\times0.2} \approx 0.83$$

This gives $1-k^2 \approx 0.33$, so $k \approx 0.82$.
