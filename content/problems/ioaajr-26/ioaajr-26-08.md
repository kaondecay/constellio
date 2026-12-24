---
id: ioaajr-26-08
title: Saturn-like Exoplanet Transit
contest: IOAA-jr
year: 2026
round: Theory
topics: [Exoplanets, Transits, Geometry]
difficulty: 3
answer: "Case A: $0.646\\%$; Case B: $1.52\\%$"
numericParts: [{"label": {"en": "Case A: transit depth, for $R_J = 69\\,911$ km", "ro": "Cazul A: adâncimea tranzitului, pentru $R_J = 69\\,911$ km"}, "value": 0.646, "unit": "%", "toleranceAbs": 0.01}, {"label": {"en": "Case B: transit depth, for $R_J = 69\\,911$ km", "ro": "Cazul B: adâncimea tranzitului, pentru $R_J = 69\\,911$ km"}, "value": 1.521, "unit": "%", "toleranceAbs": 0.03}]
---
## Problem

Consider a Saturn-like exoplanet surrounded by an opaque ring that is concentric with the planet and has negligible geometric thickness. The host star has radius $R_{*}=1.00~R_{\odot}$, and the planet has radius $R_{p}=0.800~R_{J}$, where $R_{J}$ is Jupiter's radius. The ring extends uniformly from $R_{in}=1.20~R_{p}$ to $R_{out}=2.20~R_{p}$. The planet undergoes a central transit; i.e., the orbital plane is edge-on to the observer $(i=90^{\circ})$. Both $i$ and $i_{ring}$ are defined as the angle between the orbital plane or the ring plane, respectively, and the plane perpendicular to the line of sight (Figure 8.1A). Assume that the stellar disk has uniform surface brightness as seen by the observer.


![first-image](/problems/ioaajr-26-08-pb-1.png)
Calculate the maximum luminosity reduction (transit depth), expressed as a percentage, at the moment the planet crosses the centre of the stellar disc, for the following ring orientations:

Case A: The ring plane is edge-on to the observer $(i_{ring}=90.0^{\circ})$.

Case B: The ring plane makes an angle $i_{ring}=60.0^{\circ}$ with the plane perpendicular to the line of sight.

In Figure 8.1B, the area of the elliptic sector $POB$ with semi-major axis $a$ and semi-minor axis $b$ is $A_{ell,sec}=\frac{1}{2}ab\arcsin\left(\frac{x}{a}\right)$

## Hint

## Solution

The host star has a radius of
$$R_{*}=1.00~R_{\odot}\approx695~700\text{ km},$$
while the exoplanet has a radius of
$$R_{p}=0.800~R_{J}=0.800\times69911\text{ km}=55~929\text{ km}\approx0.0804~R_{\odot}$$
Therefore, the star-planet radius ratio is
$$\frac{R_{p}}{R_{*}}\approx0.0804.$$

Case A: Edge-On Ring $(i_{ring}=90^{\circ})$

When $i_{ring}=90^{\circ}$, the ring is viewed edge-on and projects as a zero-thickness line. Thus, only the planetary disk blocks light from the host star:
$$A_{blocked,A}=\pi R_{p}^{2}.$$
The transit depth $\delta_{A}$ is:
$$\delta_{A}=\frac{\pi R_{p}^{2}}{\pi R_{*}^{2}}=\left(\frac{R_{p}}{R_{*}}\right)^{2}=(0.0804)^{2}\approx0.00646=0.646\%$$

Case B: Tilted Ring Plane $(i_{ring}=60^{\circ})$

When the ring plane is inclined at an angle of $i_{ring}=60^{\circ}$ its circular boundaries project onto the sky plane as concentric ellipses.

![first-image](/problems/ioaajr-26-08-sol-1.png)

The semi-major axes are $R_{out}$ and $R_{in}$, and the projected semi-minor axes are:
$$b_{out}=R_{out}\cos i_{ring}=2.20~R_{p}\cos(60.0^{\circ})=1.10~R_{p},$$
$$b_{in}=R_{in}\cos i_{ring}=1.20~R_{p}\cos(60.0^{\circ})=0.600~R_{p}.$$
The total projected area of the ring annulus alone is:
$$A_{ring}=\pi(R_{out}^{2}-R_{in}^{2})\cos i_{ring}=\pi((2.20~R_{p})^{2}-(1.20~R_{p})^{2})\cos(60.0^{\circ})=1.70~\pi R_{p}^{2}.$$
To determine how the planetary disk overlaps with the ring system, we compare the planetary radius $R_{p}$ with the projected semi-minor axes of both ring boundaries. Since $b_{out}=1.10~R_{p}>R_{p}$, the outer boundary completely encloses the planetary disk. In contrast, for the inner boundary, $b_{in}=0.60~R_{p}<R_{p}$ indicating that the inner edge intersects the disk. Consequently, we must calculate the unoverlapped inner opening area $A_{planet}$ visible through the center.

