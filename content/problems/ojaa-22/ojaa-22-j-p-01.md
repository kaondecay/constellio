---
id: ojaa-22-j-p-01
title: Parametrii unui sistem binar
contest: OJAA
year: 2022
round: Juniori
topics: [Binaries and Variables, Photometry, Stellar physics]
difficulty: 3
answer: A.1) a, A.2) c, A.3) b, A.4) a, A.5) d, A.6) a
---

## Problem

O stea dublă are perioada orbitei de 23 de ani și este observată ca având o paralaxă anuală de $4,2 \cdot 10^{-3}$ secunde de arc. Magnitudinile aparente ale celor două componente sunt $6,2^\text{m}$ și $7,08^\text{m}$.

II.A.1) Calculați distanța până la sistemul binar și alegeți răspunsul corect; (1p)
a) 238,09 pc
b) 524,62 pc
c) 324,02 pc
d) 735,42 pc

II.A.2) Calculați magnitudinile absolute ale celor două stele: (1p)
a) 2,93 mag și 3,56 mag
b) 6,21 mag și 7,08 mag
c) -0,68 mag și 0,19 mag
d) -1,21 mag și 2,58 mag

II.A.3) Comparând cele două stele cu Soarele (magnitudinea absolută a Soarelui este +4,83), determinați luminozitățile componentelor sistemului; (1p)
a) 254,72 $L_\odot$ și 32,59 $L_\odot$
b) 159,95 $L_\odot$ și 71,78 $L_\odot$
c) 103,54 $L_\odot$ și 62,36 $L_\odot$
d) 133,67 $L_\odot$ și 45,83 $L_\odot$

II.A.4) Utilizând relația masă-luminozitate cu coeficientul 3,8, determinați masele celor două stele. (1p)
a) 3,80 $M_\odot$ și 3,08 $M_\odot$
b) 4,60 $M_\odot$ și 1,23 $M_\odot$
c) 2,40 $M_\odot$ și 1,79 $M_\odot$
d) Alt răspuns

II.A.5) Determinați semiaxa mare a sistemului. (1p)
a) 42,5 UA
b) 11,4 UA
c) 5,7 UA
d) 15,34 UA

II.A.6) Determinați separarea unghiulară, presupunând că înclinarea orbitei este de 90° (vedem orbitele în întregime, sistem face-on). (1p)
a) 0,06"
b) 0,28"
c) 0,16"
d) 0,46"

## Solution

**II.A.1)** Distanța în parseci este inversul paralaxei în secunde de arc:
$$ d = \frac{1}{\text{paralaxă}} = \frac{1}{4,2 \cdot 10^{-3}} \approx 238,09\text{ pc} $$
Răspuns corect: **a**.

**II.A.2)** Din formula modulului distanței obținem magnitudinile absolute:
$$ M_1 = m_1 + 5 - 5\lg d = 6,20 + 5 - 5\lg(238,09) = 11,20 - 11,884 \approx -0,68 $$
$$ M_2 = m_2 + 5 - 5\lg d = 7,08 + 5 - 5\lg(238,09) = 12,08 - 11,884 \approx 0,19 $$
Răspuns corect: **c**.

**II.A.3)** Folosind formula lui Pogson pentru luminozități raportate la Soare ($M_\odot = 4,83$):
$$ \lg\left(\frac{L_1}{L_\odot}\right) = -0,4(M_1 - M_\odot) = -0,4(-0,68 - 4,83) = -0,4(-5,51) = 2,204 \implies L_1 = 10^{2,204} \approx 159,95 L_\odot $$
$$ \lg\left(\frac{L_2}{L_\odot}\right) = -0,4(M_2 - M_\odot) = -0,4(0,19 - 4,83) = -0,4(-4,64) = 1,856 \implies L_2 = 10^{1,856} \approx 71,78 L_\odot $$
Răspuns corect: **b**.

**II.A.4)** Aplicând relația masă-luminozitate $\frac{L}{L_\odot} = \left(\frac{M}{M_\odot}\right)^{3,8}$:
$$ M_1 = M_\odot \cdot (159,95)^{\frac{1}{3,8}} \approx M_\odot \cdot (159,95)^{0,263} \approx 3,80 M_\odot $$
$$ M_2 = M_\odot \cdot (71,78)^{\frac{1}{3,8}} \approx M_\odot \cdot (71,78)^{0,263} \approx 3,08 M_\odot $$
Răspuns corect: **a**.

**II.A.5)** Se folosește legea a treia a lui Kepler generalizată (cu $T$ în ani, $a$ în UA, masele în mase solare):
$$ \frac{T^2 \cdot (M_1 + M_2)}{a^3} = 1 \implies a^3 = T^2 (M_1 + M_2) $$
$$ a^3 = 23^2 \cdot (3,80 + 3,08) = 529 \cdot 6,88 \approx 3639,52 \implies a = \sqrt[3]{3639,52} \approx 15,34\text{ UA} $$
Răspuns corect: **d**.

**II.A.6)** Separarea unghiulară $\alpha$ se obține din raportul dintre semiaxa mare și distanță. (Observație: în sistemul de unități convenabil, $\alpha$ în arcsecunde este egal cu $a$ în UA împărțit la $d$ în parseci).
Baremul prezintă calculul echivalent prin tangentă sau prin utilizarea factorului de conversie radian-arcsecundă (206265):
$$ \alpha = \arctan\left(\frac{15,34\text{ UA}}{238,09\text{ pc} \cdot 206265\text{ UA/pc}}\right) \approx \frac{15,34}{238,09} \approx 0,06\text{ secunde de arc} $$
Răspuns corect: **a**.
