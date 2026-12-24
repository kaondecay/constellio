---
id: onaa-23-j2-p-03
title: Planete pitice și distanțe în Sistemul Solar
contest: ONAA
year: 2023
round: Juniori 2
topics: [Planetary science, Celestial mechanics]
difficulty: 3
answer: c) 5,2 UA; d) Uranus; e) 77,2 UA; f) 9,5 UA (baremul: 0,5 UA); g) $\approx 302$ ani; h) $e = 0{,}17$, $d_{max} = 52{,}65$ UA, $d_{min} = 37{,}35$ UA; i) $8{,}125$
numericParts: [{"label": {"en": "c) Distance of Jupiter", "ro": "c) Distanța lui Jupiter"}, "value": 5.2, "unit": "UA", "tolerance": 0.01}, {"label": {"en": "e) Distance for $i = 8$", "ro": "e) Distanța pentru $i = 8$"}, "value": 77.2, "unit": "UA", "tolerance": 0.005}, {"label": {"en": "f) Deviation from the real distance", "ro": "f) Abaterea față de distanța reală"}, "value": 9.5, "unit": "UA", "toleranceAbs": 0.1}, {"label": {"en": "g) Orbital period of Makemake", "ro": "g) Perioada orbitală a lui Makemake"}, "value": 302, "unit": "ani", "tolerance": 0.01}, {"label": {"en": "h) Eccentricity $e$", "ro": "h) Excentricitatea $e$"}, "value": 0.1667, "toleranceAbs": 0.004}, {"label": "h) $d_{max}$", "value": 52.5, "unit": "UA", "tolerance": 0.01}, {"label": "h) $d_{min}$", "value": 37.5, "unit": "UA", "tolerance": 0.01}, {"label": {"en": "i) Ratio $g_M/g_{MK2}$", "ro": "i) Raportul $g_M/g_{MK2}$"}, "value": 8.125, "tolerance": 0.01}]
---

## Problem

(13 puncte)

Noțiunea de planetă pitică a fost evidențiată într-o rezoluție a Uniunii Astronomice Internaționale în anul 2006.

a) (3 puncte) Ce este o planetă pitică? Menționați cele 3 caracteristici care definesc un astfel de obiect.

b) (2 puncte) În Sistemul Solar sunt recunoscute 5 planete pitice. Makemake (menționată în subiectul de mai jos) este una dintre ele. Enumerați-le pe celelalte 4.

Subpunctele de mai jos sunt independente de primele două.

Legea Titus-Bode este o lege empirică, cu care se calculează distanțele în Unități Astronomice (UA), de la Soare la planetele Sistemului Solar:
$$d_i = 0{,}4 + 0{,}3 \times 2^i$$
cu $i = -\infty$ (Mercur), $0$ (Venus), $1$ (Pământ), $2$ (Marte), ...

c) (0,5 puncte) Să se calculeze distanța de la Soare la planeta Jupiter, pentru $i = 4$.

d) (0,5 puncte) Ce planetă corespunde valorii $i = 6$?

e) (0,5 puncte) Pentru una dintre planetele pitice se poate aproxima că distanța de la ea la Soare corespunde valorii $i = 8$. Calculați această distanță.

f) (0,5 puncte) Cu câte Unități Astronomice se abate Legea Titus-Bode, pentru $i = 8$, de la distanța medie reală de 67,7 UA a acestei planete?

g) (2 puncte) Planeta pitică Makemake, situată în Centura Kuiper, are distanța medie față de Soare (semiaxa mare) de 45 UA. Să se calculeze perioada orbitală a planetei în jurul Soarelui, exprimată în ani.

h) (2 puncte) Raportul dintre distanța maximă Makemake-Soare și distanța minimă Makemake-Soare este de $\dfrac{d_{max}}{d_{min}} = 1{,}4$. Calculați excentricitatea $e$ a orbitei și valorile $d_{max}$ și $d_{min}$.

i) (2 puncte) Planeta pitică Makemake are un satelit, numit S/2015 (136472) 1 (sau pe scurt MK2), care a fost descoperit în 2015. Raza planetei pitice Makemake este $R_M = 715$ km, iar raza satelitului MK2 este $R_{MK2} = 88$ km. Considerând că ambele corpuri au aceeași densitate, determinați raportul accelerațiilor lor gravitaționale la suprafață $\dfrac{g_M}{g_{MK2}}$.

## Solution

**a)** Conform rezoluției UAI din 2006, o planetă pitică: (1) orbitează în jurul Soarelui și nu în jurul unei alte planete (nu este satelit al unui alt corp); (2) este suficient de masivă pentru a fi rotunjită de propria gravitație; (3) nu a eliminat niciun corp similar capabil să se miște pe o orbită apropiată (orbita planetei pitice se intersectează cu orbitele altor corpuri similare).

**b)** Eris, Ceres, Pluto, Haumea.

**c)** $i = 4$: $d = 0{,}4 + 0{,}3\cdot 16 = 5{,}2$ UA.

**d)** Șirul este: $-\infty$ (Mercur), 0 (Venus), 1 (Pământ), 2 (Marte), 3 (centura de asteroizi), 4 (Jupiter), 5 (Saturn), **6 (Uranus)**, 7 (Neptun), 8 (Pluto, obiecte din centura Kuiper). Răspuns: Uranus.

**e)** $i = 8$: $d = 0{,}4 + 0{,}3\cdot 256 = 77{,}2$ UA.

**f)** Abaterea: $77{,}2 - 67{,}7 = 9{,}5$ UA.

**Notă:** Baremul scrie $0{,}5$ UA, ceea ce nu corespunde diferenței $77{,}2 - 67{,}7$.

**g)** Legea a III-a a lui Kepler, pentru Pământ și Makemake (masele planetelor neglijabile față de a Soarelui):
$$T_P^2 \simeq \frac{4\pi^2a_P^3}{GM_\odot},\quad T_M^2 \simeq \frac{4\pi^2a_M^3}{GM_\odot} \Rightarrow T_M^2 = \frac{T_P^2a_M^3}{a_P^3} = \frac{1\cdot 45^3}{1} \Rightarrow T_M \simeq 302\ \text{ani}.$$

**h)** $\dfrac{d_{max}}{d_{min}} = \dfrac{a(1+e)}{a(1-e)} = 1{,}4 \Rightarrow 1{,}4 - 1{,}4e = 1 + e \Rightarrow e = \dfrac{0{,}4}{2{,}4} \approx 0{,}17$. Atunci $d_{max} = a(1+e) = 45\cdot 1{,}17 = 52{,}65$ UA și $d_{min} = a(1-e) = 45\cdot 0{,}83 = 37{,}35$ UA.

**i)** $g = \dfrac{GM}{R^2} = \dfrac{G\rho\frac{4\pi R^3}{3}}{R^2} = \dfrac{4\pi G\rho R}{3}$. La aceeași densitate,
$$\frac{g_M}{g_{MK2}} = \frac{R_M}{R_{MK2}} = \frac{715}{88} = 8{,}125.$$
