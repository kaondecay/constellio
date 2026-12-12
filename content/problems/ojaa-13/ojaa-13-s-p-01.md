---
id: ojaa-13-s-p-01
title: Vizibilitatea stelei Barnard
contest: OJAA
year: 2013
round: Seniori
topics: [Spherical astronomy, Photometry]
difficulty: 4
answer: 12400 ani
---

## Problem
Distanța dintre steaua rapidă Barnard și Soare descrește cu 117 km/s. Magnitudinea sa vizuală aparentă este $9^\text{m},5$, iar paralaxa sa este 0",54. După câți ani această stea va începe să fie vizibilă cu ochiul liber? (Se va admite că magnitudinea aparentă limită pentru ochiul liber este $6^\text{m}$).

## Solution
Fie $m=9,5$ magnitudinea actuală și $m'=6,0$ magnitudinea viitoare la limita vizibilității.
Modulul distanței se scrie:
$$ M = m + 5 + 5 \log \pi $$ (actual)
$$ M = m' + 5 + 5 \log \pi' $$ (viitor, magnitudinea absolută M se conservă).
Egalând cele două ecuații:
$$ m' + 5 \log \pi' = m + 5 \log \pi $$
$$ \log \pi' = \frac{m - m'}{5} + \log \pi $$
Calculăm:
$$ \log \pi = \log(0,54) \approx -0,2676 $$
$$ \log \pi' = \frac{9,5 - 6,0}{5} - 0,2676 = 0,7 - 0,2676 = 0,43239 $$
De aici rezultă $\pi' \approx 2,706"$.
Distanțele se calculează în funcție de paralaxă ($D = 1/\pi$):
*   Distanța viitoare $D' = \frac{1}{\pi'} = 0,3695\text{ pc} = 76215\text{ UA}$
*   Distanța actuală $D = \frac{1}{\pi} = 1,8519\text{ pc} = 381982\text{ UA}$

Timpul necesar este raportul dintre diferența distanțelor și viteza radială:
$$ \Delta t = \frac{D - D'}{v} $$
Transformând UA în km și anii în secunde:
$$ N = \frac{381982 - 76215}{117\text{ km/s}} \cdot \frac{1,496 \cdot 10^8\text{ km}}{365 \cdot 86400\text{ s/an}} \approx 12400\text{ ani} $$
