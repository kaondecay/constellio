---
id: usaaao-24-nao-p-07
title: Photometry of a runner from a geostationary telescope
contest: USAAAO
year: 2024
round: NAO
topics: [Photometry, Instruments, Data analysis]
difficulty: 4
answer: a) 13.56, b) SNR 447 at 355 s, c) SNR 0.033 at 0.026 s, d) $1.31''$/min, e) 3.8 m/s, f) 50 m, 6.8 m, 42%
numericParts: [{"label": {"en": "(a) Apparent bolometric magnitude", "ro": "(a) Magnitudinea bolometrică aparentă"}, "value": 13.56, "unit": "mag", "toleranceAbs": 0.05}, {"label": {"en": "(b) Maximum signal-to-noise ratio", "ro": "(b) Raportul semnal-zgomot maxim"}, "value": 447, "tolerance": 0.01}, {"label": {"en": "(b) Exposure time", "ro": "(b) Timpul de expunere"}, "value": 355, "unit": "s", "tolerance": 0.06}, {"label": {"en": "(c) Maximum signal-to-noise ratio with the background", "ro": "(c) Raportul semnal-zgomot maxim, cu fondul"}, "value": 0.0332, "tolerance": 0.06}, {"label": {"en": "(c) Exposure time with the background", "ro": "(c) Timpul de expunere, cu fondul"}, "value": 0.0263, "unit": "s", "tolerance": 0.05}, {"label": {"en": "(d) Minimum angular velocity", "ro": "(d) Viteza unghiulară minimă"}, "value": 1.31, "unit": "'' / min", "tolerance": 0.02}, {"label": {"en": "(e) Minimum speed of Matthew", "ro": "(e) Viteza minimă a lui Matthew"}, "value": 3.8, "unit": "\\text{m/s}", "tolerance": 0.02}, {"label": {"en": "(f) (i) Spacing of the trees", "ro": "(f) (i) Distanța dintre copaci"}, "value": 50.2, "unit": "m", "range": [47.5, 53]}, {"label": {"en": "(f) (ii) Width of a tree", "ro": "(f) (ii) Lățimea unui copac"}, "value": 6.84, "unit": "m", "range": [6.2, 7.7]}, {"label": {"en": "(f) (iii) Share of the sunlight blocked", "ro": "(f) (iii) Partea din lumina Soarelui care este blocată"}, "value": 42.4, "unit": "%", "range": [40, 45]}]
---
## Problem
David the observation master just launched his new telescope into a geostationary orbit, which he calls the Terrestrial Earth Stalking Satellite (TESS)! To test his telescope, he aims it straight down at his friend Matthew.

(a) Assume Matthew is a perfect gray body radiator with an albedo of $a = 0.60$. Matthew has a surface area of $1.95\ \mathrm{m^2}$ and a temperature of $37\,^\circ\mathrm{C}$. Estimate his apparent bolometric magnitude as seen by TESS. You may make the slightly unrealistic assumption that Matthew is in full sunlight (i.e. his full surface area is reflecting light coming solely from the Sun). Also assume that the Earth's albedo is 0.30, that Matthew is directly below the telescope, and that he radiates isotropically. Hint: the Stefan-Boltzmann Law can be modified for gray bodies with albedo $a$ by multiplying the power by a factor of $(1-a)$. The absolute bolometric magnitude of the Sun is 4.74.

Having captured images of Matthew, he is eager to analyze the data! However, due to various sources of noise, the picture isn't as clear as he expected. The table below gives some of the properties of the telescope's CCD camera.

$$
\begin{array}{c|c|c|c|c|c|c}
\text{Dimensions} & \text{Pixel size} & \text{Focal length} & \text{Read noise} & \text{Dark current} & \text{Saturation} & m_0 \\
\hline
4096\times4096 & 15\ \mu\mathrm{m} & 3.14\ \mathrm{m} & 9\ e^- & 1.1\ e^-/\mathrm{pix/s} & 200000\ e^- & 20.44
\end{array}
$$

(b) What is the maximum signal to noise ratio (SNR) David can get from a single exposure before his pixels saturate? What exposure time would this correspond to? Hint: the value of $m_0$ corresponds to the magnitude at which the detector registers one count/second. The signal to noise ratio for a single CCD pixel with photon flux $P$ can be calculated using the following formula (where $t$ is the exposure time, $D$ is the dark current and $N_r$ is the read noise):

$$
\mathrm{SNR} = \frac{Pt}{\sqrt{Pt + Dt + N_r^2}}
$$

