---
id: usaaao-24-nao-p-08
title: Deriving the shape of the analemma
contest: USAAAO
year: 2024
round: NAO
topics: [Spherical astronomy, Celestial mechanics, Time]
difficulty: 5
answer: a) $l\approx L + 2e\sin(L+\phi)$, b) $\delta\approx\epsilon\sin L$, c) $\Delta\alpha\approx 2e\sin(L+\phi) - \frac{\epsilon^2}{4}\sin 2L$
---
## Problem
![The analemma of the Sun above a mountain landscape](/problems/usaaao-24-nao-p-08-analemma.png)

If you take a picture of the Sun at the same time every day over the course of the year, you will see it traverse a famous figure-8 pattern known as the analemma. You can think of this as happening because the Sun's right ascension and declination vary over the course of the year relative to a "hypothetical sun" that travels at a constant speed along the celestial equator, and would appear to stay in place if observed at the same time each day.

In this problem, we will derive an expression for the shape of the analemma. Assume throughout this problem that $e \ll |\epsilon| \ll 1$, where $e$ is the Earth's eccentricity and $\epsilon$ is the Earth's axial tilt. Use the small-angle approximation wherever it is justified: you'll need it often (sometimes in conjunction with other trig identities).

(a) We conventionally parameterize the time of year in terms of the "mean anomaly" $M$, which starts at 0 at Earth's perihelion, and increases from 0 to $2\pi$ (radians) at a constant rate over the course of a year. Since perihelion does not occur at the same time as the vernal equinox, we define the angle $\phi$ to be equal to the mean anomaly at the time of the vernal equinox. For convenience define another variable: the "mean longitude" $L = M - \phi$, which is equal to the longitude of the "hypothetical sun" mentioned above. Write down an expression (valid for $e \ll 1$) for the ecliptic longitude $l$ of the Sun, as a function of $L$ and $\phi$. Hint: you can apply Kepler's second law to calculate $l$ at a few specific points along Earth's orbit, and then make an educated guess of the general form from there.

We can describe the analemma as a parametric function of $L$, in terms of its right ascension and declination components $(\Delta\alpha(L), \delta(L))$, where $\delta(L)$ is the declination of the Sun, and $\Delta\alpha(L) = \alpha(L) - L$ is the equation of time, defined as the difference in right ascension between the real Sun and the mean longitude.

(b) Using spherical trigonometry and your expression for $l(L)$, write down an expression for $\delta(L)$. Remember to use the small-angle approximation!

(c) Making the same assumptions as before, find an expression for $\Delta\alpha(L)$. Be careful: there will be a term that depends on $e$, and a term that depends on $\epsilon$. They are approximately equal in magnitude (for Earth), so you need to include them both. You'll need a couple of useful approximations, both of which hold for any $x \ll 1$:

$$
\cos x \approx 1 - \frac{x^2}{2}, \qquad \frac{1}{1-x}\approx 1 + x
$$

(d) Based on the results of parts (b) and (c), explain qualitatively why the analemma looks like a figure-8 curve. (For Earth in 2024, $\phi = 77^\circ$, $\epsilon = 23.44^\circ$ and $e = 0.0167$.)

## Solution
(a) Let $\nu = l + \phi$ be the true anomaly and $\Delta\nu = \nu - M$. It must be periodic in $M$, increasing at perihelion and decreasing at aphelion, so we guess $\Delta\nu = C\sin M$. It vanishes at perihelion and aphelion. At the end of the minor axis reached after perihelion, the area swept out from the Sun is a quarter of the ellipse minus the triangle with legs $ae$ and $b$, so by Kepler's second law

$$
M = 2\pi\,\frac{\frac14\pi ab - \frac12 abe}{\pi ab} = \frac{\pi}{2} - e
$$

while there $\nu\approx\frac{\pi}{2}+e$. Hence $\Delta\nu = 2e$, and at the opposite end $-2e$. So $\nu\approx M + 2e\sin M$, or

$$
l(L) \approx L + 2e\sin(L+\phi)
$$

(b) The spherical sine rule in the right triangle formed by the ecliptic and the equator gives $\sin\delta = \sin\epsilon\sin l$, so $\delta\approx\epsilon\sin l$. Substituting $l(L)$ and expanding,

$$
\delta\approx\epsilon\sin L + 2e\epsilon\sin(L+\phi)\cos L
$$

The second term is much smaller, so $\delta\approx\epsilon\sin L$.

(c) The same triangle gives $\cos l = \cos\alpha\cos\delta$. Here $\cos\delta$ must be kept to second order, $\cos\delta\approx 1 - \frac{\epsilon^2\sin^2 L}{2}$. With $\alpha = L + \Delta\alpha$ and $\cos(L+\Delta\alpha)\approx\cos L - \Delta\alpha\sin L$,

$$
\Delta\alpha\approx \cot L - \frac{\cos l}{\sin L}\left(1+\frac{\epsilon^2\sin^2 L}{2}\right)
$$

Using $\cos l\approx\cos L - 2e\sin(L+\phi)\sin L$ and dropping the term of order $e\epsilon^2$,

$$
\Delta\alpha\approx 2e\sin(L+\phi) - \frac{\epsilon^2}{4}\sin 2L
$$

(d) The $\sin 2L$ term oscillates with a period of 6 months rather than 1 year, which produces the figure-8. Without it, $\Delta\alpha$ and $\delta$ would oscillate at the same frequency and the analemma would be an ellipse.
