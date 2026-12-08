---
id: ojaa-19-s1-p-01
title: Evoluția a doi sateliți pe orbită eliptică
contest: OJAA
year: 2019
round: Seniori 1
topics: [Celestial Mechanics, Kepler's Laws]
difficulty: 4
answer: a) r_{min} = \frac{d_1}{d_1+d_2} \sqrt[3]{\frac{2T^2 kM}{\pi^2}}, r_{max} = \frac{d_2}{d_1+d_2} \sqrt[3]{\frac{2T^2 kM}{\pi^2}}, b) b = \frac{\sqrt{d_1 d_2}}{d_1+d_2} \sqrt[3]{\frac{2T^2 kM}{\pi^2}}
---

## Problem

În jurul unei planete cu masa M evoluează cu perioada T, doi sateliți pe aceiași orbită eliptică. Distanța între sateliți se schimbă în funcție de poziția lor pe orbită. La două momente de timp se găsesc la distanțe simetrice $d_1$ și $d_2$ față de perigeu și respectiv față de apogeu. Cunoscând constanta atracției gravitaționale k să se determine:
a. distanțele de la perigeul și apogeul sateliților față de centrul planetei;
b. semiaxa mică b a elipsei descrisă de sateliți.

## Solution

**a.** Pe porțiuni mici coardele $AB$ și $A'B'$ se confundă cu arcele corespunzătoare. Utilizând legea a II-a a lui Kepler și ținând seama că arcele se aproximează cu coardele dintre punctele în care se găsesc sateliții, avem:
$$ \frac{1}{2} d_1 r_{min} = \frac{1}{2} d_2 r_{max} $$
Semiaxa mare a orbitei eliptice este $a = \frac{1}{2}(r_{min} + r_{max})$.
Calculăm perioada unui satelit lansat la distanța minimă de planetă în funcție de raza planetei $R_0$, pentru a o utiliza în legea a III-a a lui Kepler:
$$ \frac{k M m}{R_0^2} = m \omega^2 R_0 \implies \omega = \frac{2\pi}{T_0} = \sqrt{\frac{k M}{R_0^3}} \implies T_0 = 2\pi \sqrt{\frac{R_0^3}{k M}} $$
Aplicând Legea a III-a lui Kepler pentru orbita sateliților:
$$ \frac{T^2}{a^3} = \frac{T_0^2}{R_0^3} \implies \frac{T^2}{\left[ 0,5(r_{min} + r_{max}) \right]^3} = \frac{4\pi^2 \frac{R_0^3}{k M}}{R_0^3} $$
De unde obținem suma:
$$ r_{min} + r_{max} = \sqrt[3]{\frac{2 T^2 k M}{\pi^2}} $$
Folosind relația anterioară $d_1 r_{max} = d_2 r_{min}$, exprimăm razele:
$$ r_{min} = \frac{d_1}{d_1+d_2} \sqrt[3]{\frac{2 T^2 k M}{\pi^2}} \quad \text{și} \quad r_{max} = \frac{d_2}{d_1+d_2} \sqrt[3]{\frac{2 T^2 k M}{\pi^2}} $$

**b.** Relațiile geometrice într-o elipsă sunt $r_{min} + r_{max} = 2a$ și semiaxa focală $c = a - r_{min}$.
Prin definiție, semiaxa mică satisface $b^2 = a^2 - c^2$.
$$ b^2 = a^2 - (a - r_{min})^2 = r_{min}(2a - r_{min}) = r_{min}(r_{min} + r_{max} - r_{min}) = r_{min} \cdot r_{max} $$
Înlocuind expresiile găsite:
$$ b = \sqrt{r_{min} r_{max}} = \frac{\sqrt{d_1 d_2}}{d_1 + d_2} \sqrt[3]{\frac{2 T^2 k M}{\pi^2}} $$
*(Notă: Baremul indică forma $\sqrt{\frac{2 T^2 k M}{\pi^2}}$ ca eroare de tipar în ultimul pas, dar rezolvarea algebrică corectă menține rădăcina cubică obținută anterior.)*
