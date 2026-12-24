---
id: onaa-25-s-p-03
title: Fotografierea Lunii Pline cu o cameră CCD
contest: ONAA
year: 2025
round: Seniori
topics: [Instruments, Optics and Detectors]
difficulty: 2
answer: a) $d_{px} = 10\ \mu$m, $\theta_{px} \approx 103''$; b) $\approx 240$ pixeli; c) zoom $\approx 88$
numericParts: [{"label": {"en": "a) Pixel size", "ro": "a) Dimensiunea unui pixel"}, "value": 10, "unit": "μm", "tolerance": 0.01}, {"label": {"en": "a) Angle covered by one pixel", "ro": "a) Unghiul subîntins de un pixel"}, "value": 103.1, "unit": "''", "tolerance": 0.015}, {"label": {"en": "b) Pixels covered by the full moon (area)", "ro": "b) Pixelii ocupați de Luna Plină (arie)"}, "value": 239, "unit": "pixeli", "tolerance": 0.025}, {"label": {"en": "c) Minimum optical zoom", "ro": "c) Zoom-ul optic minim"}, "value": 87.5, "tolerance": 0.02}]
---

## Problem

Ion fotografiază Luna Plină folosind o cameră CCD cu rezoluția imaginii de $1080 \times 1080$ pixeli. Aria fizică a senzorului este $116{,}64\ \text{mm}^2$, iar obiectivul camerei la zoom optic x1 este $f_{ob} = 20$ mm.

a) Calculați dimensiunea unui pixel în $\mu$m, dar și porțiunea subîntinsă de un pixel în secunde de arc.

b) Câți pixeli ocupă Luna Plină în imagine? Considerați că Luna Plină are un diametru unghiular de $\theta_{LP} = 0{,}5^\circ$.

c) Care este zoom-ul optic minim pentru ca Luna Plină să acopere toată imaginea?

## Solution

**a)** Senzorul este pătrat, de latură $L = N_{px} d_{px}$, deci $A = N_{px}^2 d_{px}^2$ și
$$d_{px} = \frac{\sqrt A}{N_{px}} = \frac{\sqrt{116{,}64\ \text{mm}^2}}{1080} = 10\ \mu\text{m}.$$
Unghiul subîntins: $\theta_{px} = \dfrac{d_{px}}{f_{ob}} = \dfrac{10\ \mu\text{m}}{20000\ \mu\text{m}} = 5\cdot 10^{-4}$ rad $\approx 103''$.

**b)** Aria discului lunar: $A_{LP} = \dfrac{\pi\theta_{LP}^2}{4} \approx 2544690\ \text{arcsec}^2$, iar aria unui pixel este $A_{px} = \theta_{px}^2 \approx 10636\ \text{arcsec}^2$. Rezultă
$$N_{LP} = \frac{\pi\theta_{LP}^2}{4\theta_{px}^2} \approx 240\ \text{pixeli}.$$

**c)** Luna acoperă toată imaginea când diagonala senzorului ($1800''$, adică $0{,}5^\circ$) este egală cu diametrul Lunii. Noua dimensiune unghiulară a unui pixel este
$$\theta^*_{px} = \frac{1800''}{1080\sqrt2} \approx 1{,}178'',$$
deci zoom-ul necesar este $\dfrac{\theta_{px}}{\theta^*_{px}} = \dfrac{103{,}13}{1{,}178} \approx 88$.
