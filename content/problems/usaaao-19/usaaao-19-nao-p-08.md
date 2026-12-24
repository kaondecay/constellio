---
id: usaaao-19-nao-p-08
title: Age of a universe with a varying gravitational constant
contest: USAAAO
year: 2019
round: NAO
topics: [Cosmology]
difficulty: 5
answer: a) $\approx 15$ Gyr, b) $t$ tends to a finite limit, $\approx 34$ Gyr
numericParts: [{"label": {"en": "(a) Present age", "ro": "(a) Vârsta actuală"}, "value": 15.2, "unit": "Gyr", "range": [14.4, 15.6]}, {"label": {"en": "(b) Limit of $t$ for $a \\to \\infty$", "ro": "(b) Limita lui $t$ pentru $a \\to \\infty$"}, "value": 34, "unit": "Gyr", "tolerance": 0.03}]
---

## Problem
In a rather weird universe, the gravitational constant $G$ varies as a function of the scale factor $a(t)$:
$$G = G_0f(a)$$
Consider the model $f(a) = e^{b(a-1)}$ where $b = 2.09$.

(a) Assuming that the universe is flat, dark energy is absent, and the only constituent is matter, estimate the present age of this universe according to this model. Assume that the Friedmann equation
$$H(a)^2 = H_0^2\left(\Omega_m + \Omega_r + \Omega_k + \Omega_\Lambda\right)$$
still holds in this setting.

(b) What is the behaviour of the age of the universe $t$ as the scale factor $a(t) \to \infty$?

All parameters with subscript 0 indicate their present value. Take the Hubble constant as $H_0 = 67.8$ km s$^{-1}$ Mpc$^{-1}$. You might need the following integrals:
$$\int_0^\infty x^2e^{-x^2}dx = \frac{\sqrt\pi}{4}, \qquad \int_0^1 x^2e^{-x^2}dx \approx 0.189471$$

## Solution
**(a)** For matter only, $H^2 = H_0^2\,\Omega_m$ with $\Omega_m = f(a)\,a^{-3}$ (today $\Omega_{m0} = 1$). Then
$$t = \int_0^{a}\frac{da'}{a'H(a')} = \frac{1}{H_0}\int_0^a\frac{da'}{a'\sqrt{f(a')a'^{-3}}}$$
With $x = \sqrt{a'b/2}$ this becomes
$$t = \frac{4\sqrt2\,e^{b/2}}{b^{3/2}H_0}\int_0^{\sqrt{ab/2}}x^2e^{-x^2}dx$$
Today $a = 1$, so the upper limit is $\sqrt{b/2} = 1.022$. Adding the small piece from 1 to 1.022 to the given integral gives $0.198$, and
$$t \approx 15\text{ billion years}$$
(the official solution quotes $15.0$; evaluating as above gives $15.2$).

**(b)** As $a \to \infty$ the integral stays finite:
$$t = \frac{\sqrt{2\pi}\,e^{b/2}\,b^{-3/2}}{H_0} \approx 34\text{ billion years}$$
so in this model the scale factor blows up in a finite time.

(The model comes from R. Dungan and H. B. Prosper, Varying-G Cosmology with Type Ia Supernovae, arXiv:0909.5416.)
