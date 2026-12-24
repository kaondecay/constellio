---
id: onaa-19-s2-p-01
title: Cometă în apropierea lui Jupiter
contest: ONAA
year: 2019
round: Seniori 2
topics: [Celestial mechanics]
difficulty: 4
answer: $x = R\,\dfrac{2-\sqrt3}{\sqrt3-1} \approx 1{,}9$ UA
numericAnswer: 1.9
numericUnit: UA
---

## Problem

(20 puncte)

O cometă, venind de la o distanță foarte mare spre Soare, fără viteză inițială, pe direcția centrului Soarelui, trece în zbor prin apropierea planetei Jupiter.

Așa cum indică desenul din figura 1, după încetarea apreciabilă a influenței gravitaționale a lui Jupiter, sensul vitezei cometei în raport cu Soarele este invers față de sensul vitezei lui Jupiter față de Soare, iar afelul noii orbite a cometei se află în apropierea orbitei lui Jupiter, adică la distanța $R = 5{,}2$ U.A. față de Soare.

Să se determine distanța minimă, față de Soare, la care cometa va trece.

![Figura 1: cometa C vine spre Soare (S) pe direcția centrului acestuia, trece pe lângă Jupiter (J) și își continuă mișcarea pe o orbită eliptică cu afeliul la distanța R de Soare și periheliul la distanța x](/problems/onaa-19-s2-p-01-orbita-cometei.png)

Deoarece masa Soarelui este de $10^3$ ori mai mare decât masa lui Jupiter, rezultă că dimensiunile regiunii unde atracția lui Jupiter este comparabilă cu aceea a Soarelui sunt de $10^6$ ori mai mici decât raza orbitei planetei Jupiter. Se va considera că durata existenței unei interacțiuni semnificative a cometei cu planeta Jupiter este mică în comparație cu perioadele rotațiilor lui Jupiter și a cometei în jurul Soarelui, astfel încât deplasarea cometei în acest interval de timp este nesemnificativă.

De aceea mișcarea cometei poate fi separată în trei etape independente:

a. mișcarea cometei din poziția îndepărtată, pe direcția centrului Soarelui, numai sub acțiunea gravitațională a Soarelui;

b. „virajul brusc” al cometei în câmpul gravitațional al lui Jupiter;

c. mișcarea pe orbita eliptică în jurul Soarelui (fără nici o influență din partea lui Jupiter).

## Solution

**Etapa a.** Viteza circulară a lui Jupiter în jurul Soarelui este $v_{J,S} = \sqrt{KM/R}$. Cometa, căzând din repaus de la distanță foarte mare, ajunge în dreptul orbitei lui Jupiter cu viteza de evadare:

$$v_{C,S} = \sqrt{\frac{2KM}{R}} = v_{J,S}\sqrt2.$$

**Etapa b.** La sfârșitul primei etape vectorii $\vec v_{J,S}$ și $\vec v_{C,S}$ sunt perpendiculari, deci viteza relativă a cometei față de Jupiter este

$$v_{C,J} = \sqrt{v_{C,S}^2 + v_{J,S}^2} = v_{J,S}\sqrt3.$$

Acțiunea lui Jupiter schimbă doar orientarea vectorului viteză relativă (un viraj brusc), nu și modulul său. După viraj, în raport cu Soarele cometa se mișcă în sens invers față de Jupiter, la afeliu, cu viteza $v_{min}$:

$$v_{C,J} = v_{min} + v_{J,S} = v_{J,S}\sqrt3\;\Rightarrow\; v_{min} = v_{J,S}(\sqrt3 - 1).$$

**Etapa c.** Pe orbita eliptică se conservă energia și momentul cinetic între afeliu (distanța $R$) și periheliu (distanța $x$):

$$\frac{v_{min}^2}{2} - K\frac{M}{R} = \frac{v_{max}^2}{2} - K\frac Mx,\qquad v_{min}R = v_{max}x.$$

Rezultă

$$x = R\,\frac{2-\sqrt3}{\sqrt3 - 1} \approx 1{,}9\ \text{U.A.}$$
