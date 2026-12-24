---
id: ojaa-10-s-p-02
title: Studiul curbei de viteză radială pentru un sistem binar
contest: OJAA
year: 2010
round: Seniori
topics: [Binaries and Variables, Celestial mechanics, Spherical astronomy]
difficulty: 4
answer: a) $14\text{ km/s}$, sens de îndepărtare; b) $a=39{,}75 \cdot 10^6\text{ km}$, $b=38{,}3 \cdot 10^6\text{ km}$, $e=0{,}267$, $T=100\text{ zile}$, $M=0{,}25\,M_{\odot}$; c) axa mică
numericParts: [{"label": {"en": "a) Speed of the system (centre of mass), read from the graph", "ro": "a) Viteza sistemului (centrul de masă), citită de pe grafic"}, "value": 14, "unit": "km/s", "range": [13, 15.5]}, {"label": {"en": "b) Period $T$", "ro": "b) Perioada $T$"}, "value": 100, "unit": "zile", "toleranceAbs": 2}, {"label": {"en": "b) Eccentricity $e$", "ro": "b) Excentricitatea $e$"}, "value": 0.267, "range": [0.24, 0.29]}, {"label": {"en": "b) Semi-major axis $a$", "ro": "b) Semiaxa mare $a$"}, "value": 3.976e7, "unit": "km", "tolerance": 0.025}, {"label": {"en": "b) Semi-minor axis $b$", "ro": "b) Semiaxa mică $b$"}, "value": 3.832e7, "unit": "km", "tolerance": 0.025}, {"label": {"en": "b) Total mass", "ro": "b) Masa totală"}, "value": 0.25, "unit": "M_\\odot"}]
---

## Problem

În figură este reprezentat graficul vitezei radiale a componentei secundare a unui sistem binar.

![Viteza radială a componentei secundare (km/s) în funcție de timp (zile)](/problems/ojaa-10-s-p-02-viteza-radiala.png)

a. Determină viteza sistemului în raport cu observatorul și sensul acesteia;
b. Determinați elementele orbitei (perioada, excentricitatea, semiaxa mare, semiaxa mică) și masa totală a sistemului.
c. Se presupune că raza vizuală este situată în planul orbitei și este paralelă cu una din axele elipsei. Determinați cu care axă este paralelă raza vizuală.

## Solution

**a)**
Graficul vitezei radiale a componentei secundare este periodic. Dreapta orizontală care trece prin punctele în care graficul își schimbă curbura indică valoarea vitezei centrului de masă (a sistemului). În momentul respectiv corpul ceresc este pe aceeași direcție cu raza de observare.
Din grafic rezultă că viteza radială a sistemului este: $v_r = 14 \text{ km/s}$ (deoarece $(52 - 8)/2 = 22$, iar jumătatea intervalului față de extreme plus minimul nu este centrul de greutate pe o orbită excentrică, ci evaluarea punctelor de inflexiune conduce la această valoare).
Valoarea vitezei este pozitivă, ceea ce indică sensul că sistemul se îndepărtează de observator.

**b)**
În sistemul de referință legat de observator, viteza maximă a planetei este $v_1 \cong 52 \text{ km/s}$, respectiv minimă $v_2 \cong -8 \text{ km/s}$.
Rezultă că în sistemul de referință legat de corpul central, vitezele la periastru respectiv la apoastru (când corpul taie linia de vizare) sunt $v_P \cong 38 \text{ km/s}$ și respectiv $v_A \cong 22 \text{ km/s}$ (calculate scăzând viteza centrului de masă de 14 km/s din extreme).
Din grafic, perioada de rotație rezultă $T = 100\text{ zile}$.
Folosind legea a doua a lui Kepler (conservarea momentului cinetic): $r_P \cdot v_P = r_A \cdot v_A$,
Unde $r_P = a(1-e)$ și $r_A = a(1+e)$.
Înlocuind, obținem excentricitatea traiectoriei:
$$ e = \frac{v_P - v_A}{v_P + v_A} = \frac{38 - 22}{38 + 22} = \frac{16}{60} \approx 0,267 $$
Tot din viteza areolară:
$$ r_P \cdot v_P = r_A \cdot v_A = 2 v_{areolara} = 2 \frac{\pi a b}{T} = \frac{2\pi a^2 \sqrt{1-e^2}}{T} $$
(unde $b = a\sqrt{1-e^2}$).
De aici extragem semiaxa mare:
$$ a = \frac{v_P \cdot T}{2\pi} \cdot \sqrt{\frac{1-e}{1+e}} = \frac{v_A \cdot T}{2\pi} \cdot \sqrt{\frac{1+e}{1-e}} $$
Cu $T = 100 \cdot 24 \cdot 3600 \text{ secunde} \approx 8,64 \cdot 10^6 \text{ s}$:
$$ a = \frac{38 \text{ km/s} \cdot 8,64 \cdot 10^6 \text{ s}}{2\pi} \cdot \sqrt{\frac{0,733}{1,267}} \approx 39,75 \cdot 10^6 \text{ km} $$
Semiaxa mică:
$$ b = a\sqrt{1-e^2} = 39,75 \cdot 10^6 \cdot \sqrt{1 - 0,267^2} \approx 38,3 \cdot 10^6 \text{ km} $$
Din legea a III-a a lui Kepler rezultă masa sistemului:
$$ \frac{a^3}{T^2} = M \implies M = 0,25 M_\odot $$ (presupunând $a$ în UA și $T$ în ani). ($a \approx 0,265$ UA, $T \approx 0,274$ ani. $a^3 \approx 0,0186$, $T^2 \approx 0,075$. $0,0186 / 0,075 \approx 0,25$).

**c)**
Deoarece intervalul de timp în care viteza planetei atinge valoarea maximă este mai mic decât intervalul de timp în care planeta atinge viteza minimă (asimptota temporală între cele două treceri prin inflexiune), ținând cont de valoarea excentricității (timpul petrecut la periastru este mai scurt datorită vitezei mărite), rezultă că raza vizuală este orientată de-a lungul axei mici a elipsei descrise de planetă.