(c) Looking closer at the data, David realizes that there are photon sources other than Matthew. Specifically, the ground produces a lot of background noise. David realizes he cannot include these counts as signal, but they still contribute to the $\sqrt{n}$ photon (shot) noise. You can use the albedo of the Earth given in part (a) for your estimate, and assume that the temperature of the ground is $20\,^\circ\mathrm{C}$. Calculate the new maximum signal to noise ratio and corresponding exposure time.

While analyzing his data, David notices something interesting. He notices that every 45 seconds, the location of Matthew changes by 1 pixel (assume the direction of the motion is exactly parallel to the columns of the detector array). He wonders if this variation could be explained by small vibrations in his satellite.

(d) What would the minimum angular velocity of the satellite have to be in order to explain this movement? Express your answer in arcseconds per minute.

Being the observational master that he is, David knows that his control of the satellite is far too precise for camera jitter to be a viable explanation. Furthermore, as more data comes in, he sees that the movement continues to be in a straight line, something unlikely to be observed if random shaking of the satellite was at fault. Knowing Matthew, he comes up with an alternative explanation: Matthew is in the middle of a cross country race!

(e) What would the minimum velocity Matthew would have to run to produce this movement?

Although Matthew is too dim for David to achieve a reasonable SNR, as an observational master, David uses his knowledge of the dark arts to remove enough noise to do basic photometry experiments. Performing photometry on Matthew, David once again notices something interesting. Matthew's light curve has periodic dips! The figure shows plots of the light curve.

![Light curves of Matthew, (a) over two minutes and (b) over 18 seconds](/problems/usaaao-24-nao-p-07-lightcurves.png)

(f) David hypothesizes that these dips are due to trees being planted at regular intervals along the route, blocking some fraction of the sunlight incident on Matthew (you may assume that the trees are not directly over Matthew and so they do not block any of the light reflected off him). (i) How far apart are these trees planted? (ii) Estimate the width of each tree. (iii) By what factor does each tree reduce the incoming sunlight?

## Solution
(a) Matthew's own gray body emission is $(1-a)A\sigma T^4 = 409.2$ W. The reflected sunlight is

$$
(1-a_\oplus)\,a\,\frac{L_\odot}{4\pi(1\ \mathrm{AU})^2}A = 1114.5\ \mathrm{W}
$$

so $L = 1524$ W. The radius of a geostationary orbit is $r = (GM_\oplus/\omega^2)^{1/3} = 4.22\times10^7$ m, and the distance to Matthew is $r - R_\oplus$. Then

$$
m = M_\odot - 2.5\log_{10}\frac{L}{L_\odot} + 5\log_{10}\frac{r-R_\oplus}{10\ \mathrm{pc}} = 13.56
$$

(b) The count rate is $P = 10^{(m_0-m)/2.5} = 563.7\ e^-/\mathrm{s}$. The SNR is largest for the longest exposure before saturation, $t = 200000/P = 354.8$ s, which gives $\mathrm{SNR} = 446.7$.

(c) The angular size of a pixel is $\theta = 15\ \mu\mathrm{m}/3.14\ \mathrm{m} = 4.78\times10^{-6}$ rad, so a pixel covers a square of side $\theta(r-R_\oplus) = 171$ m, area $2.93\times10^4\ \mathrm{m^2}$. Its gray body emission is $(1-a_\oplus)\sigma AT^4 = 8.57\times10^6$ W and the reflected sunlight is

$$
a_\oplus\frac{L_\odot}{4\pi(1\ \mathrm{AU})^2}A = 1.19\times10^7\ \mathrm{W}
$$

for a total of $2.05\times10^7$ W, which gives $m = 3.24$ and $P_b = 7.56\times10^6\ e^-/\mathrm{s}$. Then

$$
t = \frac{200000}{P+P_b} = 0.0263\ \mathrm{s}, \qquad \mathrm{SNR} = \frac{Pt}{\sqrt{Pt+P_bt+Dt+N_r^2}} = 0.0332
$$

(d) $\omega = \theta/(45\ \mathrm{s}) = 1.06\times10^{-7}$ rad/s $= 1.31''$ per minute. (The official solution misprints the value in rad/s.)

(e) $v = \omega(r - R_\oplus) = 3.80$ m/s.

(f) (i) Nine intervals take just under 2 minutes, about 13.2 s each, so the spacing is $13.2\times3.80 \approx 50$ m.

(ii) A dip lasts about 1.8 s, so the width is $1.8\times3.80 \approx 6.8$ m.

(iii) The relative depth of a dip is about 0.31, or $0.31\times1524 = 472$ W. Only the reflected sunlight is affected, so the fraction of sunlight blocked is $472/1114.5 \approx 42\%$ (the incoming light is reduced to about 0.58 of its value).
