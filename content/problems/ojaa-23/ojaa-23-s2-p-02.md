---
id: ojaa-23-s2-p-02
title: Satelit geostaționar
contest: OJAA
year: 2023
round: Seniori 2
topics: [Celestial mechanics, Spherical astronomy]
difficulty: 3
answer: a) 36067,5\text{ km}, b) 42,49\%, c) 3 sateliți la 120^\circ, d) 1,87\%
numericParts: [{"label": {"en": "a) Altitude of the satellite", "ro": "a) Înălțimea satelitului"}, "value": 35900, "unit": "km", "range": [35600, 36250]}, {"label": {"en": "b) Percentage of the Earth's surface", "ro": "b) Procentul din suprafața Pământului"}, "value": 42.47, "unit": "%", "toleranceAbs": 0.4}, {"label": {"en": "c) Minimum number of satellites", "ro": "c) Numărul minim de sateliți"}, "value": 3, "toleranceAbs": 0.01}, {"label": {"en": "c) Angle between neighbouring satellites", "ro": "c) Unghiul dintre doi sateliți vecini"}, "value": 120, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "d) Percentage that is not covered", "ro": "d) Procentul neacoperit"}, "value": 1.87, "unit": "%", "toleranceAbs": 0.07}]
---

## Problem

Un satelit geostaționar este utilizat pentru transmiterea programelor de televiziune. Se cunosc raza Pământului considerat perfect sferic $R_P=6370\text{ km}$, constanta atracției gravitaționale $K=6,67 \cdot 10^{-11} \text{ N m}^2/\text{kg}^2$, perioada de rotație a Pământului în jurul axei $T=24\text{h}$. Știind că la frecvențe de peste 11GHz, undele electromagnetice se transmit la energii foarte mici și se propagă în linie dreaptă la distanțe foarte mari. Să se determine:
a) (6 puncte) Înălțimea la care se află satelitul geostaționar față de suprafața Pământului;
b) (10 puncte) Pe ce procent din suprafața Pământului pot fi recepționate de pe satelit undele electromagnetice știind că sunt foarte directive;
c) (5 puncte) Pentru a se obține o acoperire cât mai mare din suprafața Pământului se folosesc mai mulți sateliți geostaționari cu benzi de frecvență în intervale diferite pentru evitarea interferențelor. Care ar fi numărul minim de sateliți necesari, pentru o acoperire cât mai mare din suprafața Pământului? Sub ce unghiuri, după direcția razei Pământului trebuie așezați sateliții geostaționari?
d) (9 puncte) Să se determine procentul din suprafața Pământului pe care nu pot fi recepționate undele electromagnetice transmise de sateliții geostaționari, neglijând aspectele de sfericitate ale acestor porțiuni.

## Solution

**a)** Pentru a fi geostaționar, satelitul trebuie să se mențină deasupra aceluiași punct de pe ecuator, având aceeași viteză unghiulară $\omega = \frac{2\pi}{T}$ cu a Pământului.
Din egalitatea forței de atracție cu forța centripetă $F_{grav} = F_{cp}$:
$$ \frac{KMm}{r^3} = m \omega^2 \implies r^3 = \frac{KMT^2}{4\pi^2} $$
unde $r = R_P + h$ este raza orbitei. Evaluând cu datele problemei (considerând masa Pământului implicită din $KM$), distanța totală de la centrul Pământului este:
$$ r \approx 42437,499 \text{ km} $$
Înălțimea deasupra suprafeței va fi:
$$ h = r - R_P = 42437,499 - 6370 \approx 36067,499 \text{ km} $$

**b)** Aria acoperită este o calotă sferică de înălțime $\Delta h = R_P - y$, unde $y$ este distanța de la centrul Pământului la planul care delimitează calota vizibilă. Din unghiul conului de vizibilitate $\sin \theta = \frac{R_P}{r} = \frac{y}{R_P}$, rezultă $y = \frac{R_P^2}{r}$.
$$ y = \frac{6370^2}{42437,5} \approx 956,16 \text{ km} $$
Aria calotei:
$$ A_{calota} = 2\pi R_P (R_P - y) = 2 \cdot 3,14 \cdot 6370 \cdot (6370 - 956,16) \approx 2,16573 \cdot 10^8 \text{ km}^2 $$
Aria totală a Pământului este $A_{Terra} = 4\pi R_P^2 \approx 5,09645 \cdot 10^8 \text{ km}^2$.
Procentul din suprafața Pământului văzut de satelit este:
$$ x = \frac{A_{calota}}{A_{Terra}} \cdot 100\% = \frac{2,16573}{5,09645} \cdot 100\% \approx 42,49\% $$

**c)** Deoarece un singur satelit acoperă aproape $42,5\%$, este nevoie de un minim de **3 sateliți** pentru a asigura vizibilitatea completă a regiunii ecuatoriale (2 sateliți ar lăsa goluri mari). Ei trebuie dispuși echidistant, la unghiuri de $\frac{2\pi}{3}$ ($120^\circ$) unul față de celălalt în planul ecuatorial.

**d)** Cei trei sateliți lasă neacoperite zonele polare. Conform aproximației din barem, zonele polare pot fi aproximate geometric prin triunghiuri sferice (modelate ca plane având dimensiuni mici).
Aria cumulată a celor două zone (Polul Nord și Polul Sud) rămasă în umbră este aproximată astfel în soluția oficială:
$$ A_{Neacoperita} = 3y \cdot MN \approx 9512264,4 \text{ km}^2 $$
*(unde $3y$ este înălțimea triunghiului echilateral de aproximație și $MN$ semilatura sa)*.
Procentul din suprafața globală care rămâne inaccesibil (neacoperit de unde electromagnetice) este:
$$ x = \frac{9512264,4}{509645000} \cdot 100\% \approx 1,866\% $$
