---
id: ioaajr-25-09
title: Lightcurves
contest: IOAA-jr
year: 2025
round: Theory
topics: [Exoplanets, Binaries and Variables, Photometry]
difficulty: 4
answer: (A) $P = 4.81 \text{ days}$, $\frac{r}{R} \approx 0.09$; (B) $P = 2.42 \text{ days}$, $\frac{r}{R} \approx 0.49$
numericParts: [{"label": {"en": "(A) Period $P$", "ro": "(A) Perioada $P$"}, "value": 4.8, "unit": "days", "toleranceAbs": 0.15}, {"label": {"en": "(A) Planet radius / star radius", "ro": "(A) Raza planetei / raza stelei"}, "value": 0.088, "range": [0.078, 0.096]}, {"label": {"en": "(B) Period $P$", "ro": "(B) Perioada $P$"}, "value": 2.4, "unit": "days", "toleranceAbs": 0.1}, {"label": {"en": "(B) Small star radius / big star radius", "ro": "(B) Raza stelei mici / raza stelei mari"}, "value": 0.49, "range": [0.46, 0.52]}]
---

## Problem

(A) Transiting Exoplanet
The figure below presents the light curve of an exoplanet transit. On the X-axis are represented the days elapsed since the first observation, and on the Y-axis is shown the percentage of the average luminosity by which the brightness of the system increases or decreases relative to the average brightness of the star, that is: $100\times \frac{L(t)-L_{average}}{L_{average}}$. Determine the period P of the planet and the ratio $\frac{\text{Planet Radius}}{\text{Star Radius}}$.
![image](/problems/ioaajr-25-09-pb-1.png)
(B) Eclipsing Binary Star System
Another type of object with an interesting light curve is an eclipsing binary star system. The lightcurve of such an object is presented below, with the X-axis representing days since the start of the observing mission, and the Y-axis representing the relative brightness of the system, that is: $\frac{L(t)}{L_{average}}$. We know that the smaller star is hotter than the larger star. Calculate the period P of the system and the ratio $\frac{\text{Small Star Radius}}{\text{Big Star Radius}}$.
![image](/problems/ioaajr-25-09-pb-2.png)
## Hint



## Solution

(A) Transiting Exoplanet (15 pt)
To calculate the period, we can proceed in different ways. The most straightforward way is to measure the distance between two consecutive minima in cm in the figure. Then, by measuring the distance between the 5 and 10 day marks, we can compute the scale of the figure on the OX axis. We then use this scale to calculate the period of the planet.
![image](/problems/ioaajr-25-09-sol-1.png)
5 days... $2.6\text{ cm}$.
The scale will be $1.92\text{ days/cm}$. The distance between two consecutive minima is $2.5\text{ cm}$.
The period will then be:
$$P=2.5\times \frac{5}{2.6}\approx 4.81\text{ days}$$
To calculate the ratio of the radii, we start by noting the minimum value in percent as $n\%$.
From the description of the OY axis, we can write:
$$100\times \frac{L_{transit}-L_{average}}{L_{average}}=n$$
This is just the formula given in the problem, written explicitly for a transiting moment of time.
$$L_{transit}-L_{average}=\frac{n}{100}\times L_{average}$$
where $L_{average}$ is the average luminosity of the system (the luminosity of the star without transit), and $L_{transit}$ is the luminosity of the system at the minimum caused by the transit.
$L_{transit}$ can be written as:
$$L_{transit}=\frac{L_{average}}{\pi R^{2}}(\pi R^{2}-\pi r^{2})$$
Here R is the radius of the start and r is the radius of the planet. The calculation of n then becomes:
$$\frac{L_{average}}{\pi R^{2}}(\pi R^{2}-\pi r^{2})-L_{average}=\frac{n}{100}\times L_{average}$$
$$\left(\frac{r}{R}\right)^{2}=-\frac{n}{100}\Rightarrow \frac{r}{R}=\sqrt{\frac{|n|}{100}}$$
Now we need to determine the scale of the figure on the OY axis. Measuring the distance between $-0.2\%$ and $-0.8\%$, we get $2.2\text{ cm}$. Thus:
$0.6\%$... $2.2\text{ cm}$.
The depth of a minimum varies between 2.8 and $3.2\text{ cm}$, depending on which minimum is chosen for the analysis. For the purpose of this problem, any value in the $2.8-3.1$ interval will receive the maximum point score, as well as measuring all minima and taking an average of the depth of the transit (a more accurate method). The numerical value here will be calculated for $2.9\text{ cm}$.
$$|n|=2.9\times \frac{0.6}{2.2}\approx 0.79\%$$
$$\frac{r}{R}=\frac{\text{Planet Radius}}{\text{Star Radius}}\approx 0.09$$

(B) Eclipsing Binary Star System (25 pt)
![image](/problems/ioaajr-25-09-sol-2.png)
The scale of this figure on the OX axis is: 20 days... $9.1\text{ cm}$. The measured value corresponding to the period is $1.1\text{ cm}$.
We then get the period:
$$P=1.1\times \frac{20}{9.1}\approx 2.42\text{ days}$$
The average luminosity for a binary star system is:
$$L_{average}=L_{R}+L_{r}$$
where $L_{R}$ is the luminosity of the large, cooler star of radius R and $L_{r}$ is the luminosity of the smaller, hotter star of radius r. During the secondary minima (smaller, hotter star transiting the bigger, cooler star), the luminosity of the system will be:
$$L_{Secondary}=L_{r}+\frac{L_{R}}{\pi R^{2}}(\pi R^{2}-\pi r^{2})$$
During the principal minima (smaller, hotter star completely eclipsed by the bigger, cooler star), the luminosity of the system will be:
$$L_{Primary}=L_{R}$$
The corresponding luminosity ratios are:
$$n_{Primary}=\frac{L_{Primary}}{L_{average}}=\frac{L_{R}}{L_{R}+L_{r}}$$
$$n_{Secondary}=\frac{L_{Secondary}}{L_{average}}=\frac{L_{r}+\frac{L_{R}}{\pi R^{2}}(\pi R^{2}-\pi r^{2})}{L_{R}+L_{r}}$$
$$n_{Secondary}=\frac{L_{R}+L_{r}-L_{R}\times \frac{r^{2}}{R^{2}}}{L_{R}+L_{r}}=1-\frac{L_{R}}{L_{R}+L_{r}}\times \frac{r^{2}}{R^{2}}$$
$$n_{Secondary}=1-n_{Primary}\times \frac{r^{2}}{R^{2}}$$
$$\frac{r}{R}=\sqrt{\frac{1-n_{Secondary}}{n_{Primary}}}$$
From the figure, we measure the Y-scale: 0.2... $1.1\text{ cm}$. Then, $1-n_{Primary}$ will be, in cm: $1.8\text{ cm}$.
$$n_{Primary}=1-1.8\times \frac{0.2}{1.1}=1-0.327\approx 0.67$$
$1-n_{Secondary}$ will be, in cm: $0.9\text{ cm}$.
$$n_{Secondary}=1-0.9\times \frac{0.2}{1.1}=1-0.16\approx 0.84$$
$$\frac{r}{R}=\sqrt{\frac{1-0.84}{0.67}}\approx 0.49$$
