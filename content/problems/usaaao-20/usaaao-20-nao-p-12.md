---
id: usaaao-20-nao-p-12
title: Sunspot magnetograms of January 2020
contest: USAAAO
year: 2020
round: NAO
topics: [Data analysis, Stellar physics]
difficulty: 4
answer: a) III, b) $26^\circ$ to $29^\circ$, d) $61.1^\circ$, $89.7^\circ$, $29.2^\circ$, e) disk/spot $\approx 1.9\times10^6$, f) yes, g) $\approx 1.0\times10^{10}$ yr
numericParts: [{"label": {"en": "(b) Latitude of the sunspots (absolute value)", "ro": "(b) Latitudinea petelor solare (valoare absolută)"}, "value": 27, "unit": "°", "range": [24, 30], "acceptAbs": true}, {"label": {"en": "(d) Angle opposite the side of $0.176°$", "ro": "(d) Unghiul opus laturii de $0{,}176°$"}, "value": 61.1, "unit": "°", "toleranceAbs": 0.4}, {"label": {"en": "(d) Angle opposite the side of $0.201°$", "ro": "(d) Unghiul opus laturii de $0{,}201°$"}, "value": 89.7, "unit": "°", "toleranceAbs": 0.4}, {"label": {"en": "(d) Angle opposite the side of $0.0981°$", "ro": "(d) Unghiul opus laturii de $0{,}0981°$"}, "value": 29.2, "unit": "°", "toleranceAbs": 0.4}, {"label": {"en": "(e) Area of the disk / observed area of the sunspot", "ro": "(e) Aria discului / aria observată a petei"}, "value": 1940000, "tolerance": 0.06}, {"label": {"en": "(g) Time on the main sequence", "ro": "(g) Timpul petrecut pe secvența principală"}, "value": 1.01e10, "unit": "yr", "range": [9.6e9, 1.08e10]}]
---

## Problem
Figure 2 shows two magnetograms of the Sun taken with the Helioseismic and Magnetic Imager (HMI) at the Solar Dynamics Observatory (SDO) towards the end of January 2020. The picture on the left was taken three days after the image on the right.

![Figure 2: two solar magnetograms taken at the end of January 2020](/problems/usaaao-20-nao-p-12-magnetograms.png)

(a) Select the pair of images (numbered from I to V) in which the lines are drawn at the Sun's equator and the Xs correspond to the position of each sunspot 4 days before the pictures were taken.

![Option I](/problems/usaaao-20-nao-p-12-option-1.png)

![Options II, III and IV](/problems/usaaao-20-nao-p-12-options-2-4.png)

![Option V](/problems/usaaao-20-nao-p-12-option-5.png)

(b) Estimate the absolute value of the latitude of both sunspots in Figure 2.

(c) Figure 3 is a magnetogram of the Sun in normal activity. It is possible to notice that the sunspots have different orientations in different hemispheres. In one of the hemispheres, each spot has the white part on the left and the black one on the right, and vice versa. However, this is not the case for the images presented in Figure 2. Suggest an explanation for the anomaly in the images of Figure 2.

![Figure 3: magnetogram of the Sun in normal activity](/problems/usaaao-20-nao-p-12-normal-sun.png)

(d) Assume for the sake of simplicity that a specific sunspot has a shape very similar to that of a spherical triangle. The sides of the triangle are equal to $0.176^\circ$, $0.0981^\circ$ and $0.201^\circ$. Calculate the value of the three internal angles in degrees.

For the following parts, assume that this sunspot is centered at $7.89^\circ$ South and $51.74^\circ$ East of the center of the solar disk for an observer on Earth.

(e) For an observer on Earth, what is the ratio between the area of the solar disk and the observed area of the sunspot? Note that the required ratio is between the areas observed by someone on Earth, not the ratio between the actual areas. The area of a spherical triangle is equal to $\pi R^2E/180^\circ$, in which the spherical excess $E$ (in degrees) is equal to the sum of the internal angles minus $180^\circ$ and $R$ is the radius of the sphere on which the spherical triangle lies.

(f) If an observer on Earth uses a huge f/5 telescope with a focal length of 13 m to look at this sunspot, will it be possible to resolve it? Visible light is centered at 550 nm.

(g) The Sun generates its luminosity by converting hydrogen into helium in the proton-proton chain. In the most energetic branch of the chain, 4 protons fuse into a helium nucleus. Considering that only 10% of the solar mass can be converted into energy, calculate the time that the Sun spends on the Main Sequence.

## Solution
**(a)** III.

**(b)** Between $26^\circ$ and $29^\circ$. Sunspot pairs appear at about the same absolute latitude in the two hemispheres, one north and one south.

**(c)** The Sun's magnetic polarity reverses every 11 year (Schwabe) cycle, which reverses the orientation of the spot pairs in each hemisphere. The images of Figure 2 were likely taken during this transition between cycles, which explains the anomaly.

**(d)** By the spherical law of cosines,
$$\cos A = \frac{\cos0.176^\circ - \cos0.0981^\circ\cos0.201^\circ}{\sin0.0981^\circ\sin0.201^\circ} \;\Rightarrow\; A = 61.1^\circ$$
and the law of sines gives $B = 89.7^\circ$ (opposite the side $0.201^\circ$) and $C = 29.2^\circ$.

**(e)** The excess is $E = 1.5\times10^{-4}$ degrees, so the area is $8.4\times10^{-7}\,\pi R_\odot^2$. The spot is seen foreshortened by $\cos i = \cos7.89^\circ\cos51.74^\circ = 0.613$ ($i = 52.2^\circ$). The observed spot to disk ratio is
$$8.4\times10^{-7}\times0.613 = 5.16\times10^{-7}$$
so the disk is about $1.9\times10^6$ times larger than the spot (the official solution quotes the inverse, $5.16\times10^{-7}$). The triangle is so small that treating it as flat gives the same result.

**(f)** The aperture is $D = 13/5 = 2.6$ m, so $\theta = 1.22\lambda/D = 2.58\times10^{-7}$ rad. The shortest side of the spot is $1.19\times10^6$ m, or $7.3\times10^5$ m after foreshortening, which subtends $4.9\times10^{-6}$ rad. This is larger than $\theta$, so yes, the spot can be resolved (ignoring atmospheric seeing).

**(g)** The mass lost per reaction is $4m_H - m_{He} = 4.60\times10^{-29}$ kg, a fraction $6.88\times10^{-3}$. Then
$$E = 0.10\,M_\odot\times6.88\times10^{-3}\,c^2 = 1.23\times10^{44}\text{ J}$$
$$t = \frac{E}{L_\odot} = 3.2\times10^{17}\text{ s} \approx 10\text{ billion years}$$
