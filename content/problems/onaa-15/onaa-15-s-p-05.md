---
id: onaa-15-s-p-05
title: Planeta extrasolară X
contest: ONAA
year: 2015
round: Seniori
topics: [Exoplanets, Magnitudes]
difficulty: 3
answer: $r_{X\Sigma} = 10^{-0{,}2\,(m_\Sigma - m_S)}\,r_{P\Sigma}$
---

## Problem

(2 puncte)

**Planeta extrasolară X.** A fost descoperită exoplaneta X la suprafața căreia temperatura efectivă este aceeași ca și temperatura efectivă de la suprafața Pământului, $T_X = T_P$. Steaua $\Sigma$, în jurul căreia orbitează exoplaneta X, se află la distanța $r_{P\Sigma}$ față de Pământ.

Să se determine distanța $r_{X\Sigma}$, adică distanța dintre exoplaneta X și steaua $\Sigma$, reprezentând raza orbitei exoplanetei X în jurul stelei $\Sigma$. Se cunosc: $m_S$ – magnitudinea aparentă a Soarelui; $m_\Sigma$ – magnitudinea aparentă a stelei $\Sigma$.

## Solution

La echilibru termic, puterea incidentă pe planetă este egală cu cea radiată: $\dfrac{\sigma T_*^4\,4\pi R_*^2}{4\pi r^2}\cdot\pi R_p^2 = \sigma T_p^4\,4\pi R_p^2$, deci $T_p = T_*\sqrt{R_*/(2r)}$. Din $T_X = T_P$ rezultă

$$\frac{R_\Sigma T_\Sigma^2}{r_{X\Sigma}} = \frac{R_S T_S^2}{r_{PS}}\quad\Rightarrow\quad \frac{R_\Sigma T_\Sigma^2}{R_S T_S^2} = \frac{r_{X\Sigma}}{r_{PS}}.$$

Fluxurile primite pe Pământ de la steaua $\Sigma$ (la distanța $r_{P\Sigma}$) și de la Soare (la $r_{PS}$) au raportul

$$\frac{\Phi_\Sigma}{\Phi_S} = \left(\frac{R_\Sigma T_\Sigma^2}{R_S T_S^2}\right)^2\left(\frac{r_{PS}}{r_{P\Sigma}}\right)^2 = \left(\frac{r_{X\Sigma}}{r_{P\Sigma}}\right)^2 = 10^{-0{,}4\,(m_\Sigma - m_S)}.$$

Prin urmare

$$r_{X\Sigma} = 10^{-0{,}2\,(m_\Sigma - m_S)}\,r_{P\Sigma}.$$

*Notă a redactorilor:* baremul oficial scrie exponentul cu semnul $+$ ($10^{0{,}2(m_\Sigma-m_S)}$); din relația Pogson de mai sus, semnul corect este $-$ (cum $m_\Sigma > m_S$, rezultă $r_{X\Sigma} \ll r_{P\Sigma}$, ceea ce are sens fizic).
