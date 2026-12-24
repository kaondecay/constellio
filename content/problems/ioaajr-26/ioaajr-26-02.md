---
id: ioaajr-26-02
title: The Lighthouse of Alexandria
contest: IOAA-jr
year: 2026
round: Theory
topics: [Geometry, Photometry, Astrophysics]
difficulty: 1
answer: $d \approx 37.4 \text{ km}$; $L_{V} = 57.7 \text{ W}$; $m_{wood} \approx 3.4 \times 10^{2} \text{ kg}$, $m_{oil} \approx 1.6 \times 10^{2} \text{ kg}$
numericParts: [{"label": {"en": "(a) Distance $d$", "ro": "(a) Distanța $d$"}, "value": 37.4, "unit": "km", "tolerance": 0.03}, {"label": {"en": "(b) Luminosity $L_V$ (for the Sun $m_V = -26.74$, $L_V = 4.59 \\times 10^{25}$ W)", "ro": "(b) Luminozitatea $L_V$ (pentru Soare $m_V = -26.74$, $L_V = 4.59 \\times 10^{25}$ W)"}, "value": 57.8, "unit": "W"}, {"label": {"en": "(c) Mass of wood or papyrus", "ro": "(c) Masa de lemn sau papirus"}, "value": 347, "unit": "kg"}, {"label": {"en": "(c) Mass of oil", "ro": "(c) Masa de ulei"}, "value": 161, "unit": "kg"}]
---

## Problem

![first-image](/problems/ioaajr-26-02-pb-1.png)

Based on historical texts, the Lighthouse of Alexandria (Figure 2.1) was as bright as a star and visible far offshore. Its height was approximately 110 m. Neglect atmospheric effects and use the average radius of the Earth $R_{\oplus}=6371$ km.

(a) Assuming that its visibility was limited by the curvature of the Earth, how far could the lighthouse be seen? Take the light source to be at the top of the lighthouse and the observer at sea level. Ignore the height of the observer.

(b) Assume that the light source was a point source with apparent V-band magnitude 0.00 when it appeared on the horizon. Estimate its V-band luminosity in Watts, assuming free propagation of light in all directions.

(c) Burning wood or papyrus yields $2.0\times10^{7}\text{ J/kg}$ while burning oil yields $4.3\times10^{7}\text{ J/kg}$. Only 0.030% of the energy from either fuel is emitted as light in the V band. Calculate the mass of fuel required for a 10-hour night for each case: wood or papyrus only, and oil only.

## Hint

## Solution

(a) Let $R_{\oplus}$ be the radius of the Earth, $h$ the height of the lighthouse, and $d$ the distance from the top of the lighthouse to the horizon. From the Pythagorean theorem,
$$(R_{\oplus}+h)^{2}=R_{\oplus}^{2}+d^{2},$$
$$d^{2}=(R_{\oplus}+h)^{2}-R_{\oplus}^{2}$$
$$d^{2}=2R_{\oplus}h+h^{2}.$$
Since $h\ll R_{\oplus}$,
$$d\approx\sqrt{2R_{\oplus}h}.$$
Therefore,
$$d\approx\sqrt{2(6371~\text{km})(0.110~\text{km})},$$
$$d\approx37.4~\text{km}$$

![first-image](/problems/ioaajr-26-02-sol-1.png)

Using the spherical distance between the observer and the lighthouse is accepted. If $\theta$ is the angle subtended at the center of the Earth between the observer and the lighthouse, then
$$\cos\theta=\frac{R_{\oplus}}{R_{\oplus}+h}.$$
Since $\cos\theta\approx1-\frac{\theta^{2}}{2}$ and $\frac{R_{\oplus}}{R_{\oplus}+h}=\left(1+\frac{h}{R_{\oplus}}\right)^{-1}\approx1-\frac{h}{R_{\oplus}}$ it follows that
$$\theta\approx\sqrt{\frac{2h}{R_{\oplus}}},$$
making $\theta R_{\oplus}\approx\sqrt{2R_{\oplus}h}$. Hence, the spherical distance is approximately 37.4 km.

(b) Assume that the light source radiated isotropically as a point source. We can estimate the luminosity by comparing the lighthouse with the Sun as follows:
$$m_{V}-m_{V,\odot}=-2.5~\log_{10}\left(\frac{F_{V}}{F_{V,\odot}}\right),$$
$$\frac{F_{V}}{F_{V,\odot}}=10^{-0.4(m_{V}-m_{V,\odot})},$$
$$\frac{F_{V}}{F_{V,\odot}}=10^{-0.4[0.00-(-26.74)]}$$
$$\frac{F_{V}}{F_{V,\odot}}\approx2.01\times10^{-11}.$$
The flux from an isotropic source is
$$F=\frac{L}{4\pi d^{2}}.$$
Thus,
$$\frac{F_{V}}{F_{V,\odot}}=\frac{L_{V}}{L_{V,\odot}}\left(\frac{1~\text{AU}}{d}\right)^{2}$$
$$L_{V}=L_{V,\odot}\frac{F_{V}}{F_{V,\odot}}\left(\frac{d}{1~\text{AU}}\right)^{2}$$
The V-band luminosity of the lighthouse is
$$L_{V}=57.7~\text{W}$$

(c) For a 10-hour night, the total energy emitted as visible light during one night is
$$E_{V}=(57.7~\text{W})(3.6\times10^{4}\text{ s})$$
$$E_{V}=2.08\times10^{6}\text{ J}.$$
Since only 0.030% of the energy released by the fuel is converted into visible light, the total energy that must be supplied by the fuel is
$$E_{fuel}=\frac{2.08\times10^{6}\text{ J}}{3.0\times10^{-4}}=6.9\times10^{9}\text{ J}$$
For wood, the required mass is
$$m_{wood}=\frac{6.9\times10^{9}\text{ J}}{2.0\times10^{7}\text{ J/kg}}\approx3.4\times10^{2}\text{ kg}$$
For oil, the required mass is
$$m_{oil}=\frac{6.9\times10^{9}\text{ J}}{4.3\times10^{7}\text{ J/kg}}\approx1.6\times10^{2}\text{ kg}$$
