---
id: usaaao-21-nao-p-10
title: The great conjunction of Jupiter and Saturn
contest: USAAAO
year: 2021
round: NAO
topics: [Celestial mechanics, Photometry, Instruments]
difficulty: 4
answer: a) yes, b) yes, c) no, d) $D \geq 3.8\times10^{-4}$ m, e) $m \approx -1.99$, f) $\Delta m \approx 0.019$
numericParts: [{"label": {"en": "(d) Smallest aperture", "ro": "(d) Diametrul minim al obiectivului"}, "value": 3.78e-4, "unit": "m", "tolerance": 0.03}, {"label": {"en": "(e) Total apparent magnitude", "ro": "(e) Magnitudinea aparentă totală"}, "value": -1.99, "unit": "mag", "toleranceAbs": 0.03}, {"label": {"en": "(f) Difference in magnitude", "ro": "(f) Diferența de magnitudine"}, "value": 0.0192, "unit": "mag", "toleranceAbs": 8e-4, "acceptAbs": true}]
---

## Problem

In 2020, during the day of the winter solstice for the Northern hemisphere, Jupiter and Saturn were at their minimum angular separation (approximately $6.11\prime$) during the Great Conjunction.

(a) Consider a system with three planets in circular, concentric, and coplanar orbits around a star. Suppose that the three planets and the star are initially aligned. Will they necessarily align again after this moment? Prove your answer with quantitative arguments. Assume that the sidereal periods of all planets are rational numbers in terms of some unit period.

(b) Suppose that there were $N$ planets instead of three in the system from item (a). $N$ is an integer greater than 3. If the orbits were still circular, concentric, and coplanar, and the planets and star were all initially aligned, would they necessarily align again afterwards? Assume that the sidereal periods of all planets are rational numbers in terms of some unit period.

(c) In the system from (a), if the three planets were not initially aligned with respect to the star, would they necessarily be perfectly aligned at some point? Again, use quantitative arguments to prove your answer.

(d) Suppose that you are an astronomer who wants to use a telescope to observe the conjunction. Since you are a very skilled astronomer, you are going to build your own telescope. The only basic requirement you want to meet is that your telescope must be able to resolve the planets at the minimum separation during the conjunction. Calculate the value of all parameters of your telescope that are relevant for this goal. Do not try to calculate the values of any parameters that are not related to this requirement.

(e) Calculate the total apparent magnitude of the planets together in the conjunction. Assume that the observers see Jupiter and Saturn as a single point in the sky, but Saturn is not covered (totally or partially) by Jupiter. For this item, neglect the atmospheric extinction, consider that the planets reflect isotropically, and consider that the albedos of both Jupiter and Saturn are equal to one. Also, in order to make the calculations simpler, assume that both Jupiter and Saturn were almost in opposition with respect to the Earth (even though this was not the case for this conjunction).

(f) Calculate the difference in the magnitude of the conjunction at the zenith and at a zenith distance of $15^\circ$. Assume that the zenith optical depth of Earth's atmosphere for visible light is 0.50.

Data: mean orbital radius of Jupiter: 5.2 AU; mean orbital radius of Saturn: 9.5 AU; radius of Jupiter: $7.1492\times10^{7}$ m; radius of Saturn: $5.8232\times10^{7}$ m; apparent magnitude of the Sun: $-26.74$; central wavelength of visible light: 550 nm.

## Solution

**(a)** With sidereal periods $T_1 < T_2 < T_3$, the synodic periods relative to the innermost planet are

$$S_{1,2} = \frac{T_1T_2}{T_2-T_1}, \qquad S_{1,3} = \frac{T_1T_3}{T_3-T_1}$$

Both are rational. A triple alignment occurs when $mS_{1,2} = nS_{1,3}$ for natural numbers $m, n$, i.e. $m/n = S_{1,3}/S_{1,2}$. The right side is a positive rational number, so such integers exist: the planets align again, periodically.

**(b)** The condition becomes a chain of equalities $m_1S_{1,2} = m_2S_{2,3} = \dots$. All synodic periods are rational, so they have common multiples, and integers $m_k$ satisfying all the equalities exist. The planets all align again.

**(c)** No. With initial angles $\theta_{i,k}$, planets 1 and 2 are aligned at $t = S_{1,2}(\beta - m)$ and planets 1 and 3 at $t = S_{1,3}(\gamma - n)$, where $m, n$ are integers and

$$\beta = \frac{\theta_{i,2}-\theta_{i,1}}{2\pi}, \qquad \gamma = \frac{\theta_{i,3}-\theta_{i,1}}{2\pi}$$

With $\alpha = S_{1,3}/S_{1,2}$, a triple alignment requires

$$\alpha n - m = \alpha\gamma - \beta \equiv \delta$$

There need not be integer solutions. For example, $\alpha = 2$ and $\delta = 1/4$: the left side is an integer, the right side is not. So the three planets may never be perfectly aligned. (The official solution interchanges $S$ and $1/S$ in the expression for $t$, with the same conclusion.)

The assumption of rational periods reflects the finite precision of any measurement. In reality planets also have finite size, so near-alignments are what matter.

**(d)** Only the aperture matters. The Rayleigh criterion $\theta = 1.22\lambda/D$ with $\theta \leq 6.11\prime$ gives

$$D \geq 1.22\,\frac{5.50\times10^{-7}}{6.11\,\pi/(60\times180)} \approx 3.8\times10^{-4}\ \text{m}$$

Essentially any telescope meets this requirement.

**(e)** The flux of sunlight reaching each planet is $L_\odot/(4\pi r^2)$; each intercepts it over $\pi R^2$ and re-emits it isotropically. At Earth,

$$F_1 = \frac{L_\odot}{16\pi}\left(\frac{R_J^2}{r_J^2(r_J-r_\oplus)^2} + \frac{R_S^2}{r_S^2(r_S-r_\oplus)^2}\right)$$

while the Sun's flux is $F_2 = L_\odot/(4\pi r_\oplus^2)$. Therefore

$$\frac{F_1}{F_2} = \frac{r_\oplus^2}{4}\left(\frac{R_J^2}{r_J^2(r_J-r_\oplus)^2} + \frac{R_S^2}{r_S^2(r_S-r_\oplus)^2}\right) \approx 1.255\times10^{-10}$$

and

$$m = -26.74 - 2.5\log(1.255\times10^{-10}) \approx -1.99$$

(In fact the eye easily resolves $6.11\prime$, about one fifth of the Moon's diameter.)

**(f)** In the plane-parallel approximation $\tau_{15} = \tau_z\sec 15^\circ = 0.5176$. Then

$$\frac{F_{15}}{F_z} = e^{\tau_z - \tau_{15}} \approx 0.9825, \qquad \Delta m = -2.5\log(0.9825) \approx 0.019$$
