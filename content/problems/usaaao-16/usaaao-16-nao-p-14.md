---
id: usaaao-16-nao-p-14
title: Energy density and history of the CMB
contest: USAAAO
year: 2016
round: NAO
topics: [Cosmology, Radiation]
difficulty: 4
answer: a) $u = 4.2\times10^{-14}$ J/m$^3$, $\Omega_{CMB} = 5.1\times10^{-5}h_{70}^{-2}$, c) $z_{eq} \approx 5900$, d) $t_{eq} \approx 3\times10^4$ yr, e) $t \approx 13$ days (c to e with $\Omega_m = 0.3$ in place of the statement's $\Omega_{CMB} = 0.3$)
numericParts: [{"label": {"en": "(a) Energy density $u$", "ro": "(a) Densitatea de energie $u$"}, "value": 4.2e-14, "unit": "\\text{J/m}^3", "tolerance": 0.05}, {"label": {"en": "(a) $\\Omega_{CMB}$, for $h_{70} = 1$", "ro": "(a) $\\Omega_{CMB}$, pentru $h_{70} = 1$"}, "value": 5.08e-5, "tolerance": 0.05}, {"label": {"en": "(b) Mean energy of a photon", "ro": "(b) Energia medie a unui foton"}, "value": 6.4e-4, "unit": "eV", "range": [6e-4, 7.3e-4]}, {"label": {"en": "(b) Number density of photons", "ro": "(b) Densitatea numerică a fotonilor"}, "value": 411, "unit": "\\text{cm}^{-3}", "range": [360, 435]}, {"label": {"en": "(c) Redshift $z_{eq}$ (photons only, $\\Omega_m = 0.3$)", "ro": "(c) Deplasarea spre roșu $z_{eq}$ (numai fotoni, $\\Omega_m = 0,3$)"}, "value": 5900, "tolerance": 0.03}, {"label": {"en": "(d) Age of the universe at $z_{eq}$", "ro": "(d) Vârsta universului la $z_{eq}$"}, "value": 30500, "unit": "yr", "range": [26000, 32500]}, {"label": {"en": "(e) Age of the universe at 1.5×10⁷ K", "ro": "(e) Vârsta universului la 1,5×10⁷ K"}, "value": 0.035, "unit": "yr", "range": [0.0295, 0.0375]}, {"label": {"en": "(f) Mean energy of a photon at that temperature, 1.5×10⁷ K", "ro": "(f) Energia medie a unui foton la acea temperatură, 1,5×10⁷ K"}, "value": 3.5, "unit": "keV", "range": [3.4, 4]}]
---
## Problem
The energy density of blackbody radiation is given by $u = 4\sigma T^4/c$, where $\sigma$ is the Stefan-Boltzmann constant. Assume the temperature of the CMB today is $T_{CMB} = 2.73$ K and the critical density today is $\rho_{crit} = 0.921\times10^{-29}\,h_{70}^2\ \mathrm{g\,cm^{-3}}$.

(a) What is the energy density of the CMB? What is the corresponding $\Omega_{CMB}$?

(b) What are the typical photon energies of the CMB, and the corresponding number density of photons per cm$^3$?

(c) Assuming $\Omega_{CMB} = 0.3$, what was the redshift $z_{eq}$ of the transition from the radiation dominated to the matter dominated universe?

(d) Assuming the age of the universe at the epoch of decoupling to be 380,000 years, and knowing its redshift, estimate the date at $z_{eq}$. You can assume the expansion laws appropriate for an $\Omega = 1$ universe.

(e) How old was the universe at the time when the temperature was comparable to the temperature in the Solar core, $T_c = 1.5\times10^7$ K?

(f) What were typical photon energies then?

**Note:** in part (c), "$\Omega_{CMB} = 0.3$" is a misprint for the matter density parameter, $\Omega_m = 0.3$. Use $\Omega_m = 0.3$ and $\Omega = 1$, and count only the photons as radiation (no neutrinos).

## Solution
(a)

$$u = \frac{4\sigma T^4}{c} = 4.20\times10^{-14}\ \mathrm{J\,m^{-3}}$$

The equivalent mass density is $u/c^2 = 4.68\times10^{-34}\ \mathrm{g\,cm^{-3}}$, so $\Omega_{CMB} = 5.1\times10^{-5}\,h_{70}^{-2}$.

(b) A typical photon energy is $2.7k_BT = 1.0\times10^{-22}$ J $= 6.4\times10^{-4}$ eV. The number density is $n = u/(2.7k_BT) \approx 4.1\times10^8\ \mathrm{m^{-3}} \approx 410\ \mathrm{cm^{-3}}$.

(c) With $\Omega_m = 0.3$ (see the note) and counting photons only,

$$1 + z_{eq} = \frac{\Omega_m}{\Omega_{CMB}} = \frac{0.3}{5.08\times10^{-5}} \approx 5900$$

**Note:** "$\Omega_{CMB} = 0.3$" in the question is evidently a misprint for a matter density parameter $\Omega_m = 0.3$, since part (a) gives $\Omega_{CMB} \approx 5.1\times10^{-5}$. The answer boxes of (c), (d) and (e) use $\Omega_m = 0.3$. With neutrinos counted as radiation, $z_{eq}$ would be about 3500. There is no official solution for this problem.

(d) Decoupling is at $z \approx 1100$. With $a \propto t^{2/3}$ in the matter era,

$$t_{eq} = 380000\left(\frac{1101}{5900}\right)^{3/2} \approx 3\times10^4\text{ yr}$$

(e) At equality $T_{eq} = 2.73\times5900 = 1.61\times10^4$ K. Before that $a\propto t^{1/2}$, so $t\propto T^{-2}$:

$$t = t_{eq}\left(\frac{T_{eq}}{1.5\times10^7}\right)^2 \approx 0.035\text{ yr} \approx 13\text{ days}$$

This is an order-of-magnitude estimate that ignores neutrinos and other relativistic particles.

(f) $E \approx 2.7k_BT_c \approx 3.5$ keV (X-rays).
