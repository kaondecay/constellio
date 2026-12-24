---
id: usaaao-21-nao-p-09
title: Neutron freeze-out and Big Bang nucleosynthesis
contest: USAAAO
year: 2021
round: NAO
topics: [Cosmology]
difficulty: 5
answer: a) 1.16 s, 0.197, b) 0.151, c) 0.089, 26%, e) $6.5\times10^{52}$ J, $3.9\times10^{8}\,L_\odot/\text{kpc}^3$, g) $\eta \approx 5.4\times10^{-10}$, i) $\delta_q \approx 1.6\times10^{-9}$
numericParts: [{"label": {"en": "(a) (i) Time of freeze-out", "ro": "(a) (i) Momentul înghețării reacțiilor"}, "value": 1.16, "unit": "s", "tolerance": 0.05}, {"label": {"en": "(a) (ii) $n_n/n_p$ at freeze-out", "ro": "(a) (ii) $n_n/n_p$ la înghețare"}, "value": 0.197, "toleranceAbs": 0.004}, {"label": {"en": "(b) $n_n/n_p$ when helium formed", "ro": "(b) $n_n/n_p$ la formarea heliului"}, "value": 0.151, "toleranceAbs": 0.003}, {"label": {"en": "(c) (i) Helium-4 nuclei / hydrogen nuclei", "ro": "(c) (i) Nuclee de heliu-4 / nuclee de hidrogen"}, "value": 0.089, "toleranceAbs": 0.003}, {"label": {"en": "(c) (ii) Mass fraction of helium", "ro": "(c) (ii) Fracția de masă a heliului"}, "value": 26.3, "unit": "%", "toleranceAbs": 0.8}, {"label": {"en": "(e) (i) Energy released per volume", "ro": "(e) (i) Energia eliberată pe unitatea de volum"}, "value": 6.5e52, "unit": "\\text{J/kpc}^3", "tolerance": 0.08}, {"label": {"en": "(e) (ii) Mean luminosity density", "ro": "(e) (ii) Densitatea medie de luminozitate"}, "value": 3.9e8, "unit": "L_\\odot/\\text{kpc}^3", "tolerance": 0.08}, {"label": {"en": "(g) Baryon-to-photon ratio $\\eta$", "ro": "(g) Raportul barioni / fotoni $\\eta$"}, "value": 5.4e-10, "tolerance": 0.05}, {"label": "(h) (ii) $T_{nuc}$", "value": 7.07e8, "unit": "K", "tolerance": 0.02}, {"label": {"en": "(i) Quark asymmetry $\\delta_q$", "ro": "(i) Asimetria cuarcilor $\\delta_q$"}, "value": 1.62e-9, "tolerance": 0.06}]
---

## Problem

In the very early universe, everything is in thermodynamic equilibrium and particles are freely created, destroyed, and converted between each other due to the high temperature. In one such process, the reaction converting between neutrons and protons happens at a very high rate. In thermal equilibrium, the relative number density of particle species is given approximately by the Boltzmann factor:

$$n_i \propto \exp\left[-\frac{E_i}{k_BT}\right]$$

where $E_i = m_ic^2$ is the rest energy. Additionally, the temperature during the radiation-dominated early universe is given by $T(t) \approx 10^{10}\ \text{K}\left(\frac{t}{1\,\text{s}}\right)^{-1/2}$, where $t$ is the time since the Big Bang.

(a) At a temperature where $k_BT \approx 0.8$ MeV, known as the freeze-out temperature, the neutrino interactions essentially stop, preventing further conversion between protons and neutrons. (i) About how long after the Big Bang did this occur? (ii) At the freeze-out temperature, what was the equilibrium ratio of the number density of neutrons to that of protons?

(b) Free neutrons are unstable, and decay into protons with a characteristic decay time of $\tau = 886$ s (the time for which the number of neutrons drops to $1/e$ of the original amount). Given that helium nuclei only formed $t_{nuc} = 200$ s after freezing out, what was the ratio of the number density of neutrons to that of protons when the helium nuclei formed?

(c) While trace amounts of several small nuclei were formed during Big Bang Nucleosynthesis (BBN), assume that all neutrons go into forming helium-4. (i) After the helium nuclei formed, what was the ratio of the number of helium-4 nuclei to the number of hydrogen nuclei? (ii) Approximating the mass of helium-4 as 4 times that of H (for this part only), what fraction of baryonic mass in the universe is helium?

