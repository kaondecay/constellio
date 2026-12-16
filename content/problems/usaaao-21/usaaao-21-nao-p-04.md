---
id: usaaao-21-nao-p-04
title: Eccentricity of an Earth satellite from its state vectors
contest: USAAAO
year: 2021
round: NAO
topics: [Celestial mechanics]
difficulty: 2
answer: $e \approx 0.53$
---

## Problem

An Earth satellite has the following position ($\vec r$) and velocity ($\vec v$) vectors at a given instant:

$$\vec r = 7000\,\hat i + 9000\,\hat j\ \text{(km)}$$

$$\vec v = -2\,\hat i + 5\,\hat j\ \text{(km/s)}$$

Calculate the eccentricity of the satellite orbit.

Hint: the eccentricity of the orbit is related to total energy $E$ and angular momentum $L$ as $e = \sqrt{1 + \frac{2EL^2}{G^2M^2m^3}}$, where $M$ is Earth's mass and $m$ is the mass of the satellite.

## Solution

**Method 1.** For a force $\vec F = -\frac{k}{r^2}\hat r$ the Laplace-Runge-Lenz vector is $\vec A = \vec p\times\vec L - mk\hat r$, and $e = |\vec A|/(mk)$. With $k = GMm$ this becomes

$$e = \left|\frac{\vec v\times(\vec r\times\vec v)}{GM} - \hat r\right| \approx 0.53$$

**Method 2.** Compute the specific energy $\frac{E}{m} = \frac{v^2}{2} - \frac{GM}{r}$ and the specific angular momentum $\frac{L}{m} = |\vec r\times\vec v|$, then

$$e = \sqrt{1 + \frac{2\,\frac{E}{m}\left(\frac{L}{m}\right)^2}{G^2M^2}} \approx 0.53$$
