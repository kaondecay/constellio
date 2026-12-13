---
id: onaa-14-s-p-02
title: Densitatea exoplanetei X
contest: ONAA
year: 2014
round: Seniori
topics: [Exoplanets, Radiation]
difficulty: 3
answer: $\rho = \dfrac{3c^2}{4\pi R^2 K}\left(\dfrac{\lambda_{max}-\lambda_{min}}{\lambda_{max}+\lambda_{min}}\right)^2$
---

## Problem

(2 puncte)

**Densitatea exoplanetei X.** O radio sursă se află pe satelitul exoplanetei X. Radio sursa emite tot timpul, dar un observator de pe Pământ nu poate înregistra permanent semnalele emise, datorită eclipsării satelitului de către exoplanetă.

Utilizând un grafic care redă frecvența semnalului înregistrat în funcție de timp, să se determine densitatea exoplanetei. Orbita satelitului este circulară, iar observatorul se află în planul orbitei satelitului. Se cunosc: raza exoplanetei, $R$; constanta atracției universale, $K$; viteza luminii în vid, $c$. Se știe că satelitul evoluează foarte aproape de suprafața exoplanetei.

## Solution

![Pozițiile 1–4 ale satelitului pe orbită și direcția spre observator](/problems/onaa-14-s-p-02-orbita.png)

Din grafic se citesc lungimile de undă extreme ale semnalului, $\lambda_{min}$ (satelitul se apropie cu viteza maximă, poziția 3) și $\lambda_{max}$ (satelitul se depărtează cu viteza maximă, poziția 1). Efectul Doppler dă

$$\lambda_{max,min} = \lambda_0\left(1 \pm \frac{v}{c}\right)\quad\Rightarrow\quad \frac{v}{c} = \frac{\lambda_{max}-\lambda_{min}}{\lambda_{max}+\lambda_{min}}.$$

Satelitul evoluează foarte aproape de suprafață, deci $v^2 = KM/R$ cu $M = \tfrac{4}{3}\pi R^3\rho$, adică $v^2 = \tfrac{4}{3}\pi K\rho R^2$. Rezultă

$$\rho = \frac{3v^2}{4\pi K R^2} = \frac{3c^2}{4\pi R^2 K}\left(\frac{\lambda_{max}-\lambda_{min}}{\lambda_{max}+\lambda_{min}}\right)^2.$$
