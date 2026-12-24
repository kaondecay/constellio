---
id: usaaao-23-nao-p-07
title: Reconstructing the tilt of a sundial stick
contest: USAAAO
year: 2023
round: NAO
topics: [Spherical astronomy, Time, Data analysis]
difficulty: 5
answer: a) greater, b) less, g) $6^\circ$ from vertical towards azimuth $240^\circ$
numericParts: [{"label": {"en": "(g) Tilt from the vertical", "ro": "(g) Înclinarea față de verticală"}, "value": 6, "unit": "°", "toleranceAbs": 0.15}, {"label": {"en": "(g) Azimuth towards which the stick leans (from north through east)", "ro": "(g) Azimutul spre care este înclinat bățul (de la nord spre est)"}, "value": 240, "unit": "°", "toleranceAbs": 1}]
---

## Problem

After gaining an understanding of a sundial, and how the path of the shadow is a straight line on the equinoxes running from due West to due East, Leo now wants to create his own.

At 6am on March 20th, as the Sun is rising, Leo, who is at ($40^\circ$ N, $75^\circ$ W), plants a (straight) stick vertically on the ground. At that moment, he marks out a (finite) line on the ground in the direction of the shadow of the stick at that moment, labeling it with the current time. Every hour afterwards, on the hour, he marks out a new line in the current direction of the shadow.

For the following two parts, either show a calculation or explain your answer for credit. Calculating specific values is not necessary, but may help with later parts.

(a) Is the angle between the lines corresponding to 12pm and 1pm greater than, equal to, or less than $15^\circ$?

(b) Is the angle between the lines corresponding to 5pm and 6pm greater than, equal to, or less than $15^\circ$?

At 6pm, after drawing his last line, the Sun sets. Leo starts cleaning up his setup, taking down the stick. To check his calculations against experiment, Leo measures the angles between pairs of lines on the ground. Using a very precise protractor, he gets the following values (rolling sums are also provided):

$$\begin{array}{|c|c|c|} \hline \text{Lines} & \text{Angle (degrees)} & \text{From 6am (degrees)} \\ \hline \text{6am-7am} & 9.00570 & 9.00570 \\ \hline \text{7am-8am} & 9.48468 & 18.49038 \\ \hline \text{8am-9am} & 10.90026 & 29.39064 \\ \hline \text{9am-10am} & 13.56767 & 42.95832 \\ \hline \text{10am-11am} & 17.77405 & 60.73237 \\ \hline \text{11am-12pm} & 22.66646 & 83.39883 \\ \hline \text{12pm-1pm} & 24.81144 & 108.21027 \\ \hline \text{1pm-2pm} & 21.90336 & 130.11363 \\ \hline \text{2pm-3pm} & 16.95555 & 147.06918 \\ \hline \text{3pm-4pm} & 13.00713 & 160.07630 \\ \hline \text{4pm-5pm} & 10.58101 & 170.65731 \\ \hline \text{5pm-6pm} & 9.34269 & 180.00000 \\ \hline \end{array}$$

Notably, he finds that they deviate from the values he expects! After frantically checking his calculations and measurements and finding no discrepancies, Leo suspects that the stick might have been slightly tilted. Unfortunately, he took down the stick already, and so can no longer measure it directly. To help Leo out, we would like to reconstruct the parameters of the stick tilt. Ignore atmospheric refraction and the equation of time.

(c) To start, define a 2-D coordinate system for the ground, where the $x$-axis points due North and the $y$-axis points due East. Choose and clearly indicate an appropriate origin.

(d) Choose a specific time during the day when the Sun is above the horizon. In your coordinate system, compute the coordinates of the tip of the shadow. Clearly indicate the chosen time and any assumptions made, and justify assumptions if they are not general.

(e) From these coordinates and other information, find a condition on the location of the other end of the stick. Provide your answer as a linear equation in the form $y = mx + b$ for some $m$, $b$.

(f) Determine more conditions as necessary, and solve to find the coordinates of the other end of the stick.

(g) Determine the angle, from the vertical, that the stick was tilted, and in what direction.

Due to the small values involved, it is recommended to carry calculations to at least 4 decimal places. Answers to the final part will be integers.

## Solution

**(a)** For a vertical stick the shadow is opposite the Sun's azimuth, so angles between lines equal changes of azimuth. On the equinox the Sun moves along the celestial equator at $15^\circ$ per hour and is on the meridian at 12pm (75 degrees W is the centre of the UTC$-$5 zone). In the spherical triangle zenith - Sun at 12pm ($C_{12}$) - Sun at 1pm ($C_1$), the angle at $C_{12}$ is $90^\circ$, so

$$\sin\theta_1 = \frac{\sin15^\circ}{\sin ZC_1} > \sin15^\circ$$

The angle is **greater** than $15^\circ$.

**(b)** Let $H_5$ be the foot on the horizon of the vertical circle through the Sun at 5pm ($C_5$), and $W$ the west point. The triangle $C_5H_5W$ is right-angled at $H_5$, so $\cos15^\circ = \cos C_5H_5\cos\theta_2$. Since $\cos C_5H_5 < 1$, $\cos\theta_2 > \cos15^\circ$: the angle is **less** than $15^\circ$.

**(c)** Take the origin directly below the tip of the stick, and let $h_0$ be the height of the tip. The shadow of the tip then depends only on the Sun.

**(d)** Take 1pm. The Sun's altitude is given by $\sin h = \cos\phi\cos15^\circ$, so $h = 47.726^\circ$, and its azimuth is $a = 202.629^\circ$. The tip of the shadow is at $-\frac{h_0}{\tan h}(\cos a, \sin a) = (0.83910, 0.34978)\,h_0$.

**(e)** The 1pm line has azimuth $108.21027^\circ - 90^\circ = 18.21027^\circ$ and runs from the base of the stick to the shadow tip. So the base lies on $y = mx+b$ with $m = \tan18.21027^\circ = 0.32898$ and $b = 0.07373\,h_0$.

**(f)** At noon the Sun is due South at altitude $50^\circ$, so the shadow tip is at $(0.83910, 0)\,h_0$. The noon line has azimuth $83.39883^\circ - 90^\circ$, giving $y = -0.11572x + 0.09710\,h_0$. Solving the two equations, the base is at

$$(x, y) = (0.05255, 0.09102)\,h_0$$

**(g)** The vector from base to tip is, on the ground, $(-0.05255, -0.09102)\,h_0$. Its azimuth is $240^\circ$. The horizontal offset is $0.10510\,h_0$, so the tilt from the vertical is $\arctan 0.10510 = 6^\circ$, towards azimuth $240^\circ$.
