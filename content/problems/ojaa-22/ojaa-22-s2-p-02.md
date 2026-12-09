---
id: ojaa-22-s2-p-02
title: Observarea sistemului binar
contest: OJAA
year: 2022
round: Seniori 2
topics: [Spherical Astronomy, Coordinate Systems, Photometry]
difficulty: 4
answer: B.1) a, B.2) b, B.3) a
---

## Problem

O echipa de astronomi amatori vor să observe această stea binară de la subiectul II.A. Ei decid să iasă pe un câmp, departe de oraș, în seara de 4 iulie, în apropierea unei localități (latitudine $\varphi=50^\circ 27'13''\text{ N}$, longitudine $L=30^\circ 30'59''\text{ E}$) și să ajungă pe câmp exact în momentul în care Soarele ajunge la crepusculul astronomic. Aceștia știu că ochii lor vor avea nevoie de aproximativ 20 de minute pentru a se adapta la întuneric și pentru a avea capacitatea de a vedea stele până la magnitudinea $6^\text{m}$. Coeficientul de extincție atmosferică în filtrul vizual este 0,2. Sistemul binar are ascensia dreaptă $\alpha = 18^\text{h}50^\text{m}$ și declinația $\delta = -9^\circ 46'$.

II.B.1) Determinați coordonatele ecuatoriale ale Soarelui. (1p)
a) $\alpha_\odot \approx 6^\text{h}58^\text{m}$ și $\delta_\odot \approx 22^\circ 45'$
b) $\alpha_\odot \approx 3^\text{h}27^\text{m}$ și $\delta_\odot \approx 54^\circ 14'$
c) $\alpha_\odot \approx 2^\text{h}17^\text{m}$ și $\delta_\odot \approx 45^\circ 24'$
d) $\alpha_\odot \approx 4^\text{h}35^\text{m}$ și $\delta_\odot \approx 36^\circ 39'$

II.B.2) Determinați magnitudinea aparentă a sistemului. (1p)
a) 2,9 mag
b) 5,80 mag
c) -2 mag
d) 3,2 mag

II.B.3) Determinați ora de timp legal la care astronomii vor avea ochii adaptați la întuneric și vor fi pregătiți sa observe sistemul binar. (2p)
a) $0^\text{h}31^\text{m}$
b) $2^\text{h}45^\text{m}$
c) $5^\text{h}24^\text{m}$
d) $4^\text{h}37^\text{m}$

## Solution

**II.B.1)** La data de 4 iulie au trecut aprox. 105 zile de la echinocțiul de primăvară. 
Longitudinea ecliptică este:
$$ \lambda = \frac{105}{365,25} \cdot 360^\circ \approx 103,5^\circ $$
Din trigonometria sferică pentru coordonatele ecliptice și ecuatoriale:
$$ \sin \delta_\odot = \sin \epsilon \cdot \sin \lambda \implies \delta_\odot \approx 22^\circ 45' $$
Calculul pentru ascensia dreaptă furnizează $\alpha_\odot \approx 6^\text{h}58^\text{m}$.
Răspuns corect: **a**.

**II.B.2)** Magnitudinea aparentă a sistemului se calculează însumând fluxurile luminoase ale ambelor stele componente:
$$ 10^{-0,4 m_t} = 10^{-0,4 \cdot 6,2} + 10^{-0,4 \cdot 7,08} \implies m_t \approx 5,80^\text{m} $$
Răspuns corect: **b**.

**II.B.3)** Crepusculul astronomic corespunde unei depresiuni solare de $h_\odot = -18^\circ$.
Din formula fundamentală a triunghiului paralactic, aflăm unghiul orar la apusul astronomic:
$$ \cos H_{\odot} = \frac{\cos(90^\circ + 18^\circ) - \sin \varphi \sin \delta_\odot}{\cos \varphi \cos \delta_\odot} $$
Se obține un unghi orar al Soarelui $H_{\odot} \approx 163^\circ 13' \approx 10^\text{h}52^\text{m}$.
Timpul observației necesită alte $20^\text{m}$ pentru adaptare vizuală, obținând un unghi orar $H = 11^\text{h}12^\text{m}$.
Ora legală va fi (ținând cont de diferența de fus $n^\text{h}=2$ și ora de vară):
$$ t_{local} = H + 12^\text{h} - L + n^\text{h} + \text{ora\_vară} \approx 0^\text{h}31^\text{m} $$
Răspuns corect: **a**.
