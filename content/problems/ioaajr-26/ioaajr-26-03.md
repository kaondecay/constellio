---
id: ioaajr-26-03
title: Type Ia Supernovae and the Hubble Tension
contest: IOAA-jr
year: 2026
round: Theory
topics: [Cosmology, Distance Modulus, Hubble Constant]
difficulty: 1
answer: $\frac{d_{inferred}}{d_{true}} = 0.964$, $3.6\%$; $H_{0,recal} = 70.3 \pm 1.0 \text{ km s}^{-1}\text{ Mpc}^{-1}$ (decreases); Not consistent within one standard error
numericParts: [{"label": {"en": "(a) $d_{\\text{inferred}} / d_{\\text{true}}$", "ro": "(a) $d_{\\text{dedus}} / d_{\\text{real}}$"}, "value": 0.964, "toleranceAbs": 0.004}, {"label": {"en": "(a) Percentage difference, with respect to the true distance (without sign)", "ro": "(a) Diferența procentuală față de distanța reală (fără semn)"}, "value": 3.62, "unit": "%", "toleranceAbs": 0.09, "acceptAbs": true}, {"label": {"en": "(b) Recalibrated $H_0$", "ro": "(b) $H_0$ recalibrat"}, "value": 70.36, "unit": "\\text{km s}^{-1}\\text{ Mpc}^{-1}", "toleranceAbs": 0.3}, {"label": {"en": "(b) Uncertainty of the recalibrated $H_0$", "ro": "(b) Incertitudinea lui $H_0$ recalibrat"}, "value": 0.964, "unit": "\\text{km s}^{-1}\\text{ Mpc}^{-1}", "range": [0.95, 1]}]
---

## Problem

Type Ia supernovae are widely used as standard candles because of their similar intrinsic brightnesses. Astronomers calibrate the absolute magnitude of Type Ia supernovae using those in low-mass host galaxies, then apply the same calibration to one in a massive host.

(a) However, recent observations suggest the absolute magnitudes of supernovae in massive host galaxies are brighter by approximately 0.08 mag than those in low-mass hosts. This introduces a systematic error in prior measurements of cosmic distances and the expansion rate of the Universe. Calculate the ratio of its prior inferred distance to its true distance and the percentage difference in the inferred distance, with respect to the true distance.

(b) Previous measurements using Type Ia supernovae in the nearby massive host galaxies give $H_{0}=73.0\pm1.0~\text{km s}^{-1}\text{Mpc}^{-1}$. Use your result from part (a) to calculate the recalibrated value of $H_{0}$ and its uncertainty. Does the recalibration increase or decrease $H_{0}$?

(c) $H_{0}$ measurement obtained from Cosmic Microwave Background (CMB) radiation by the Planck satellite is $H_{0}=67.4\pm0.5~\text{km s}^{-1}\text{Mpc}^{-1}$. Is the recalibrated Type Ia supernovae $H_{0}$ from part (b) consistent with the $H_{0}$ measurement obtained by the Planck satellite, within one standard error?

## Hint

## Solution

(a) The distance modulus is $m-M=5~\log_{10}(d)-5$. Since the true supernova is brighter by 0.08 magnitudes, $M_{true}=M_{inferred}-0.08$. Thus,
$$\frac{d_{true}}{d_{inferred}}=10^{0.08/5}=1.038,\quad \frac{d_{inferred}}{d_{true}}=0.964.$$
Therefore, the inferred distance is underestimated by
$$(1-0.964)\times100\%=3.6\%.$$
That is,
$$\frac{d_{inferred}}{d_{true}}=0.964, \quad \%\text{ difference}=3.6\%$$

(b) Since $H_{0}=v/d$, underestimating the distance leads to an overestimate of $H_{0}$. Applying the host-galaxy recalibration therefore decreases the inferred value:
$$\frac{H_{0,recal}}{H_{0,observed}}=\frac{v/d_{true}}{v/d_{inferred}}$$
Thus,
$$H_{0,recal}=\frac{73.0~\text{km s}^{-1}\text{Mpc}^{-1}}{1.038}=70.3~\text{km s}^{-1}\text{Mpc}^{-1}$$
The uncertainty in $H_{0,recal}$ is
$$\Delta H_{0,recal}=\frac{1.0~\text{km s}^{-1}\text{Mpc}^{-1}}{1.038}=1.0~\text{km s}^{-1}\text{Mpc}^{-1}.$$

(c) Compared with Planck, the difference is
$$\Delta H_{0}=(70.3-67.4)~\text{km s}^{-1}\text{Mpc}^{-1}=2.9~\text{km s}^{-1}\text{Mpc}^{-1},$$
$$\sigma_{combined}=\sqrt{1.0^{2}+0.5^{2}}~\text{km s}^{-1}\text{Mpc}^{-1}=1.1~\text{km s}^{-1}\text{Mpc}^{-1},$$
corresponding to $\Delta H_{0}/\sigma_{combined}\approx2.7$. Thus, the recalibration reduces the tension, but the recalibrated value is still not consistent with the Planck measurement within one standard error.
