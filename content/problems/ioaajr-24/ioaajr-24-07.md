---

id: ioaajr-24-07

title: Gravitational Lensing of the Cosmic Horseshoe Galaxy

contest: IOAA-jr

year: 2024

round: Theory

topics: [Galaxies, Cosmology]

difficulty: 4

answer: $\lambda_{\text{obs}} = 2217.6\text{ nm}$; $m_{\text{corr}} = 24.19$; $F_{\text{app}} = 2.29\times 10^{-5}\text{ Jy}$, $F_{\text{corr}} = 7.64\times 10^{-7}\text{ Jy}$; $S_{\text{app}} = 23.3\text{ mag arcsec}^{-2}$; $r_{\text{gal}} = 3\text{ kpc}$
numericParts: [{"label": "1. $\\lambda_{\\text{obs}}$", "value": 2217.6, "unit": "nm", "tolerance": 0.01}, {"label": {"en": "2. Magnitude corrected for lensing", "ro": "2. Magnitudinea corectată pentru efectul de lentilă"}, "value": 24.19, "unit": "mag", "toleranceAbs": 0.1}, {"label": {"en": "3. (a) Apparent flux density", "ro": "3. (a) Densitatea de flux aparentă"}, "value": 2.29e-5, "unit": "Jy"}, {"label": {"en": "3. (b) Flux density corrected for magnification", "ro": "3. (b) Densitatea de flux corectată pentru mărire"}, "value": 7.64e-7, "unit": "Jy"}, {"label": {"en": "4. Apparent surface density (surface brightness)", "ro": "4. Densitatea superficială aparentă (strălucirea de suprafață)"}, "value": 23.28, "unit": "\\text{mag/arcsec}^2", "toleranceAbs": 0.1}, {"label": {"en": "5. Radius of the galaxy", "ro": "5. Raza galaxiei"}, "value": 2.97, "unit": "kpc"}]

---



## Problem



The Cosmic Horseshoe is a gravitationally lensed galaxy at $z=2.379$. It has a magnification factor ($\mu=30$). The magnification that occurs due to gravitational lensing is analogous to that provided by an optical telescope, but is due to the gravitational effects of massive bodies. Answer some questions about this galaxy to help a researcher. [Note: AB magnitudes are converted analogously to the magnitude scale that you are familiar with. The average flux density of an object is the Flux ($F$) of that object divided by the bandwidth $\Delta\nu$ of the detector.]

1. At what wavelength ($\lambda_{\text{obs}}$) would you expect to detect the $H_{\alpha}$ emission line emitted by this galaxy? [Note: $\lambda_{\text{rest}}=656.3\text{ nm}$.]
2. Source plane reconstruction is the technique by which the lensing effects on the galaxy are estimated, in order to get an understanding of the galaxy's morphology. We use the technique and now need to determine the object's physical properties. Using the Hubble Space Telescope (HST), the F606W band AB magnitude is found to be 20.5. What is the object's magnitude after correcting for lensing?
3. One can convert from AB magnitudes to flux density by using the fact that a source at 0 AB magnitude has 3631 Jy of flux density. What is (a) the apparent flux density of the Cosmic Horseshoe and (b) what is the magnification corrected flux density?
4. The Cosmic Horseshoe is observed to have its F606W UV continuum emission spread across an area of $13\text{ arcsec}^{2}$. What is its apparent UV continuum emission surface density, in units of $\text{mag arcsec}^{-2}$?
5. If the angular scale at the Horseshoe's redshift is $8\text{ kpc arcsec}^{-1}$, what is the radius of the galaxy, assuming that its a face-on disk?



## Hint







## Solution



1. 

$$\lambda_{\text{obs}}=(1+z)\times\lambda_{\text{rest}}=3.379\times656.3\text{ nm}=2217.6\text{ nm}$$

2. Lensing is multiplicative on the flux. So:

$$m_{\text{corr}}=m_{\text{obs}}+2.5\log(30)=24.19$$

3. 

$$f_{\text{obs}}=3631\times10^{-\frac{20.5}{2.5}}\text{ Jy}=2.29\times10^{-5}\text{ Jy}$$

$$f_{\text{corr}}=\frac{f_{\text{obs}}}{\mu}=7.64\times10^{-7}\text{ Jy}$$

4. 

$$\Sigma_{\text{UV}}=f_{\text{obs}}/13$$

In magnitudes:

$$\Sigma_{\text{UV}}^{\prime}=-2.5\log(\Sigma_{\text{UV}}/3631)=23.3\text{ mag arcsec}^{-2}$$

5. 

$$r=\sqrt{\frac{13\times8^{2}}{\pi\mu}}=3\text{ kpc}$$

---