If you were not able to solve part (c), assume reasonable values for the initial mass fractions of hydrogen and helium for future parts.

(d) Albert the Astronomer claims that in older galaxies, the mass fraction of hydrogen should gradually be increasing, as neutrons slowly continue to decay into protons. Is his claim correct? If not, explain.

(e) Suppose a certain region of a galaxy has a density of $10^{-19}\ \text{kg/m}^3$ and is composed of 70% hydrogen and 30% helium-4 by mass (ignore any heavier elements). Because the region is gravitationally bound, this density does not change significantly with the expansion of the universe; approximate it as constant. Assume hydrogen is converted into helium by the fusion reaction:

$$4\,{}^1\text{H}^+ + 2\text{e}^- \to {}^4\text{He}^{2+} + 2\nu_e$$

where the electron and electron neutrino are of negligible mass. ${}^4\text{He}$ has a mass of $m_{He} = 3728.4\ \text{MeV}/c^2$. (i) Over the entire time since BBN, how much energy does this process release per cubic kiloparsec? Give your answer in joules per cubic kiloparsec. (ii) Assuming the age of the universe is 13.8 billion years, calculate the average luminosity density in solar luminosities per cubic kiloparsec.

Let's go back and explore how we arrived at the number $t_{nuc} \approx 200$ s, the time at which Big Bang nucleosynthesis began. Let's define $t_{nuc}$ as the time at which half the neutrons fused with protons into deuterium (${}^2\text{H}$), as deuterium fusion is the first step in BBN. From the Maxwell-Boltzmann equation, the relative abundances of deuterium, protons and neutrons is given by

$$\frac{n_D}{n_pn_n} = 6\left(\frac{m_nk_BT}{\pi\hbar^2}\right)^{-3/2}\exp\left(\frac{B_D}{k_BT}\right)$$

where $B_D = (m_p+m_n-m_D)c^2 = 2.22$ MeV is the energy released in a deuterium fusion reaction.

(f) The number density of photons is given by $n_\gamma = 0.243\left(\frac{k_BT}{\hbar c}\right)^3$. Find an expression for the number density of protons $n_p$ in terms of the temperature $T$ and the baryon to photon ratio $\eta$. You may use your answer to part (b).

(g) Find the present-day baryon to photon ratio. The CMB temperature is 2.725 K, and the present-day density parameter for baryonic matter is $\Omega_{b,0} = \frac{\rho_{b,0}}{\rho_{c,0}} = 0.04$. $\rho_c$ is the critical density of the universe, which is the density required for a flat universe; it is given by $\rho_c = \frac{3H^2}{8\pi G}$. Use $H_0 = 70$ km/s/Mpc.

(h) Assuming the baryon to photon ratio is fixed since the Big Bang: (i) Find an equation involving $T_{nuc}$ (the temperature at time $t = t_{nuc}$) and known constants. (ii) What temperature $T_{nuc}$ does $t_{nuc} = 200$ s correspond to? (iii) Verify that this temperature solves your equation in part (h)(i).

(i) The baryon to photon ratio $\eta$ is a remarkably small number. One possibility is that the universe happens to prefer photons significantly over baryons. Another possibility is that a great number of quark-antiquark pairs were created in the early universe via pair production ($\gamma + \gamma \rightleftharpoons q + \bar q$), and a slight asymmetry of quarks over antiquarks produced a large number of photons during quark-antiquark annihilation, leaving over a small number of quarks to form into protons and neutrons. Find the quark-antiquark asymmetry

$$\delta_q \equiv \frac{n_q - n_{\bar q}}{n_q + n_{\bar q}} \ll 1$$

that would yield the baryon to photon ratio found in part (g).

## Solution

**(a)** (i) $T = \frac{0.8\ \text{MeV}}{k_B} = 9.28\times10^{9}$ K, so $t = \left(\frac{10^{10}}{T}\right)^2 \approx 1.16$ s.

(ii)

$$\frac{n_n}{n_p} = \exp\left[-\frac{(m_n-m_p)c^2}{k_BT}\right] = \exp\left(-\frac{1.3}{0.8}\right) \approx 0.197$$

**(b)** Per proton there are initially 0.197 neutrons, which decay to $0.197\,e^{-200/886} \approx 0.157$. Each decayed neutron becomes a proton, so the new ratio is

