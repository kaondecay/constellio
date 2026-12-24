---
id: ioaajr-25-04
title: Exploring NEAs
contest: IOAA-jr
year: 2025
round: Theory
topics: [Instruments, Photometry]
difficulty: 2
answer: $s = 29 \text{ arcsec/pix}$; $l = 1.4 \text{ cm}$; $t_{\text{NEA}} \in [2.16 \text{ s}, 43.2 \text{ s}]$
numericParts: [{"label": {"en": "a) Pixel scale", "ro": "a) Scala pixelilor"}, "value": 29.2, "unit": "'' / pixel", "tolerance": 0.05}, {"label": {"en": "b) Smallest observable feature (linear diameter)", "ro": "b) Cel mai mic detaliu observabil (diametru liniar)"}, "value": 1.42, "unit": "cm", "range": [1.35, 4.4]}, {"label": {"en": "c) Shortest exposure time (Earth's albedo $0.30$)", "ro": "c) Timpul minim de expunere (albedoul Pământului $0.30$)"}, "value": 2.16, "unit": "s", "tolerance": 0.05}, {"label": {"en": "c) Longest exposure time (Earth's albedo $0.30$)", "ro": "c) Timpul maxim de expunere (albedoul Pământului $0.30$)"}, "value": 43.2, "unit": "s", "tolerance": 0.05}]
---

## Problem

Near-Earth Asteroids (NEAs) are small rocky bodies orbiting the Sun in the vicinity of Earth's orbit.
A science mission designed to study a NEA target is operating a spacecraft that will make its closest approach to the target at a distance of $\Delta_{c}=100\text{ m}$. One of the instruments aboard the spacecraft is a CCD camera called the Asteroid Framer (AF), which can acquire images in the V-band at an effective wavelength of $\lambda = 550\text{ nm}$. After the mission launched, the operations team conducted initial tests by acquiring images of the Earth using the AF camera with an aperture diameter of $D=10\text{ mm}$. At that time, the spacecraft was at a distance of $d=1.5\times10^{6}\text{ km}$ from Earth. The Earth was observed on the images within a photometric aperture of $\alpha_{\oplus}=60\text{ pixels in diameter}$.

a) Compute the pixel scale in arcseconds per pixel.
b) Estimate the linear diameter of the smallest morphological feature that can be observed on the surface of the asteroid at the closest approach.

The saturation test on initial images showed Earth was just over-exposed at 10s exposure time and just under-exposed at 0.5s (under-exposed means signal-to-noise ratio < 5). Using this data, the operations team can determine the exposure time interval allowed to observe the NEA target, which has the expected albedo of $A=0.10$. Ignore phase angle.

Note: Assume that the detected signal is proportional to the object's surface brightness and the exposure time, and that the surface brightness is proportional to the albedo divided by the square of its distance from the Sun.

c) Determine the corresponding exposure time interval for which the planned observations of the NEA target at the closest approach will be successful without any under-exposure or over-exposure. At that time, the target will be located at $r_{\text{NEA}}=1.20\text{ au}$ from the Sun.

## Hint



## Solution

a) The pixel scale can be calculated as the ratio between the angular dimension and the corresponding number of pixels within which it is observed,
Numerically,
$$s=\frac{2R_{\oplus}/d}{\alpha_{\oplus}}$$
$$s=\frac{2\times6.378\times10^{3}}{1.50\times10^{6}}\times\frac{180\times3600}{\pi}\times\frac{1}{60}=29\text{ arcsec/pix}$$

b) First, we apply the Rayleigh criterion to quantify the diffraction effects,
$$\theta=1.22\frac{\lambda}{D}=\frac{1.22\times550\times10^{-9}\text{m}}{0.01\text{ m}}\times\frac{180\times3600}{\pi} \approx 13.8\text{ arcsec}$$

The minimum angular separation calculated above is less than the angular resolution of the camera:
$$\theta<s\times(1\text{ pix})$$

Thus, the minimum size of a detectable feature should be comparable to the linear projection of a single pixel:
$$l=s\times(1\text{ pix})\times\Delta_{c}$$

Note for graders: Solutions using 2 or 3 pixels for the estimations will receive full scores.

Numerically,
$$l=29\text{ arcsec}\times\frac{\pi}{180\times3600}\times100\text{ m}=1.4\text{ cm}$$

c) The detected signal per pixel is proportional to the product of the surface brightness of the object, measured in $\text{W}/(\text{m}^{2}\cdot \text{sr})$, and the exposure time:
$$S\propto Bt$$

The surface brightness is due to the sunlight reflected by the object, so it is proportional to the albedo and the inverse of the squared heliocentric distance:
$$B\propto\frac{A}{r^{2}}$$

Comparing the surface brightnesses of Earth and the NEA target, one gets:
$$\frac{B_{\text{NEA}}}{B_{\oplus}}=\frac{A_{\text{NEA}}r_{\oplus}^{2}}{A_{\oplus}r_{\text{NEA}}^{2}}$$

Remark. The surface brightness is independent of the distance between the sensor and the extended target. Both Earth and the NEA target are extended objects (not point-like sources).
Both objects should be observed under the same conditions (appropriate exposure times), so one can consider similar signal levels recorded for both objects. Thus, considering the first equation:
$$t_{\text{NEA}}=t_{\text{Earth}}\times\frac{A_{\oplus}r_{\text{NEA}}^{2}}{A_{\text{NEA}}r_{\oplus}^{2}}$$

Numerically,
$$t_{\text{NEA}}=t_{\text{Earth}}\times\frac{0.30}{0.10}\times\left(\frac{1.20}{1.00}\right)^{2}=4.32\text{ }t_{\text{Earth}}$$

The exposure time interval will be:
$$2.16\text{ s} \dots 43.2\text{ s}$$

---