Place the projected image of the planet-ring system in the rectangular $(x,y)$-coordinate plane, with the center of the planet at the origin. Orient the system so that the major axis of the inner boundary of the ring is on the $x$-axis. In the first quadrant, we solve the following system of equations for the circular disk and the inner ellipse:
$$\begin{cases}x^{2}+y^{2}=R_{p}^{2}\\ \frac{x^{2}}{R_{in}^{2}}+\frac{y^{2}}{b_{in}^{2}}=1.\end{cases}$$
Substituting $x^{2}=R_{p}^{2}-y^{2}$ into the ellipse equation yields:
$$\frac{R_{p}^{2}-y^{2}}{R_{in}^{2}}+\frac{y^{2}}{b_{in}^{2}}=1$$
$$y^{2}\left(\frac{1}{b_{in}^{2}}-\frac{1}{R_{in}^{2}}\right)=1-\frac{R_{p}^{2}}{R_{in}^{2}};$$
$$y^{2}\left(\frac{R_{in}^{2}-b_{in}^{2}}{R_{in}^{2}b_{in}^{2}}\right)=\frac{R_{in}^{2}-R_{p}^{2}}{R_{in}^{2}}.$$
Solving for $y_{0}$ and evaluating with $R_{in}=1.20~R_{p}$ and $b_{in}=0.600~R_{p}$
$$y_{0}=b_{in}\sqrt{\frac{R_{in}^{2}-R_{p}^{2}}{R_{in}^{2}-b_{in}^{2}}}=0.600~R_{p}\sqrt{\frac{1.44-1.00}{1.44-0.360}}=\sqrt{\frac{0.44}{3}}R_{p}\approx0.383~R_{p},$$
$$x_{0}=\sqrt{R_{p}^{2}-y_{0}^{2}}=\sqrt{1-\frac{0.44}{3}}R_{p}=\sqrt{\frac{2.56}{3}}R_{p}\approx0.924~R_{p}.$$
The unoverlapped opening in the first quadrant is divided by the segment from the origin to $(x_{0},y_{0})$ into two regions: (1) an elliptic sector subtending an angle parameter $\phi_{0}$ from the positive y-axis, and (2) a circular sector subtending an angle $\theta_{0}$ from the positive x-axis.

The characteristic angles corresponding to the intersection point are defined by:
$$\sin\theta_{0}=\frac{y_{0}}{R_{p}}$$
The area of the circular component along the x-axis is:
$$A_{circ,sec}=\pi R_{p}^{2}\frac{\theta_{0}}{2\pi}=\frac{1}{2}R_{p}^{2}\arcsin\left(\frac{y_{0}}{R_{p}}\right)$$
and the area of the elliptic component along the y-axis is:
$$A_{ell,sec}=\frac{1}{2}R_{in}b_{in}\arcsin\left(\frac{x_{0}}{R_{in}}\right)$$
Summing these two components over all four quadrants yields the total area of the central opening $A_{planet}$:
$$A_{planet}=4(A_{ell,sec}+A_{circ,sec})$$
$$=2R_{in}b_{in}\arcsin\left(\frac{x_{0}}{R_{in}}\right)+2R_{p}^{2}\arcsin\left(\frac{y_{0}}{R_{p}}\right)$$
Substituting these values and the parameters $R_{in}=1.20~R_{p}$ and $b_{in}=0.600~R_{p}$ into the expression for $A_{planet}$
$$A_{planet}=[2(1.20)(0.600)(0.879)+2(0.393)]R_{p}^{2}$$
$$=(1.265+0.786)R_{p}^{2}=2.051~R_{p}^{2}\approx0.653~\pi R_{p}^{2}.$$
The total blocked area $A_{blocked,B}$ is the sum of the areas of the ring annulus and the unoverlapped opening area:
$$A_{blocked,B}=A_{ring}+A_{planet}$$
$$=1.70\pi R_{p}^{2}+0.653~\pi R_{p}^{2}=2.353~\pi R_{p}^{2}.$$
Consequently, the maximum transit depth $\delta_{B}$ is:
$$\delta_{B}=\frac{A_{blocked,B}}{\pi R_{*}^{2}}=2.353\left(\frac{R_{p}}{R_{*}}\right)^{2}$$
$$=2.353\times(0.0804)^{2}\approx2.353\times0.646\%\approx1.52\%$$