$$\frac{0.157}{1 + 0.197 - 0.157} \approx 0.151$$

**(c)** (i) For each proton there are 0.151 neutrons. These form $0.151/2 \approx 0.076$ helium-4 nuclei, leaving $1 - 0.151 = 0.849$ protons as hydrogen nuclei. The ratio He : H is about $0.089$.

(ii) The mass ratio is $4 \times 0.089 = 0.356$, a mass fraction of $\frac{0.356}{1.356} \approx 26.3\%$.

**(d)** Albert is not correct. Only free neutrons are unstable, and the vast majority of neutrons are bound in nuclei, mainly helium-4. Moreover, fusion in stars decreases the hydrogen fraction.

**(e)** (i) Each reaction releases $4m_pc^2 - m_{He}c^2 = 4(938.3) - 3728.4 = 24.8$ MeV. The hydrogen density went from $(1-0.263)\times10^{-19} = 7.37\times10^{-20}$ to $7.0\times10^{-20}\ \text{kg/m}^3$, a difference of $3.7\times10^{-21}\ \text{kg/m}^3$. The energy released per cubic kiloparsec is

$$E = 24.8\ \text{MeV}\times\frac{3.7\times10^{-21}}{4\times1.6726\times10^{-27}}\ \text{m}^{-3}\times(3.086\times10^{19}\ \text{m/kpc})^3\times1.6022\times10^{-13}\ \text{J/MeV} \approx 6.5\times10^{52}\ \text{J/kpc}^3$$

(ii) $13.8$ Gyr $= 4.35\times10^{17}$ s, so the average power is $1.50\times10^{35}\ \text{W/kpc}^3$, which is about $3.9\times10^{8}\,L_\odot/\text{kpc}^3$.

**(f)** With $n_n/n_p = 0.151$ the proton fraction of baryons is $1/1.151 = 0.869$, so $n_p = 0.869\,\eta\,n_\gamma$:

$$n_p = 0.211\,\eta\left(\frac{k_BT}{\hbar c}\right)^3$$

**(g)** $n_\gamma = 0.243\left(\frac{k_B\times2.725\ \text{K}}{\hbar c}\right)^3 \approx 4.1\times10^{8}\ \text{m}^{-3}$. The critical density is $\rho_{c,0} = 9.2\times10^{-27}\ \text{kg/m}^3$, so $\rho_{b,0} = 3.7\times10^{-28}\ \text{kg/m}^3$ and $n_b = \rho_{b,0}/m_p \approx 0.22\ \text{m}^{-3}$. Hence $\eta \approx 5.4\times10^{-10}$.

**(h)** (i) Half of the neutrons are in deuterium when $n_D/n_n = 1$. Using $n_p$ from part (f),

$$1 = 0.211\,\eta\left(\frac{k_BT}{\hbar c}\right)^3 \times 6\left(\frac{m_nk_BT}{\pi\hbar^2}\right)^{-3/2}\exp\left(\frac{B_D}{k_BT}\right)$$

which simplifies to

$$1 \approx 7\eta\left(\frac{k_BT_{nuc}}{m_nc^2}\right)^{3/2}\exp\left(\frac{B_D}{k_BT_{nuc}}\right)$$

(ii) $T(200\ \text{s}) = 10^{10}/\sqrt{200} \approx 7\times10^{8}$ K, that is $k_BT_{nuc} \approx 0.061$ MeV.

(iii) Substituting,

$$7(5.4\times10^{-10})\left(\frac{0.061}{939.6}\right)^{3/2}\exp\left(\frac{2.22}{0.061}\right) \approx 13$$

The expression depends exponentially on $T$, so 13 is roughly consistent with 1: the exact solution is $k_BT = 0.066$ MeV, which still corresponds to $t_{nuc} \approx 200$ s to one significant figure.

**(i)** The annihilations of $2n_{\bar q}$ quarks and antiquarks give about $2n_{\bar q} \approx n_q + n_{\bar q}$ photons, and the $n_q - n_{\bar q}$ surplus quarks form $(n_q - n_{\bar q})/3$ baryons. Hence

$$\eta = \frac{(n_q-n_{\bar q})/3}{n_q+n_{\bar q}} = \frac{\delta_q}{3} \quad\Rightarrow\quad \delta_q = 3\eta \approx 1.6\times10^{-9}$$
