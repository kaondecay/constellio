---
id: ojaa-14-s-p-01
title: Cinematica stelei Merak
contest: OJAA
year: 2014
round: Seniori
topics: [Spherical astronomy, Galaxies, Photometry]
difficulty: 4
answer: a) \mu=0,056"/an, v_r=-12 km/s, v_t=6,5 km/s; b) d_{min}=11,6 pc peste 1,5 milioane ani; c) 0,7^{m}
numericParts: [{"label": {"en": "a) Total proper motion $\\mu$, in arcseconds per year", "ro": "a) Mișcarea proprie totală $\\mu$, în secunde de arc pe an"}, "value": 0.0564, "unit": "'' / an", "tolerance": 0.05}, {"label": {"en": "a) Radial velocity (negative when approaching)", "ro": "a) Viteza radială (negativă la apropiere)"}, "value": -12, "unit": "km/s", "tolerance": 0.03}, {"label": {"en": "a) Tangential velocity", "ro": "a) Viteza transversală"}, "value": 6.51, "unit": "km/s", "tolerance": 0.05}, {"label": {"en": "b) Time until the minimum distance", "ro": "b) Timpul până la distanța minimă"}, "value": 1530000, "unit": "ani", "tolerance": 0.05}, {"label": {"en": "b) Minimum distance", "ro": "b) Distanța minimă"}, "value": 11.62, "unit": "pc", "tolerance": 0.03}, {"label": {"en": "c) Apparent magnitude at that moment", "ro": "c) Magnitudinea aparentă în acel moment"}, "value": 0.704, "unit": "mag", "toleranceAbs": 0.05}]
---

## Problem

Steaua Merak, având paralaxa $\pi=0,04107"$ și magnitudinea aparentă $m=2,31$, avea în anul 2000 coordonatele măsurate prin observații $\alpha=11^\text{h}01^\text{m} 50,5^\text{s}$ și $\delta=+56^\circ 22' 57"$, iar în 2008 avea coordonatele $\alpha=11^\text{h} 01^\text{m} 50,543552^\text{s}$ și $\delta=+56^\circ 22' 56,73"$. Linia $H_\alpha$ observată în spectrul stelei are lungimea de undă 656,25375 nm. Valoarea lungimii de undă măsurată în laborator pentru aceeași linie spectrală este 656,28 nm. Să se determine:
a) mișcarea proprie a stelei, viteza radială și cea transversală;
b) intervalul de timp după care va fi steaua la distanța minimă și valoarea acestei distanțe;
c) magnitudinea aparentă pe care o va avea steaua la momentul respectiv.

## Solution

**a)** Intervalul de timp este $\Delta t = 8\text{ ani}$.
Variația coordonatelor:
$\Delta \alpha = 0,043552^\text{s} \implies \mu_\alpha = \frac{0,043552}{8} = 0,005444^\text{s}/\text{an}$.
$\Delta \delta = -0,27" \implies \mu_\delta = \frac{-0,27}{8} = -0,03375"/\text{an}$.
Mișcarea proprie totală (unde declinația $\delta$ este valoarea medie de $\approx 56^\circ 23'$):
$$ \mu = \sqrt{\mu_\delta^2 + (15 \mu_\alpha \cos \delta)^2} \approx 0,056434"/\text{an} $$
Viteza transversală este:
$$ v_t = 4,74 \frac{\mu}{\pi} = 4,74 \cdot \frac{0,056434}{0,04107} \approx 6,5\text{ km/s} $$
Viteza radială din efectul Doppler:
$$ v_r = c \frac{\Delta \lambda}{\lambda_0} = c \frac{656,25375 - 656,28}{656,28} \approx -12\text{ km/s} $$
Viteza totală spațială este $v = \sqrt{v_r^2 + v_t^2} = \sqrt{(-12)^2 + 6,5^2} \approx 13,65\text{ km/s}$.

**b)** Distanța actuală a stelei este $d = \frac{1}{\pi} = \frac{1}{0,04107} \approx 24,3\text{ pc}$.
Unghiul $\theta$ dintre raza vectoare și vectorul viteză spațială:
$$ \tan \theta = \frac{v_t}{|v_r|} = \frac{6,5}{12} \approx 0,541 \implies \theta \approx 28,44^\circ $$
Distanța parcursă până la apropierea maximă (punctul în care traiectoria rectilinie e perpendiculară pe raza vectoare a Pământului):
$$ D = d \cdot \cos \theta \approx 21,4\text{ pc} $$
Distanța minimă este:
$$ d' = d \cdot \sin \theta \approx 11,6\text{ pc} $$
Timpul necesar:
$$ \Delta t = \frac{D}{v} = \frac{21,4 \cdot 3,08 \cdot 10^{13}\text{ km}}{13,65\text{ km/s}} \approx 1.533.629\text{ ani} $$

**c)** Evoluția magnitudinii depinde de raportul distanțelor:
$$ \frac{E}{E'} = \left(\frac{d'}{d}\right)^2 = 10^{-0,4(m - m')} $$
$$ m' = m + 5 \log\left(\frac{d'}{d}\right) = 2,31 + 5 \log\left(\frac{11,6}{24,3}\right) \approx 0,7^\text{m} $$
