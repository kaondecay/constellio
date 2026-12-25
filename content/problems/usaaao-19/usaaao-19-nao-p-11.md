---
id: usaaao-19-nao-p-11
title: Cygnus X-1: orbit, accretion disk and black hole spin
contest: USAAAO
year: 2019
round: NAO
topics: [Black Holes, Binaries and Variables]
difficulty: 5
answer: a) $e = 0.0265$, b) $a_1 = 9.23\times10^9$ m, c) $M \approx 12.1\,M_\odot$, d) $T_{peak} \approx 4.0\times10^6$ K, e) $r_{last} \approx 68$ km, f) $a_* \approx 0.6$ (e with $r_{last} = \eta r_{peak}$, the statement's relation being reversed; f has no answer box)
numericParts: [{"label": {"en": "(a) Eccentricity", "ro": "(a) Excentricitatea"}, "value": 0.0265, "toleranceAbs": 6e-4}, {"label": {"en": "(b) Semi-major axis of the orbit of HDE 226868", "ro": "(b) Semiaxa mare a orbitei lui HDE 226868"}, "value": 9.23e9, "unit": "m", "tolerance": 0.01}, {"label": {"en": "(c) Mass of Cygnus X-1", "ro": "(c) Masa lui Cygnus X-1"}, "value": 12.1, "unit": "M_\\odot", "toleranceAbs": 0.15}, {"label": {"en": "(d) $T_{peak}$, using Wien's law for the wavelength", "ro": "(d) $T_{peak}$, cu legea lui Wien pentru lungimea de undă"}, "value": 4000000, "unit": "K", "range": [3450000, 4350000]}, {"label": {"en": "(e) Inner radius of the disk $r_{last}$, with $r_{last} = \\eta r_{peak}$", "ro": "(e) Raza interioară a discului $r_{last}$, cu $r_{last} = \\eta r_{peak}$"}, "value": 67.8, "unit": "km", "range": [58, 93.5]}]
---

## Problem
Cygnus X-1/HDE 226868 is a binary system consisting of a black hole, Cygnus X-1, and the blue supergiant HDE 226868. The mass of HDE 226868 is $30\,M_\odot$ and the period of the binary system is 5.6 days. Radial velocity data reveal that the orbital velocity of HDE 226868 is 116.68 km/s at apoapse and 123.03 km/s at periapse.

(a) Determine the eccentricity of the orbit of HDE 226868.

(b) Determine the length of the semimajor axis of the orbit of HDE 226868.

(c) Determine the mass of Cygnus X-1, to at least 3 significant figures.

The peak blackbody temperature of an accretion disk occurs at a distance $r_{peak}$ and has a value $T_{peak}$. One can determine it by assuming that it corresponds to the peak in the x-ray spectrum. Due to relativistic effects, the actual peak blackbody temperature $T_{peak}$ is related to the peak color temperature $T_{color}$ derived from observed spectral data by $T_{color} = f_{GR}f_{col}T_{peak}$, where $f_{GR} \approx 0.510$ and $f_{col} \approx 1.7$. Three x-ray spectra of Cygnus X-1 are shown in Figure 4.

![Figure 4: three x-ray spectra of Cygnus X-1, SP1 to SP3 (Gou et al. 2011)](/problems/usaaao-19-nao-p-11-spectra.png)

(d) Using spectrum SP2, determine the peak blackbody temperature $T_{peak}$ of the accretion disk around Cygnus X-1.

The total luminosity of the blackbody component of the accretion disk can be estimated by $L_{disk} \approx 4\pi\sigma r_{peak}^2T_{peak}^4$ (Makishima et al. 1986). The radius $r_{last}$ of the innermost edge of the accretion disk is related to the radius $r_{peak}$ of the peak blackbody temperature by $r_{peak} = \eta r_{last}$, where $\eta \approx 0.63$. In 1996, the blackbody luminosity of the accretion disk around Cygnus X-1 was estimated to be $2.2\times10^{37}$ erg/s.

(e) Determine the radius $r_{last}$ of the innermost edge of the accretion disk around Cygnus X-1.

Assume that the innermost edge of the accretion disk is located at the innermost stable circular orbit (ISCO), whose radius $r_{isco}$ depends on the spin of the black hole. The relationship between $r_{isco}$ and the spin parameter $a_*$ of the black hole can be estimated by
$$r_{isco} = \frac{GM}{c^2}\left(\sqrt{8.354\left[(2-a_*)^2 - 1\right]} + 1\right)$$

(f) Determine the spin parameter $a_*$ of Cygnus X-1.

**Note:** the relation before part (e) is printed the wrong way round. The official solution uses $r_{last} = \eta r_{peak}$, with $\eta \approx 0.63$; use this in (e).

## Solution
**(a)** Angular momentum conservation gives $v_p r_p = v_a r_a$, so
$$e = \frac{v_p - v_a}{v_p + v_a} = \frac{123.03 - 116.68}{123.03 + 116.68} = 0.0265$$

**(b)** By Kepler's second law, $\pi a_1^2\sqrt{1-e^2} = \tfrac12a_1(1+e)v_aP$, so
$$a_1 = \sqrt{\frac{1+e}{1-e}}\,\frac{v_aP}{2\pi} = 9.23\times10^9\text{ m}$$

**(c)** With $a = a_1 + a_2$, $m_1a_1 = m_2a_2$ and $a^3 = \frac{G(m_1+m_2)}{4\pi^2}P^2$, solving by iteration gives $m_2 = 2.40\times10^{31}$ kg $= 12.1\,M_\odot$.

**(d)** SP2 peaks at about 1.5 keV ($2.4\times10^{-16}$ J). Using $E = hc/\lambda$ and Wien's law,
$$T_{color} = \frac{Eb}{hc} = 3.50\times10^6\text{ K}, \qquad T_{peak} = \frac{T_{color}}{f_{GR}f_{col}} = 4.04\times10^6\text{ K}$$

**(e)** With $L = 2.2\times10^{30}$ W,
$$r_{peak} = \frac{1}{T_{peak}^2}\sqrt{\frac{L}{4\pi\sigma}} = 108\text{ km}$$
The official solution then uses $r_{last} = \eta r_{peak} = 68$ km, which is adopted here.

**Note:** the relation in the statement, $r_{peak} = \eta r_{last}$, appears to be misprinted: it would put the temperature peak inside the inner edge of the disk, and would give $r_{last} = 171$ km, for which no spin with $|a_*| \le 1$ exists in part (f). The answer box of (e) uses the relation of the official solution.

**(f)** The official solution file stops at part (e). With $M = 12.1\,M_\odot$, $GM/c^2 = 17.9$ km, so $r_{isco}/(GM/c^2) = 3.80$. Then
$$(2-a_*)^2 = 1 + \frac{(3.80-1)^2}{8.354} = 1.94$$
and $a_* \approx 0.6$.

**Note:** part (f) has no answer box. There is no official value, and the spin depends strongly on how the peak of SP2 is read: a $T_{peak}$ from $3.5\times10^6$ to $4.35\times10^6$ K gives $a_*$ from about 0.27 to 0.73.
