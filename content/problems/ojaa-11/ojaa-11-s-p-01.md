---
id: ojaa-11-s-p-01
title: Cinematica stelei epsilon Cygni
contest: OJAA
year: 2011
round: Seniori
topics: [Spherical astronomy, Galaxies, Photometry]
difficulty: 4
answer: a) 21,356 pc; b) 108553 ani; c) 1,01; d) 145,88
numericParts: [{"label": {"en": "a) Minimum distance", "ro": "a) Distanța minimă"}, "value": 21.43, "unit": "pc", "toleranceAbs": 0.3}, {"label": {"en": "b) Time until the minimum distance", "ro": "b) Timpul până la distanța minimă"}, "value": 108400, "unit": "ani", "tolerance": 0.05}, {"label": {"en": "c) Apparent magnitude at the minimum distance", "ro": "c) Magnitudinea aparentă la distanța minimă"}, "value": 1.016, "unit": "mag", "toleranceAbs": 0.03}, {"label": "d) $L / L_\\odot$", "value": 144.5}]
---

## Problem

Steaua $\epsilon$ Cygni se află la 72 ani lumină de noi și are magnitudinea aparentă 1,08. Studiind spectrul său s-a observat că linia H$\alpha$ are lungimea de undă $\lambda = 655,975\text{ nm}$ în timp ce în laborator are $\lambda_0 = 656\text{ nm}$. Măsurând de la un an la altul coordonatele ecuatoriale și ținând seama și de precesie, s-a obținut o mișcare proprie pe ascensie dreaptă de $0,356"/\text{an}$ și pe declinație de $0,330"/\text{an}$. Această stea are declinația $33^\circ 58'$ în acest an.
Calculați:
a. Distanța minimă față de noi la care se va afla $\epsilon$ Cygni
b. Intervalul de timp în care $\epsilon$ Cygni ajunge la distanța minimă
c. Magnitudinea aparentă a stelei $\epsilon$ Cygni când ajunge la distanța minimă
d. Raportul dintre energia emisă de $\epsilon$ Cygni în timp de o secundă și energia emisă de Soare în timp de o secundă.

## Solution

**a)**
Distanța în parseci până la $\epsilon$ Cygni este:
$d = \frac{72\text{ a.l.}}{3,26} \approx 22,08\text{ pc}$.
Paralaxa: $\pi = \frac{1}{d} \approx 0,045" $.
Viteza radială $v_r$ rezultă din deplasarea spectrală Doppler:
$\frac{v_r}{c} = \frac{\Delta \lambda}{\lambda_0} \implies v_r = c \cdot \frac{656 - 655,975}{656} = 300000 \cdot \frac{0,025}{656} \approx -11,433\text{ km/s}$ (este negativă, de apropiere. Baremul indică modulul de 11,433 km/s).
Mișcarea proprie anuală $\mu$:
$\mu = \sqrt{(\mu_\delta)^2 + (\mu_\alpha \cos \delta)^2}$. (De notat că de multe ori $\mu_\alpha$ în unități unghiulare include deja termenul $\cos\delta$, dar vom urma formula din barem).
$\mu = \sqrt{0,330^2 + (0,356 \cdot \cos 33^\circ 58')^2} \approx 0,443"/\text{an}$.
Viteza transversală $v_t$:
$v_t = 4,74 \cdot \frac{\mu}{\pi} = 4,74 \cdot \frac{0,443}{0,045} \approx 46,2\text{ km/s}$.
Viteza rezultantă $v$:
$v = \sqrt{v_r^2 + v_t^2} = \sqrt{(-11,433)^2 + 46,2^2} \approx 47,6\text{ km/s}$ (care este echivalent cu $10,0422\text{ UA/an}$).
Unghiul $\theta$ dintre raza vizuală și vectorul viteză spațială:
$\tan \theta = \frac{v_t}{|v_r|} = \frac{46,2}{11,433} \approx 4,041 \implies \theta \approx 76,1^\circ$.
Distanța minimă se atinge când direcția de mișcare este perpendiculară pe raza vectoare a observatorului:
$d_{minim} = d \cdot \sin \theta = 22,08\text{ pc} \cdot \sin 76,1^\circ \approx 21,356\text{ pc}$.

**b)**
Distanța parcursă de stea de-a lungul traiectoriei sale spațiale până la punctul de apropiere maximă este:
$l = d \cdot \cos \theta = 22,08\text{ pc} \cdot \cos 76,1^\circ \approx 5,285\text{ pc}$.
Exprimând în UA: $5,285 \cdot 206265 \approx 1090114\text{ UA}$.
Intervalul de timp necesar $t$:
$t = \frac{l}{v} = \frac{1090114\text{ UA}}{10,042\text{ UA/an}} \approx 108553\text{ ani}$.

**c)**
Magnitudinea absolută a stelei este:
$M = m + 5 - 5 \log_{10} d = 1,08 + 5 - 5 \log_{10}(22,08) \approx -0,63$.
Când steaua se va afla la distanța minimă $d_{minim} = 21,356\text{ pc}$, magnitudinea sa aparentă va fi:
$m_{min} = M - 5 + 5 \log_{10} d_{minim} = -0,63 - 5 + 5 \log_{10}(21,356) \approx 1,0176 \approx 1,01$.

**d)**
Raportul energiei emise în unitatea de timp reprezintă raportul luminozităților:
$\frac{L}{L_\odot} = 10^{0,4(M_\odot - M)}$.
$\frac{L}{L_\odot} = 10^{0,4(4,76 - (-0,63))} = 10^{0,4(5,39)} = 10^{2,156} \approx 145,88$.
Deci $L = 145,88 L_\odot$.
