---
id: usaaao-25-nao-p-05
title: Stupendous Man's great circle flight
contest: USAAAO
year: 2025
round: NAO
topics: [Spherical astronomy, Coordinates]
difficulty: 4
answer: a) yes, he is farther north, b) 0.988, c) 0.012, d) June, e) 2.15 m/s
numericParts: [{"label": {"en": "(b) Portion of the path above the Tropic of Cancer", "ro": "(b) Partea din drum aflată la nord de Tropicul Racului"}, "value": 0.988, "toleranceAbs": 0.002}, {"label": {"en": "(c) Portion of the path where the Sun can be overhead", "ro": "(c) Partea din drum unde Soarele poate fi la zenit"}, "value": 0.0118, "toleranceAbs": 8e-4}, {"label": {"en": "(e) Speed of the balloon", "ro": "(e) Viteza balonului"}, "value": 2.15, "unit": "\\text{m/s}", "toleranceAbs": 0.03}]
---
## Problem
You may attempt subsections without attempting the previous parts by making appropriate assumptions and justifying them.

The famous Stupendous Man is on a trip from the headquarters of G.R.O.S.S., his base, to the hideous Shady Acres (a creepy housing development) to save the woods they are encroaching on. He travels on his Flying Carpet, which always takes the optimal (shortest) path between any two points on Earth. Stupendous Man is given the information that Shady Acres has a latitude of $23^\circ$ N. Meanwhile, he overhears that the headquarters of G.R.O.S.S. is also in the northern hemisphere, but does not know the specific latitude. Assume that the Tropic of Cancer resides at $23.5^\circ$ N.

(a) At some moment, Stupendous Man observes that the Flying Carpet is at a latitude of $50^\circ$ N and is traveling exactly due West. Stupendous Man wonders if he is currently further North than the headquarters of G.R.O.S.S. Is it possible to reliably answer this question without any other information? If so, what is the answer? If not, explain why.

(b) What portion of the rest of the flight path (from his current location to Shady Acres) lies above the Tropic of Cancer?

(c) To destroy Shady Acres, Stupendous Man needs to activate a device which can only be activated if the Sun is directly overhead (at the zenith). For what portion of the flight path would this be a possibility (the time of the year is unknown)?

(d) Stupendous Man finds that the Sun is currently exactly overhead at some point in the flight and is able to activate his device! What is the current month? Only give one answer.

(e) Some time later, it is June 21st and Stupendous Man is back at Shady Acres to show his partner, Hobbes, how successful his attack was. He wants to show Hobbes a great aerial view of the nature that has grown there since with an air balloon ride. He notices that the Sun is currently setting, giving rise to a beautiful view! To mesmerize Hobbes, Stupendous Man wants to keep the Sun at the horizon as they rise. Stupendous Man and Hobbes are in the air balloon currently 100 meters above the surface of the Earth. At this moment, what should be the instantaneous speed (in m/s) of the balloon in order to keep up with the setting Sun (i.e. ensure that the Sun stays at their perceived horizon as it sets)? You may ignore the effects of atmospheric refraction.

To help you, here are some rules of differentiation:

$$
\frac{d}{dx}\arccos x = \frac{-1}{\sqrt{1-x^2}}, \qquad \frac{d}{dx}f(g(x)) = \frac{df}{dg}\frac{dg}{dx}, \qquad \frac{d}{dx}x^n = nx^{n-1}
$$

## Solution
(a) The shortest path is a great circle. Traveling exactly due West means he is at the northernmost point of that circle, so he must be north of his starting point (both ends being in the northern hemisphere).

(b) Let $N$ be the North Pole, $A$ the current position, $B$ Shady Acres and $T$ the point where the path crosses the Tropic of Cancer. The angle $\angle NAB$ is $90^\circ$, $NA = 40^\circ$, $NT = 66.5^\circ$ and $NB = 67^\circ$. The cosine rule gives

$$
\cos NT = \cos NA\cos AT \implies AT = 58.63^\circ
$$

$$
\cos NB = \cos NA\cos AB \implies AB = 59.33^\circ
$$

so the portion is $AT/AB = 0.988$.

(c) The Sun's declination never exceeds about $23.5^\circ$, so only places south of the Tropic of Cancer can have the Sun at the zenith. For the rest of the path this is the complement of (b), 0.012.

(d) The declination must be close to its maximum, so the date is near the summer solstice. The answer is June (the official solution accepts June or July).

(e) With latitude $\lambda = 23^\circ$, declination $\delta = 23.5^\circ$, hour angle $H$ and altitude $a$,

$$
\sin a = \sin\delta\sin\lambda + \cos\delta\cos\lambda\cos H
$$

Differentiating, with $dH/dt = \omega_c = 2\pi/86400\ \mathrm{s^{-1}}$, and using $a = 0$, $\cos H = -\tan\delta\tan\lambda$ at sunset,

$$
\frac{da}{dt} = -\omega_c\cos\delta\cos\lambda\sqrt{1-\tan^2\delta\tan^2\lambda}\approx -6.03\times10^{-5}\ \mathrm{rad/s}
$$

At height $h$ the horizon is depressed by $\theta$, where $\cos\theta = R_E/(R_E+h)$. Differentiating, for $h\ll R_E$,

$$
\frac{d\theta}{dt}\approx\frac{v}{\sqrt{2hR_E}}
$$

Setting $d\theta/dt = |da/dt|$ at $h = 100$ m gives $v\approx 2.15$ m/s.
