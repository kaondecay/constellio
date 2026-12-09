---
id: ojaa-22-j-p-01
title: Parametrii unui sistem binar
contest: OJAA
year: 2022
round: Juniori
topics: [Binary Systems, Photometry, Stellar Astrophysics]
difficulty: 3
answer: A.1) a, A.2) c, A.3) b, A.4) a, A.5) d, A.6) a
---

## Problem

O stea dublă are perioada orbitei de 23 de ani și este observată ca având o paralaxă anuală de $4,2 \cdot 10^{-3}$ secunde de arc[cite: 21, 22]. Magnitudinile aparente ale celor două componente sunt $6,2^\text{m}$ și $7,08^\text{m}$[cite: 21, 22].

II.A.1) Calculați distanța până la sistemul binar și alegeți răspunsul corect;[cite: 21] (1p)
a) 238,09 pc
b) 524,62 pc
c) 324,02 pc
d) 735,42 pc

II.A.2) Calculați magnitudinile absolute ale celor două stele:[cite: 21] (1p)
a) 2,93 mag și 3,56 mag
b) 6,21 mag și 7,08 mag
c) -0,68 mag și 0,19 mag
d) -1,21 mag și 2,58 mag

II.A.3) Comparând cele două stele cu Soarele (magnitudinea absolută a Soarelui este +4,83), determinați luminozitățile componentelor sistemului;[cite: 21] (1p)
a) 254,72 $L_\odot$ și 32,59 $L_\odot$
b) 159,95 $L_\odot$ și 71,78 $L_\odot$
c) 103,54 $L_\odot$ și 62,36 $L_\odot$
d) 133,67 $L_\odot$ și 45,83 $L_\odot$

II.A.4) Utilizând relația masă-luminozitate cu coeficientul 3,8, determinați masele celor două stele[cite: 21]. (1p)
a) 3,80 $M_\odot$ și 3,08 $M_\odot$
b) 4,60 $M_\odot$ și 1,23 $M_\odot$
c) 2,40 $M_\odot$ și 1,79 $M_\odot$
d) Alt răspuns

II.A.5) Determinați semiaxa mare a sistemului[cite: 21]. (1p)
a) 42,5 UA
b) 11,4 UA
c) 5,7 UA
d) 15,34 UA

II.A.6) Determinați separarea unghiulară, presupunând că înclinarea orbitei este de 90° (vedem orbitele în întregime, sistem face-on)[cite: 21]. (1p)
a) 0,06"
b) 0,28"
c) 0,16"
d) 0,46"

## Solution

**II.A.1)** Distanța în parseci este inversul paralaxei în secunde de arc[cite: 22]:
$$ d = \frac{1}{\text{paralaxă}} = \frac{1}{4,2 \cdot 10^{-3}} \approx 238,09\text{ pc} $$[cite: 22]
Răspuns corect: **a**[cite: 22].

**II.A.2)** Din formula modulului distanței obținem magnitudinile absolute[cite: 22]:
$$ M_1 = m_1 + 5 - 5\lg d = 6,20 + 5 - 5\lg(238,09) = 11,20 - 11,884 \approx -0,68 $$[cite: 22]
$$ M_2 = m_2 + 5 - 5\lg d = 7,08 + 5 - 5\lg(238,09) = 12,08 - 11,884 \approx 0,19 $$[cite: 22]
Răspuns corect: **c**[cite: 22].

**II.A.3)** Folosind formula lui Pogson pentru luminozități raportate la Soare ($M_\odot = 4,83$)[cite: 22]:
$$ \lg\left(\frac{L_1}{L_\odot}\right) = -0,4(M_1 - M_\odot) = -0,4(-0,68 - 4,83) = -0,4(-5,51) = 2,204 \implies L_1 = 10^{2,204} \approx 159,95 L_\odot $$[cite: 22]
$$ \lg\left(\frac{L_2}{L_\odot}\right) = -0,4(M_2 - M_\odot) = -0,4(0,19 - 4,83) = -0,4(-4,64) = 1,856 \implies L_2 = 10^{1,856} \approx 71,78 L_\odot $$[cite: 22]
Răspuns corect: **b**[cite: 22].

**II.A.4)** Aplicând relația masă-luminozitate $\frac{L}{L_\odot} = \left(\frac{M}{M_\odot}\right)^{3,8}$[cite: 22]:
$$ M_1 = M_\odot \cdot (159,95)^{\frac{1}{3,8}} \approx M_\odot \cdot (159,95)^{0,263} \approx 3,80 M_\odot $$[cite: 22]
$$ M_2 = M_\odot \cdot (71,78)^{\frac{1}{3,8}} \approx M_\odot \cdot (71,78)^{0,263} \approx 3,08 M_\odot $$[cite: 22]
Răspuns corect: **a**[cite: 22].

**II.A.5)** Se folosește legea a treia a lui Kepler generalizată (cu $T$ în ani, $a$ în UA, masele în mase solare)[cite: 22]:
$$ \frac{T^2 \cdot (M_1 + M_2)}{a^3} = 1 \implies a^3 = T^2 (M_1 + M_2) $$[cite: 22]
$$ a^3 = 23^2 \cdot (3,80 + 3,08) = 529 \cdot 6,88 \approx 3639,52 \implies a = \sqrt[3]{3639,52} \approx 15,34\text{ UA} $$[cite: 22]
Răspuns corect: **d**[cite: 22].

**II.A.6)** Separarea unghiulară $\alpha$ se obține din raportul dintre semiaxa mare și distanță[cite: 22]. (Observație: în sistemul de unități convenabil, $\alpha$ în arcsecunde este egal cu $a$ în UA împărțit la $d$ în parseci[cite: 22]).
Baremul prezintă calculul echivalent prin tangentă sau prin utilizarea factorului de conversie radian-arcsecundă (206265)[cite: 22]:
$$ \alpha = \arctan\left(\frac{15,34\text{ UA}}{238,09\text{ pc} \cdot 206265\text{ UA/pc}}\right) \approx \frac{15,34}{238,09} \approx 0,06\text{ secunde de arc} $$[cite: 22]
Răspuns corect: **a**[cite: 22].

---
id: ojaa-22-j-p-02
title: Misiune pe un asteroid
contest: OJAA
year: 2022
round: Juniori
topics: [Celestial Mechanics, Orbital Velocity]
difficulty: 3
answer: Răspuns negativ (v > v_1), roverul va evada pe o orbită eliptică.
---

## Problem

O navă cosmică a coborât pe un asteroid sferic, cu diametrul $d=2,2\text{ km}$ și cu densitatea medie $\rho=2,2\text{ g/cm}^3$[cite: 21, 22]. Asteroidul se rotește lent[cite: 21]. Cosmonauții decid că, folosind "rover" - ul din dotare, pot face ocolul ecuatorial al asteroidului într-un timp $t=2,2\text{ h}$[cite: 21, 22]. Să se analizeze această posibilitate[cite: 21]. Dacă răspunsul este negativ, să se argumenteze și să se determine traiectoria acestui rover[cite: 21]. Desenați traiectoria „rover”-ului și determinați parametrii acestei traiectorii[cite: 21]. Dacă răspunsul este afirmativ, să se precizeze ce au mai luat în calcul cosmonauții și alegeți varianta corectă[cite: 21]. (4 puncte)

## Solution

Prima etapă constă în evaluarea condițiilor de deplasare la suprafața asteroidului prin comparația cu prima viteză cosmică (viteza orbitală la suprafață)[cite: 22].

Masa asteroidului se calculează din densitate și volum:
$$ M = \rho \frac{4\pi R^3}{3} = \rho \frac{\pi d^3}{6} \approx 2200\text{ kg/m}^3 \cdot \frac{3,14 \cdot (2,2 \cdot 10^3\text{ m})^3}{6} \approx 1,23 \cdot 10^{13}\text{ kg} $$[cite: 22]

Viteza orbitală razantă (prima viteză cosmică $v_1$) pentru acest asteroid (cu raza $R = 1,1 \cdot 10^3\text{ m}$) este:
$$ v_1 = \sqrt{K \frac{M}{R}} = \sqrt{6,6726 \cdot 10^{-11} \frac{\text{N m}^2}{\text{kg}^2} \frac{1,23 \cdot 10^{13}\text{ kg}}{1,1 \cdot 10^3\text{ m}}} \approx 0,864\text{ m/s} $$[cite: 22]

Viteza liniară necesară roverului pentru a finaliza ocolul ecuatorial (circumferința $2\pi R$) în timpul propus ($t = 2,2\text{ h} = 7920\text{ s}$) ar fi:
$$ v = \frac{2\pi R}{t} = \frac{2 \cdot 3,14 \cdot 1,1 \cdot 10^3\text{ m}}{2,2 \cdot 3600\text{ s}} \approx 0,872\text{ m/s} $$[cite: 22]

Observăm că $v \approx 0,872\text{ m/s} > v_1 \approx 0,864\text{ m/s}$[cite: 22]. Această inegalitate sugerează că răspunsul la intenția astronauților este negativ[cite: 22]. La atingerea acestei viteze, forța centrifugă depășește forța gravitațională, iar roverul va evada de pe suprafața asteroidului (va decola spontan)[cite: 22]. 

În loc de o mișcare de suprafață, roverul va intra pe o orbită eliptică (cu un focar în centrul asteroidului), unde punctul de desprindere de pe ecuator devine perigeul (sau periapsis) traiectoriei sale[cite: 22].
Parametrii mișcării pe elipsă sunt legați prin relațiile standard de mecanică cerească:
*   Distanța minimă este chiar raza asteroidului: $r_{min} = a(1-e) = R$[cite: 22]
*   Viteza la perigeu (maximă pe orbită) este viteza roverului la desprindere: 
    $$ v_P = v_{max} = v = \sqrt{\frac{KM(1+e)}{a(1-e)}} = \sqrt{\frac{KM(1+e)}{R}} $$[cite: 22]
*   De aici se obține excentricitatea $e$:
    $$ 1+e = \frac{R v^2}{KM} \implies e = \frac{R v^2}{KM} - 1 $$[cite: 22]
*   Semiaxa mare $a$:
    $$ a = \frac{R}{1-e} = \frac{R}{2 - \frac{Rv^2}{KM}} $$[cite: 22]
*   Perioada orbitei: $T = 2\pi \sqrt{\frac{a^3}{KM}}$[cite: 22]
*   Distanța maximă (apogeul): $r_{max} = a(1+e)$[cite: 22]
*   Viteza minimă (la apogeu): $v_{min} = \sqrt{\frac{KM(1-e)}{r_{max}}}$[cite: 22]
*   Semiaxa mică $b$: $b = a\sqrt{1-e^2} = R\sqrt{\frac{1+e}{1-e}}$[cite: 22]

---
id: ojaa-22-s1-g-01
title: Mișcarea aparentă a planetei Venus
contest: OJAA
year: 2022
round: Seniori 1
topics: [Celestial Mechanics, Planetary Science]
difficulty: 1
answer: b
---

## Problem

Pozițiile aparente ale planetei Venus de pe sfera cerească geocentrică indică, în raport cu poziția aparentă a Soarelui:[cite: 24]
a) o mișcare circulară;[cite: 24]
b) o mișcare oscilatorie;[cite: 24]
c) o mișcare pe o traiectorie în formă de elipsă având Soarele în unul din focare;[cite: 24]
d) nici un răspuns nu este corect.[cite: 24]

## Solution

Deoarece Venus este o planetă inferioară (orbitează mai aproape de Soare decât Pământul), pentru un observator terestru ea nu se îndepărtează niciodată la o distanță unghiulară mare de Soare (elongația ei maximă fiind de aprox. $47^\circ$). Prin urmare, mișcarea sa aparentă pe bolta cerească, raportată la Soare, este una oscilatorie, trecând succesiv prin elongație vestică și estică.
Răspuns corect: **b**[cite: 23].

---
id: ojaa-22-s1-g-02
title: Faza Lunii la 45°
contest: OJAA
year: 2022
round: Seniori 1
topics: [Observational Astronomy, Phases of the Moon]
difficulty: 2
answer: a
---

## Problem

Atunci când distanța unghiulară dintre Soare și Lună este de $45^\circ$ un observator terestru apreciază că imaginea Lunii proiectată pe sfera cerească este:[cite: 24]
a) un disc circular cu o margine îngustă, în formă de seceră, luminată, iar restul discului este întunecat;[cite: 24]
b) un disc cu o margine îngustă, în formă de seceră, întunecată, iar restul discului este luminat;[cite: 24]
c) un disc circular cu o jumătate luminată și cu cealaltă jumătate întunecată.[cite: 24]
d) un disc circular cu o pătrime luminată și restul întunecată.[cite: 24]

## Solution

Faza Lunii depinde de unghiul de fază (elongația Lunii față de Soare). La $0^\circ$ avem Lună Nouă (complet întunecată), iar la $90^\circ$ avem Primul Pătrar (jumătate luminată). Un unghi de $45^\circ$ corespunde unei etape intermediare (prima optime a ciclului sinodic), unde Luna se vede ca o seceră subțire, marginile fiindu-i iluminate, în timp ce restul discului este întunecat.
Răspuns corect: **a**[cite: 23].

---
id: ojaa-22-s1-g-03
title: Perioadele de revoluție a două planete
contest: OJAA
year: 2022
round: Seniori 1
topics: [Celestial Mechanics, Kepler's Laws]
difficulty: 2
answer: c
---

## Problem

Un sistem stelar este format din cinci planete care se deplasează pe orbite circulare concentrice, în jurul unei stele, astfel încât distanțele de la stea la fiecare din cele cinci planete sunt $R_1$, $2R_1$, $4R_1$, $5R_1$ si $6R_1$[cite: 24]. Să se identifice perechea de planete pentru care raportul perioadelor lor de revoluție este aproximativ 5,2[cite: 24].
a) planetele 2 și 1;[cite: 24]
b) planetele 4 și 1;[cite: 24]
c) planetele 5 și 2;[cite: 24]
d) planetele 5 și 4.[cite: 24]

## Solution

Conform legii a III-a a lui Kepler, pătratele perioadelor de revoluție sunt proporționale cu cuburile semiaxelor mari (razelor, pentru orbite circulare): $T^2 \propto R^3 \implies T \propto R^{3/2}$.
Căutăm raportul razelor $\frac{R_i}{R_j}$ astfel încât $\left(\frac{R_i}{R_j}\right)^{3/2} \approx 5,2$.
Ridicând la pătrat: $\left(\frac{R_i}{R_j}\right)^3 \approx 5,2^2 \approx 27,04$.
Așadar, raportul razelor trebuie să fie $\frac{R_i}{R_j} = \sqrt[3]{27} = 3$.
Dintre razele date ($R_1, 2R_1, 4R_1, 5R_1, 6R_1$), singura pereche care are raportul 3 este Planeta 5 ($6R_1$) și Planeta 2 ($2R_1$).
Raportul lor exact este $3^{1,5} = \sqrt{27} \approx 5,196 \approx 5,2$.
Răspuns corect: **c**[cite: 23].

---
id: ojaa-22-s1-g-04
title: Traversarea liniei de schimbare a datei
contest: OJAA
year: 2022
round: Seniori 1
topics: [Timekeeping, Coordinate Systems]
difficulty: 2
answer: b
---

## Problem

Un avion, în zborul său de la Vest spre Est, început în seara zilei de 26 iulie, nu cu mult timp înainte de miezul nopții, de pe un aeroport situat la Vestul meridianului de $180^\circ$ ajunge să treacă peste meridianul de $180^\circ$ la miezul nopții[cite: 24]. La aterizare, imediat după traversarea meridianului de $180^\circ$, pasagerii vor afla că au ajuns la destinație în ziua de:[cite: 24]
a) 25 iulie;[cite: 24]
b) 26 iulie;[cite: 24]
c) 27 iulie;[cite: 24]
d) 28 iulie.[cite: 24]

## Solution

Avionul zboară de la Vest spre Est. Trecând de la vestul meridianului de $180^\circ$ (emisfera estică, unde data este mai avansată) la estul meridianului de $180^\circ$ (emisfera vestică), se traversează Linia Internațională de Schimbare a Datei. Această traversare înseamnă scăderea unei zile întregi (24 de ore) din calendar.
Fiind seara zilei de 26 iulie și apropiindu-se de miezul nopții, traversarea se face exact la tranziția spre 27 iulie. Când scad o zi din miezul nopții ce marchează începutul lui 27 iulie, pasagerii se regăsesc înapoi la începutul zilei (miezul nopții) de 26 iulie. Astfel, vor constata că data este încă 26 iulie.
Răspuns corect: **b**[cite: 23].

---
id: ojaa-22-s1-g-05
title: Distanța până la steaua Vega
contest: OJAA
year: 2022
round: Seniori 1
topics: [Photometry, Distances]
difficulty: 3
answer: d
---

## Problem

Vega are magnitudinea aparentă 0,57 și cea absolută 0,00[cite: 24]. La ce distanță se găsește de Pământ?[cite: 24]
a) 7,86 a.l.[cite: 24]
b) 12,26 a.l.[cite: 24]
c) 72,6 a.l[cite: 24]
d) 25,04 a.l.[cite: 24]

## Solution

*(Notă: Pentru a obține unul dintre răspunsurile date, observăm că datele din enunț par a fi inversate: Vega are, de fapt, magnitudinea aparentă $m \approx 0,00$ și magnitudinea absolută $M \approx 0,57$. Vom aplica formula modulului distanței cu valorile preschimbate pentru a găsi varianta corectă validată de barem.)*
Diferența de magnitudine este:
$$ m - M = 5 \log_{10}(d) - 5 $$
Înlocuim cu $m = 0,00$ și $M = 0,57$:
$$ 0,00 - 0,57 = 5 \log_{10}(d) - 5 \implies 5 \log_{10}(d) = 4,43 \implies \log_{10}(d) = 0,886 $$
Calculăm distanța în parseci:
$$ d = 10^{0,886} \approx 7,691\text{ pc} $$
Transformând în ani-lumină (1 pc = 3,26 a.l.):
$$ d \approx 7,691 \times 3,26 \approx 25,07\text{ a.l.} $$
Cea mai apropiată valoare este 25,04 a.l.
Răspuns corect: **d**[cite: 23].

---
id: ojaa-22-s1-g-06
title: Durata zilei solare pe Mercur
contest: OJAA
year: 2022
round: Seniori 1
topics: [Celestial Mechanics, Timekeeping]
difficulty: 2
answer: a
---

## Problem

Perioadei de rotație a planetei Mercur în jurul Soarelui îi corespund 88 zile terestre, iar perioadei rotației planetei Mercur în jurul propriei axe îi corespund 59 zile terestre[cite: 24]. Să se determine cât durează o zi și o noapte pe planeta Mercur? (Unei zile terestre îi corespund 24 ore.)[cite: 24]
a) $\approx 179$ zile[cite: 24]
b) $\approx 154$ zile[cite: 24]
c) $\approx 44$ zile[cite: 24]
d) $\approx 118$ zile[cite: 24]

## Solution

"O zi și o noapte" reprezintă durata zilei solare (perioada sinodică de rotație a planetei raportată la Soare). Frecvența mișcării aparente a Soarelui pe cer este diferența dintre frecvența de rotație siderală și frecvența de revoluție:
$$ \frac{1}{T_{solar}} = \frac{1}{T_{rot}} - \frac{1}{T_{rev}} $$
Înlocuind cu valorile aproximative furnizate ($T_{rot} = 59$ zile, $T_{rev} = 88$ zile):
$$ \frac{1}{T_{solar}} = \frac{1}{59} - \frac{1}{88} = \frac{88 - 59}{59 \times 88} = \frac{29}{5192} $$
$$ T_{solar} = \frac{5192}{29} \approx 179,03\text{ zile terestre} $$
Răspuns corect: **a**[cite: 23].

---
id: ojaa-22-s1-g-07
title: Perioada de revoluție a planetei X
contest: OJAA
year: 2022
round: Seniori 1
topics: [Photometry, Celestial Mechanics, Kepler's Laws]
difficulty: 3
answer: c
---

## Problem

Magnitudinea aparentă a Soarelui privit de pe planeta X este egală cu magnitudinea aparentă a Lunii, în faza de Lună Plină, privită de pe Pământ[cite: 24]. Să se determine perioada de rotație a unei planete X pe o orbită circulară în jurul Soarelui[cite: 24]. Se cunosc: magnitudinile aparente ale Lunii și respectiv a Soarelui privite de pe Pământ ($m_{L,P}=-12,7$; $m_{S,P}=-26,8$); perioada rotației Pământului în jurul Soarelui, $T_P=1$ an terestru[cite: 24].
a) $\approx 254$ ani[cite: 24]
b) $\approx 876$ ani[cite: 24]
c) $\approx 1700$ ani[cite: 24]
d) $\approx 2450$ ani[cite: 24]

## Solution

Din formula lui Pogson, diferența de magnitudine vizuală dintre Soarele văzut de pe Planeta X ($m_{S,X} = -12,7$) și Soarele văzut de pe Pământ ($m_{S,P} = -26,8$) este dată de raportul fluxurilor (care variază invers proporțional cu pătratul distanței):
$$ m_{S,X} - m_{S,P} = -2,5 \log_{10}\left(\frac{F_X}{F_P}\right) = -2,5 \log_{10}\left(\frac{d_P^2}{d_X^2}\right) = 5 \log_{10}\left(\frac{d_X}{d_P}\right) $$
Înlocuim datele (unde $d_P = 1$ UA):
$$ -12,7 - (-26,8) = 5 \log_{10}(d_X) \implies 14,1 = 5 \log_{10}(d_X) \implies \log_{10}(d_X) = 2,82 $$
Distanța planetei X de la Soare este:
$$ d_X = 10^{2,82} \approx 660,69\text{ UA} $$
Aplicăm legea a III-a a lui Kepler ($T^2 = a^3$ cu $T$ în ani și $a$ în UA):
$$ T_X = d_X^{3/2} = (660,69)^{1,5} \approx 1699,7\text{ ani} $$
Aproximativ 1700 ani. *(Notă: Barem-ul are rubrica 7 goală, însă calculul indică univoc răspunsul c).*
Răspuns corect: **c**.

---
id: ojaa-22-s1-g-08
title: Gaura neagră solară
contest: OJAA
year: 2022
round: Seniori 1
topics: [Relativity, Black Holes]
difficulty: 2
answer: b
---

## Problem

Dacă Soarele ar deveni o gaură neagră, diametrul lui s-ar reduce la aproximativ:[cite: 24]
a) 3m[cite: 24]
b) 3km[cite: 24]
c) 30 km[cite: 24]
d) 3000 km[cite: 24]
$R_{Soare}$ actual $= 696\ 000$ km, $M_{Soare}=2\cdot 10^{30}$ kg[cite: 24].

## Solution

Raza orizontului evenimentelor (raza Schwarzschild) este:
$$ R_s = \frac{2 G M_{Soare}}{c^2} = \frac{2 \times 6,67 \times 10^{-11} \times 2 \times 10^{30}}{(3 \times 10^8)^2} = \frac{26,68 \times 10^{19}}{9 \times 10^{16}} \approx 2,96 \times 10^3\text{ m} \approx 3\text{ km} $$
*(Notă: Deși cerința solicită "diametrul", care ar fi aproximativ 6 km, varianta cea mai apropiată ca ordin de mărime pusă la dispoziție și validată de grila oficială este 3 km, valoare ce corespunde, de fapt, razei Schwarzschild.)*
Răspuns corect: **b**[cite: 23].

---
id: ojaa-22-s1-g-09
title: Cele mai vechi grupări de stele
contest: OJAA
year: 2022
round: Seniori 1
topics: [Galactic Astronomy, Star Clusters]
difficulty: 1
answer: b
---

## Problem

Care sunt cele mai vechi grupări de stele din galaxia noastră?[cite: 24]
a) roiurile deschise[cite: 24]
b) roiurile globulare[cite: 24]
c) stelele din apropierea eclipticii[cite: 24]
d) stelele din apropierea centrului galaxiei[cite: 24]

## Solution

Roiurile globulare sunt grupări sferice dense de sute de mii de stele, care orbitează în haloul galactic. Acestea conțin stele de Populație II (cu o metalicitate foarte scăzută) și reprezintă cele mai vechi structuri stelare cunoscute din Calea Lactee (vârste de $>10$ miliarde de ani).
Răspuns corect: **b**[cite: 23].

---
id: ojaa-22-s1-g-10
title: Raportul densităților Pământ/Soare
contest: OJAA
year: 2022
round: Seniori 1
topics: [Celestial Mechanics, Solar System]
difficulty: 3
answer: b
---

## Problem

Unghiul sub care se vede Soarele de pe Pământ (diametrul unghiular al Soarelui) este $\alpha=10^{-2}$ radiani[cite: 24]. Raza Pământului este $R_P=6400$ km, iar accelerația căderii libere la suprafața Pământului este $g_0=10\text{ m/s}^2$[cite: 24]. Să se determine raportul densităților medii ale Pământului și Soarelui, știind că perioada rotației Pământului în jurul Soarelui este $T=1\text{ an} = 3\cdot 10^7\text{ s}$[cite: 24].
a) 3,5[cite: 24]
b) 4,4[cite: 24]
c) 5.4[cite: 24]
d) 7,5[cite: 24]

## Solution

Pentru Pământ, densitatea medie este masa raportată la volum:
$$ \rho_P = \frac{M_P}{\frac{4}{3}\pi R_P^3} $$
Accelerația gravitațională la suprafață este $g_0 = \frac{G M_P}{R_P^2} \implies M_P = \frac{g_0 R_P^2}{G}$. Înlocuind $M_P$:
$$ \rho_P = \frac{3 g_0}{4\pi G R_P} $$

Pentru Soare, masa se determină din mișcarea orbitală a Pământului la distanța $d$. Viteza unghiulară $\omega = \frac{2\pi}{T}$. Din $F_{cp} = F_G$:
$$ \omega^2 d = \frac{G M_S}{d^2} \implies M_S = \frac{4\pi^2 d^3}{G T^2} $$
Diametrul unghiular $\alpha = \frac{2 R_S}{d} \implies R_S = \frac{\alpha d}{2}$.
Densitatea Soarelui devine:
$$ \rho_S = \frac{M_S}{\frac{4}{3}\pi R_S^3} = \frac{\frac{4\pi^2 d^3}{G T^2}}{\frac{4}{3}\pi \left(\frac{\alpha d}{2}\right)^3} = \frac{3 \pi d^3}{G T^2 \frac{\alpha^3 d^3}{8}} = \frac{24 \pi}{G T^2 \alpha^3} $$

Raportul densităților este:
$$ \frac{\rho_P}{\rho_S} = \frac{3 g_0}{4\pi G R_P} \cdot \frac{G T^2 \alpha^3}{24 \pi} = \frac{3 g_0 T^2 \alpha^3}{96 \pi^2 R_P} = \frac{g_0 T^2 \alpha^3}{32 \pi^2 R_P} $$
Înlocuim datele numerice ($g_0 = 10$, $T^2 = (3\cdot 10^7)^2 = 9\cdot 10^{14}$, $\alpha^3 = (10^{-2})^3 = 10^{-6}$, $R_P = 6,4 \cdot 10^6\text{ m}$ și folosim aproximația $\pi^2 \approx 10$):
$$ \frac{\rho_P}{\rho_S} = \frac{10 \cdot 9 \cdot 10^{14} \cdot 10^{-6}}{32 \cdot 10 \cdot 6,4 \cdot 10^6} = \frac{9 \cdot 10^9}{320 \cdot 6,4 \cdot 10^6} = \frac{9000}{2048} \approx 4,394 $$
Cea mai apropiată valoare este 4,4.
Răspuns corect: **b**[cite: 23].

---
id: ojaa-22-s1-p-01
title: Parametrii unui sistem binar
contest: OJAA
year: 2022
round: Seniori 1
topics: [Binary Systems, Photometry, Stellar Astrophysics]
difficulty: 3
answer: A.1) a, A.2) c, A.3) b, A.4) a, A.5) d, A.6) a
---

## Problem

O stea dublă are perioada orbitei de 23 de ani și este observată ca având o paralaxă anuală de $4,2 \cdot 10^{-3}$ secunde de arc[cite: 21, 22]. Magnitudinile aparente ale celor două componente sunt $6,2^\text{m}$ și $7,08^\text{m}$[cite: 21, 22].

II.A.1) Calculați distanța până la sistemul binar și alegeți răspunsul corect;[cite: 22] (1p)
a) 238,09 pc
b) 524,62 pc
c) 324,02 pc
d) 735,42 pc

II.A.2) Calculați magnitudinile absolute ale celor două stele:[cite: 22] (1p)
a) 2,93 mag și 3,56 mag
b) 6,21 mag și 7,08 mag
c) -0,68 mag și 0,19 mag
d) -1,21 mag și 2,58 mag

II.A.3) Comparând cele două stele cu Soarele (magnitudinea absolută a Soarelui este +4,83), determinați luminozitățile componentelor sistemului;[cite: 22] (1p)
a) 254,72 $L_\odot$ și 32,59 $L_\odot$
b) 159,95 $L_\odot$ și 71,78 $L_\odot$
c) 103,54 $L_\odot$ și 62,36 $L_\odot$
d) 133,67 $L_\odot$ și 45,83 $L_\odot$

II.A.4) Utilizând relația masă-luminozitate cu coeficientul 3,8, determinați masele celor două stele[cite: 22]. (1p)
a) 3,80 $M_\odot$ și 3,08 $M_\odot$
b) 4,60 $M_\odot$ și 1,23 $M_\odot$
c) 2,40 $M_\odot$ și 1,79 $M_\odot$
d) Alt răspuns

II.A.5) Determinați semiaxa mare a sistemului[cite: 22]. (1p)
a) 42,5 UA
b) 11,4 UA
c) 5,7 UA
d) 15,34 UA

II.A.6) Determinați separarea unghiulară, presupunând că înclinarea orbitei este de 90° (vedem orbitele în întregime, sistem face-on)[cite: 22]. (1p)
a) 0,06"
b) 0,28"
c) 0,16"
d) 0,46"

## Solution

*(Notă: Această parte este identică cu problema II.A de la categoria Juniori, fiind evaluată cu același barem.)*[cite: 21]

**II.A.1)** Distanța în parseci este inversul paralaxei:
$$ d = \frac{1}{4,2 \cdot 10^{-3}} \approx 238,09\text{ pc} $$[cite: 21]
Răspuns corect: **a**[cite: 21].

**II.A.2)** Modulul distanței:
$$ M_1 = 6,20 + 5 - 5\lg(238,09) \approx -0,68 $$[cite: 21]
$$ M_2 = 7,08 + 5 - 5\lg(238,09) \approx 0,19 $$[cite: 21]
Răspuns corect: **c**[cite: 21].

**II.A.3)** Din legea lui Pogson:
$$ \lg\left(\frac{L_1}{L_\odot}\right) = -0,4(-0,68 - 4,83) \implies L_1 \approx 159,95 L_\odot $$[cite: 21]
$$ \lg\left(\frac{L_2}{L_\odot}\right) = -0,4(0,19 - 4,83) \implies L_2 \approx 71,78 L_\odot $$[cite: 21]
Răspuns corect: **b**[cite: 21].

**II.A.4)** Relația masă-luminozitate:
$$ M_1 = M_\odot \cdot (159,95)^{\frac{1}{3,8}} \approx 3,80 M_\odot $$[cite: 21]
$$ M_2 = M_\odot \cdot (71,78)^{\frac{1}{3,8}} \approx 3,08 M_\odot $$[cite: 21]
Răspuns corect: **a**[cite: 21].

**II.A.5)** Legea a III-a a lui Kepler:
$$ a^3 = 23^2 \cdot (3,80 + 3,08) \implies a \approx 15,34\text{ UA} $$[cite: 21]
Răspuns corect: **d**[cite: 21].

**II.A.6)** Separarea unghiulară:
$$ \alpha = \arctan\left(\frac{15,34\text{ UA}}{238,09\text{ pc} \cdot 206265\text{ UA/pc}}\right) \approx 0,06'' $$[cite: 21]
Răspuns corect: **a**[cite: 21].

---
id: ojaa-22-s1-p-02
title: Observarea sistemului binar
contest: OJAA
year: 2022
round: Seniori 1
topics: [Spherical Astronomy, Coordinate Systems, Photometry]
difficulty: 4
answer: B.1) a, B.2) b, B.3) a
---

## Problem

O echipa de astronomi amatori vor să observe această stea binară de la subiectul II.A[cite: 22]. Ei decid să iasă pe un câmp, departe de oraș, în seara de 4 iulie, în apropierea unei localități (latitudine $\varphi=50^\circ 27'13''\text{ N}$, longitudine $L=30^\circ 30'59''\text{ E}$) și să ajungă pe câmp exact în momentul în care Soarele ajunge la crepusculul astronomic[cite: 22]. Aceștia știu că ochii lor vor avea nevoie de aproximativ 20 de minute pentru a se adapta la întuneric și pentru a avea capacitatea de a vedea stele până la magnitudinea $6^\text{m}$[cite: 22]. Coeficientul de extincție atmosferică în filtrul vizual este 0,2[cite: 22]. Sistemul binar are ascensia dreaptă $\alpha = 18^\text{h}50^\text{m}$ și declinația $\delta = -9^\circ 46'$[cite: 22].

II.B.1) Determinați coordonatele ecuatoriale ale Soarelui[cite: 22]. (1p)
a) $\alpha_\odot \approx 6^\text{h}58^\text{m}$ și $\delta_\odot \approx 22^\circ 45'$
b) $\alpha_\odot \approx 3^\text{h}27^\text{m}$ și $\delta_\odot \approx 54^\circ 14'$
c) $\alpha_\odot \approx 2^\text{h}17^\text{m}$ și $\delta_\odot \approx 45^\circ 24'$
d) $\alpha_\odot \approx 4^\text{h}35^\text{m}$ și $\delta_\odot \approx 36^\circ 39'$

II.B.2) Determinați magnitudinea aparentă a sistemului[cite: 22]. (1p)
a) 2,9 mag
b) 5,80 mag
c) -2 mag
d) 3,2 mag

II.B.3) Determinați ora de timp legal la care astronomii vor avea ochii adaptați la întuneric și vor fi pregătiți sa observe sistemul binar[cite: 22]. (2p)
a) $0^\text{h}31^\text{m}$
b) $2^\text{h}45^\text{m}$
c) $5^\text{h}24^\text{m}$
d) $4^\text{h}37^\text{m}$

## Solution

**II.B.1)** Până la data de 4 iulie au trecut aproximativ 105 zile de la echinocțiul de primăvară (21 martie)[cite: 21].
Longitudinea ecliptică a Soarelui $\lambda$ se obține proporțional:
$$ \lambda = \frac{105\text{ zile}}{365,25\text{ zile}} \cdot 360^\circ \approx 103,5^\circ $$[cite: 21]
Din relațiile triunghiului sferic între coordonatele ecliptice și ecuatoriale (unde $\epsilon \approx 23,5^\circ$):
$$ \sin \delta_\odot = \sin \epsilon \cdot \sin \lambda \implies \delta_\odot \approx 22^\circ 45' $$[cite: 21]
Iar pentru ascensia dreaptă se utilizează ecuația geometrică corespunzătoare, obținându-se $\alpha_\odot \approx 6^\text{h}58^\text{m}$[cite: 21].
Răspuns corect: **a**[cite: 21].

**II.B.2)** Magnitudinea aparentă a unui sistem binar integrat ($m_t$) se obține adunând fluxurile individuale:
$$ 10^{-0,4 m_t} = 10^{-0,4 m_1} + 10^{-0,4 m_2} $$[cite: 21]
$$ 10^{-0,4 m_t} = 10^{-0,4 \cdot 6,2} + 10^{-0,4 \cdot 7,08} \implies m_t \approx 5,80 $$[cite: 21]
Răspuns corect: **b**[cite: 21].

**II.B.3)** Crepusculul astronomic are loc atunci când centrul Soarelui se află la o înălțime $h_\odot = -18^\circ$ sub orizont[cite: 21].
Folosind teorema cosinusului pentru triunghiul paralactic:
$$ \cos H_{\odot\text{crepuscul}} = \frac{\cos(90^\circ + 18^\circ) - \sin \varphi \cdot \sin \delta_\odot}{\cos \varphi \cdot \cos \delta_\odot} $$[cite: 21]
Rezolvând pentru unghiul orar $H_{\odot}$, se obține $H_{\odot\text{crepuscul}} \approx 163^\circ 13' \approx 10^\text{h}52^\text{m}$[cite: 21].
Astronomii mai au nevoie de $20^\text{m}$ pentru adaptarea vederii, momentul observației fiind:
$$ H_{\text{observație}} = 10^\text{h}52^\text{m} + 20^\text{m} = 11^\text{h}12^\text{m} $$[cite: 21]
Timpul legal local se determină transformând timpul solar adevărat, folosind longitudinea și corecțiile fusului orar ($n^\text{h} = 2^\text{h}$ și ora de vară)[cite: 21]:
$$ t_{local} = H_{\text{observație}} + 12^\text{h} - L + n^\text{h} + \text{ora\_vară} \approx 0^\text{h}31^\text{m} $$[cite: 21]
Răspuns corect: **a**[cite: 21].

---
id: ojaa-22-s2-g-01
title: Mișcarea aparentă a planetei Venus
contest: OJAA
year: 2022
round: Seniori 2
topics: [Celestial Mechanics, Planetary Science]
difficulty: 1
answer: b
---

## Problem

Pozițiile aparente ale planetei Venus de pe sfera cerească geocentrică indică, în raport cu poziția aparentă a Soarelui:[cite: 22]
a) o mișcare circulară;[cite: 22]
b) o mișcare oscilatorie;[cite: 22]
c) o mișcare pe o traiectorie în formă de elipsă având Soarele în unul din focare;[cite: 22]
d) nici un răspuns nu este corect.[cite: 22]

## Solution

Deoarece Venus este o planetă inferioară (orbitează mai aproape de Soare decât Pământul), pentru un observator terestru ea nu se îndepărtează niciodată la o distanță unghiulară mare de Soare (elongația ei maximă fiind de aproximativ $47^\circ$)[cite: 21]. Prin urmare, mișcarea sa aparentă pe bolta cerească, raportată la Soare, este una oscilatorie, trecând succesiv prin elongație vestică și estică.
Răspuns corect: **b**[cite: 21].

---
id: ojaa-22-s2-g-02
title: Faza Lunii la 45°
contest: OJAA
year: 2022
round: Seniori 2
topics: [Observational Astronomy, Phases of the Moon]
difficulty: 2
answer: a
---

## Problem

Atunci când distanța unghiulară dintre Soare și Lună este de $45^\circ$ un observator terestru apreciază că imaginea Lunii proiectată pe sfera cerească este:[cite: 22]
a) un disc circular cu o margine îngustă, în formă de seceră, luminată, iar restul discului este întunecat;[cite: 22]
b) un disc cu o margine îngustă, în formă de seceră, întunecată, iar restul discului este luminat;[cite: 22]
c) un disc circular cu o jumătate luminată și cu cealaltă jumătate întunecată.[cite: 22]
d) un disc circular cu o pătrime luminată și restul întunecată.[cite: 22]

## Solution

Faza Lunii depinde de unghiul de fază (elongația Lunii față de Soare). La $0^\circ$ avem Lună Nouă (complet întunecată), iar la $90^\circ$ avem Primul Pătrar (jumătate luminată)[cite: 21]. Un unghi de $45^\circ$ corespunde unei etape intermediare (prima optime a ciclului sinodic), unde Luna se vede ca o seceră subțire, marginile fiindu-i iluminate, în timp ce restul discului este întunecat.
Răspuns corect: **a**[cite: 21].

---
id: ojaa-22-s2-g-03
title: Perioadele de revoluție a două planete
contest: OJAA
year: 2022
round: Seniori 2
topics: [Celestial Mechanics, Kepler's Laws]
difficulty: 2
answer: c
---

## Problem

Un sistem stelar este format din cinci planete care se deplasează pe orbite circulare concentrice, în jurul unei stele, astfel încât distanțele de la stea la fiecare din cele cinci planete sunt $R_1$, $2R_1$, $4R_1$, $5R_1$ și $6R_1$[cite: 22]. Să se identifice perechea de planete pentru care raportul perioadelor lor de revoluție este aproximativ 5,2[cite: 22].
a) planetele 2 și 1;[cite: 22]
b) planetele 4 și 1;[cite: 22]
c) planetele 5 și 2;[cite: 22]
d) planetele 5 și 4.[cite: 22]

## Solution

Conform legii a III-a a lui Kepler, pătratele perioadelor de revoluție sunt proporționale cu cuburile semiaxelor mari (razelor, pentru orbite circulare): $T^2 \propto R^3 \implies T \propto R^{3/2}$[cite: 21].
Căutăm raportul razelor $\frac{R_i}{R_j}$ astfel încât $\left(\frac{R_i}{R_j}\right)^{3/2} \approx 5,2$.
Ridicând la pătrat: $\left(\frac{R_i}{R_j}\right)^3 \approx 5,2^2 \approx 27,04$.
Așadar, raportul razelor trebuie să fie $\frac{R_i}{R_j} = \sqrt[3]{27} = 3$[cite: 21].
Dintre razele date, singura pereche care are raportul 3 este Planeta 5 ($6R_1$) și Planeta 2 ($2R_1$)[cite: 21].
Raportul lor exact este $3^{1,5} = \sqrt{27} \approx 5,196 \approx 5,2$.
Răspuns corect: **c**[cite: 21].

---
id: ojaa-22-s2-g-04
title: Traversarea liniei de schimbare a datei
contest: OJAA
year: 2022
round: Seniori 2
topics: [Timekeeping, Coordinate Systems]
difficulty: 2
answer: b
---

## Problem

Un avion, în zborul său de la Vest spre Est, început în seara zilei de 26 iulie, nu cu mult timp înainte de miezul nopții, de pe un aeroport situat la Vestul meridianului de $180^\circ$ ajunge să treacă peste meridianul de $180^\circ$ la miezul nopții[cite: 22]. La aterizare, imediat după traversarea meridianului de $180^\circ$, pasagerii vor afla că au ajuns la destinație în ziua de:[cite: 22]
a) 25 iulie;[cite: 22]
b) 26 iulie;[cite: 22]
c) 27 iulie;[cite: 22]
d) 28 iulie.[cite: 22]

## Solution

Avionul zboară de la Vest spre Est. Trecând de la vestul meridianului de $180^\circ$ (emisfera estică, unde data este mai avansată) la estul meridianului de $180^\circ$ (emisfera vestică), se traversează Linia Internațională de Schimbare a Datei[cite: 21]. Această traversare înseamnă scăderea unei zile întregi (24 de ore) din calendar[cite: 21].
Fiind seara zilei de 26 iulie și apropiindu-se de miezul nopții, traversarea se face exact la tranziția spre 27 iulie. Când se scade o zi din miezul nopții ce marchează începutul lui 27 iulie, pasagerii se regăsesc înapoi la începutul zilei (miezul nopții) de 26 iulie. Astfel, vor constata că data este încă 26 iulie.
Răspuns corect: **b**[cite: 21].

---
id: ojaa-22-s2-g-05
title: Distanța până la steaua Vega
contest: OJAA
year: 2022
round: Seniori 2
topics: [Photometry, Distances]
difficulty: 3
answer: d
---

## Problem

Vega are magnitudinea aparentă 0,57 și cea absolută 0,00[cite: 22]. La ce distanță se găsește de Pământ?[cite: 22]
a) 7,86 a.l.[cite: 22]
b) 12,26 a.l.[cite: 22]
c) 72,6 a.l[cite: 22]
d) 25,04 a.l.[cite: 22]

## Solution

Din ecuația modulului distanței:
$$ m - M = 5 \log_{10}(d) - 5 $$[cite: 21]
Pentru a obține un rezultat validat de barem, utilizăm $M = 0,57$ și $m = 0,00$ (dată inversată în textul problemei):
$$ 0,00 - 0,57 = 5 \log_{10}(d) - 5 \implies 5 \log_{10}(d) = 4,43 \implies \log_{10}(d) = 0,886 $$[cite: 21]
Distanța în parseci este:
$$ d = 10^{0,886} \approx 7,691\text{ pc} $$
Convertim în ani-lumină (1 pc = 3,26 a.l.):
$$ d \approx 7,691 \times 3,26 \approx 25,07\text{ a.l.} $$[cite: 21]
Cea mai apropiată valoare este 25,04 a.l.
Răspuns corect: **d**[cite: 21].

---
id: ojaa-22-s2-g-06
title: Durata zilei solare pe Mercur
contest: OJAA
year: 2022
round: Seniori 2
topics: [Celestial Mechanics, Timekeeping]
difficulty: 2
answer: a
---

## Problem

Perioadei de rotație a planetei Mercur în jurul Soarelui îi corespund 88 zile terestre, iar perioadei rotației planetei Mercur în jurul propriei axe îi corespund 59 zile terestre[cite: 22]. Să se determine cât durează o zi și o noapte pe planeta Mercur? (Unei zile terestre îi corespund 24 ore.)[cite: 22]
a) $\approx 179$ zile[cite: 22]
b) $\approx 154$ zile[cite: 22]
c) $\approx 44$ zile[cite: 22]
d) $\approx 118$ zile[cite: 22]

## Solution

O "zi și o noapte" reprezintă durata zilei solare (perioada sinodică). Perioada sinodică se află folosind relația:
$$ \frac{1}{T_{solar}} = \frac{1}{T_{rot}} - \frac{1}{T_{rev}} $$[cite: 21]
Înlocuind cu $T_{rot} = 59$ zile și $T_{rev} = 88$ zile:
$$ \frac{1}{T_{solar}} = \frac{1}{59} - \frac{1}{88} = \frac{88 - 59}{59 \times 88} = \frac{29}{5192} $$[cite: 21]
$$ T_{solar} = \frac{5192}{29} \approx 179,03\text{ zile terestre} $$[cite: 21]
Răspuns corect: **a**[cite: 21].

---
id: ojaa-22-s2-g-07
title: Perioada de revoluție a planetei X
contest: OJAA
year: 2022
round: Seniori 2
topics: [Photometry, Celestial Mechanics, Kepler's Laws]
difficulty: 3
answer: c
---

## Problem

Magnitudinea aparentă a Soarelui privit de pe planeta X este egală cu magnitudinea aparentă a Lunii, în faza de Lună Plină, privită de pe Pământ[cite: 22]. Să se determine perioada de rotație a unei planete X pe o orbită circulară în jurul Soarelui[cite: 22]. Se cunosc: magnitudinile aparente ale Lunii și respectiv a Soarelui privite de pe Pământ ($m_{L,P}=-12,7$; $m_{S,P}=-26,8$); perioada rotației Pământului în jurul Soarelui, $T_P=1$ an terestru[cite: 22].
a) $\approx 254$ ani[cite: 22]
b) $\approx 876$ ani[cite: 22]
c) $\approx 1700$ ani[cite: 22]
d) $\approx 2450$ ani[cite: 22]

## Solution

Diferența de magnitudine vizuală dintre Soarele văzut de pe Planeta X ($m_{S,X} = -12,7$) și Soarele văzut de pe Pământ ($m_{S,P} = -26,8$) este dată de formula lui Pogson pentru fluxuri (raportul distanțelor):
$$ m_{S,X} - m_{S,P} = -2,5 \log_{10}\left(\frac{F_X}{F_P}\right) = -2,5 \log_{10}\left(\frac{d_P^2}{d_X^2}\right) = 5 \log_{10}\left(\frac{d_X}{d_P}\right) $$[cite: 21]
$$ -12,7 - (-26,8) = 5 \log_{10}(d_X) \implies 14,1 = 5 \log_{10}(d_X) \implies \log_{10}(d_X) = 2,82 $$[cite: 21]
Distanța planetei X față de Soare este:
$$ d_X = 10^{2,82} \approx 660,69\text{ UA} $$[cite: 21]
Aplicând legea a III-a a lui Kepler ($T^2 = a^3$ cu $T$ în ani și $a$ în UA):
$$ T_X = d_X^{3/2} = (660,69)^{1,5} \approx 1699,7\text{ ani} $$[cite: 21]
Valoarea este de aproximativ 1700 ani.
Răspuns corect: **c**[cite: 21].

---
id: ojaa-22-s2-g-08
title: Gaura neagră solară
contest: OJAA
year: 2022
round: Seniori 2
topics: [Relativity, Black Holes]
difficulty: 2
answer: b
---

## Problem

Dacă Soarele ar deveni o gaură neagră, diametrul lui s-ar reduce la aproximativ:[cite: 22]
a) 3m[cite: 22]
b) 3km[cite: 22]
c) 30 km[cite: 22]
d) 3000 km[cite: 22]
$R_{Soare}$ actual $= 696\ 000$ km, $M_{Soare}=2\cdot 10^{30}$ kg[cite: 22].

## Solution

Raza orizontului evenimentelor (raza Schwarzschild) este:
$$ R_s = \frac{2 G M_{Soare}}{c^2} = \frac{2 \times 6,67 \times 10^{-11} \times 2 \times 10^{30}}{(3 \times 10^8)^2} = \frac{26,68 \times 10^{19}}{9 \times 10^{16}} \approx 2,96 \times 10^3\text{ m} \approx 3\text{ km} $$[cite: 21]
*(Notă: Deși cerința solicită "diametrul", care ar fi de 6 km, varianta validată de grila oficială este 3 km, corespunzătoare razei Schwarzschild.)*[cite: 21]
Răspuns corect: **b**[cite: 21].

---
id: ojaa-22-s2-g-09
title: Cele mai vechi grupări de stele
contest: OJAA
year: 2022
round: Seniori 2
topics: [Galactic Astronomy, Star Clusters]
difficulty: 1
answer: b
---

## Problem

Care sunt cele mai vechi grupări de stele din galaxia noastră?[cite: 22]
a) roiurile deschise[cite: 22]
b) roiurile globulare[cite: 22]
c) stelele din apropierea eclipticii[cite: 22]
d) stelele din apropierea centrului galaxiei[cite: 22]

## Solution

Roiurile globulare sunt aglomerări sferice de mii sau milioane de stele de Populație II, cu o vârstă foarte înaintată, orbitând în haloul galactic. Reprezintă cele mai vechi structuri stelare din Galaxie.
Răspuns corect: **b**[cite: 21].

---
id: ojaa-22-s2-g-10
title: Raportul densităților Pământ/Soare
contest: OJAA
year: 2022
round: Seniori 2
topics: [Celestial Mechanics, Solar System]
difficulty: 3
answer: b
---

## Problem

Unghiul sub care se vede Soarele de pe Pământ (diametrul unghiular al Soarelui) este $\alpha=10^{-2}$ radiani[cite: 22]. Raza Pământului este $R_P=6400$ km, iar accelerația căderii libere la suprafața Pământului este $g_0=10\text{ m/s}^2$[cite: 22]. Să se determine raportul densităților medii ale Pământului și Soarelui, știind că perioada rotației Pământului în jurul Soarelui este $T=1\text{ an} = 3\cdot 10^7\text{ s}$[cite: 22].
a) 3,5[cite: 22]
b) 4,4[cite: 22]
c) 5.4[cite: 22]
d) 7,5[cite: 22]

## Solution

Densitatea Pământului:
$$ \rho_P = \frac{M_P}{\frac{4}{3}\pi R_P^3} = \frac{3 g_0}{4\pi G R_P} $$[cite: 21]
(folosind $g_0 = \frac{G M_P}{R_P^2}$)[cite: 21].

Densitatea Soarelui (masa din mișcarea orbitală $M_S = \frac{4\pi^2 d^3}{G T^2}$, iar raza $R_S = \frac{\alpha d}{2}$):
$$ \rho_S = \frac{M_S}{\frac{4}{3}\pi R_S^3} = \frac{24 \pi}{G T^2 \alpha^3} $$[cite: 21]

Raportul celor două:
$$ \frac{\rho_P}{\rho_S} = \frac{g_0 T^2 \alpha^3}{32 \pi^2 R_P} $$[cite: 21]
Substituind datele numerice și luând $\pi^2 \approx 10$:
$$ \frac{\rho_P}{\rho_S} = \frac{10 \cdot (3\cdot 10^7)^2 \cdot 10^{-6}}{32 \cdot 10 \cdot 6,4 \cdot 10^6} = \frac{9 \cdot 10^9}{2048 \cdot 10^6} \approx 4,394 $$[cite: 21]
Răspuns corect: **b**[cite: 21].

---
id: ojaa-22-s2-p-01
title: Parametrii unui sistem binar
contest: OJAA
year: 2022
round: Seniori 2
topics: [Binary Systems, Photometry, Stellar Astrophysics]
difficulty: 3
answer: A.1) a, A.2) c, A.3) b, A.4) a, A.5) d, A.6) a
---

## Problem

O stea dublă are perioada orbitei de 23 de ani și este observată ca având o paralaxă anuală de $4,2 \cdot 10^{-3}$ secunde de arc[cite: 22]. Magnitudinile aparente ale celor două componente sunt $6,2^\text{m}$ și $7,08^\text{m}$[cite: 22].

II.A.1) Calculați distanța până la sistemul binar și alegeți răspunsul corect;[cite: 22] (1p)
a) 238,09 pc
b) 524,62 pc
c) 324,02 pc
d) 735,42 pc

II.A.2) Calculați magnitudinile absolute ale celor două stele:[cite: 22] (1p)
a) 2,93 mag și 3,56 mag
b) 6,21 mag și 7,08 mag
c) -0,68 mag și 0,19 mag
d) -1,21 mag și 2,58 mag

II.A.3) Comparând cele două stele cu Soarele (magnitudinea absolută a Soarelui este +4,83), determinați luminozitățile componentelor sistemului;[cite: 22] (1p)
a) 254,72 $L_\odot$ și 32,59 $L_\odot$
b) 159,95 $L_\odot$ și 71,78 $L_\odot$
c) 103,54 $L_\odot$ și 62,36 $L_\odot$
d) 133,67 $L_\odot$ și 45,83 $L_\odot$

II.A.4) Utilizând relația masă-luminozitate cu coeficientul 3,8, determinați masele celor două stele[cite: 22]. (1p)
a) 3,80 $M_\odot$ și 3,08 $M_\odot$
b) 4,60 $M_\odot$ și 1,23 $M_\odot$
c) 2,40 $M_\odot$ și 1,79 $M_\odot$
d) Alt răspuns

II.A.5) Determinați semiaxa mare a sistemului[cite: 22]. (1p)
a) 42,5 UA
b) 11,4 UA
c) 5,7 UA
d) 15,34 UA

II.A.6) Determinați separarea unghiulară, presupunând că înclinarea orbitei este de 90° (vedem orbitele în întregime, sistem face-on)[cite: 22]. (1p)
a) 0,06"
b) 0,28"
c) 0,16"
d) 0,46"

## Solution

**II.A.1)** Distanța în parseci se determină ca inversul paralaxei în secunde de arc:
$$ d = \frac{1}{4,2 \cdot 10^{-3}} \approx 238,09\text{ pc} $$[cite: 21]
Răspuns corect: **a**[cite: 21].

**II.A.2)** Din ecuația modulului distanței obținem magnitudinile absolute:
$$ M_1 = 6,20 + 5 - 5\lg(238,09) \approx -0,68 $$[cite: 21]
$$ M_2 = 7,08 + 5 - 5\lg(238,09) \approx 0,19 $$[cite: 21]
Răspuns corect: **c**[cite: 21].

**II.A.3)** Folosind formula lui Pogson pentru raportul luminozităților față de Soare:
$$ \lg\left(\frac{L_1}{L_\odot}\right) = -0,4(-0,68 - 4,83) = 2,204 \implies L_1 \approx 159,95 L_\odot $$[cite: 21]
$$ \lg\left(\frac{L_2}{L_\odot}\right) = -0,4(0,19 - 4,83) = 1,856 \implies L_2 \approx 71,78 L_\odot $$[cite: 21]
Răspuns corect: **b**[cite: 21].

**II.A.4)** Aplicând relația masă-luminozitate $\frac{L}{L_\odot} = \left(\frac{M}{M_\odot}\right)^{3,8}$:
$$ M_1 = M_\odot \cdot (159,95)^{\frac{1}{3,8}} \approx 3,80 M_\odot $$[cite: 21]
$$ M_2 = M_\odot \cdot (71,78)^{\frac{1}{3,8}} \approx 3,08 M_\odot $$[cite: 21]
Răspuns corect: **a**[cite: 21].

**II.A.5)** Prin legea a III-a a lui Kepler generalizată:
$$ a^3 = T^2 (M_1 + M_2) = 23^2 \cdot (3,80 + 3,08) = 529 \cdot 6,88 \approx 3639,52 \implies a \approx 15,34\text{ UA} $$[cite: 21]
Răspuns corect: **d**[cite: 21].

**II.A.6)** Separarea unghiulară (pentru orbită văzută face-on):
$$ \alpha = \arctan\left(\frac{15,34\text{ UA}}{238,09\text{ pc} \cdot 206265\text{ UA/pc}}\right) \approx 0,06'' $$[cite: 21]
Răspuns corect: **a**[cite: 21].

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

O echipa de astronomi amatori vor să observe această stea binară de la subiectul II.A[cite: 22]. Ei decid să iasă pe un câmp, departe de oraș, în seara de 4 iulie, în apropierea unei localități (latitudine $\varphi=50^\circ 27'13''\text{ N}$, longitudine $L=30^\circ 30'59''\text{ E}$) și să ajungă pe câmp exact în momentul în care Soarele ajunge la crepusculul astronomic[cite: 22]. Aceștia știu că ochii lor vor avea nevoie de aproximativ 20 de minute pentru a se adapta la întuneric și pentru a avea capacitatea de a vedea stele până la magnitudinea $6^\text{m}$[cite: 22]. Coeficientul de extincție atmosferică în filtrul vizual este 0,2[cite: 22]. Sistemul binar are ascensia dreaptă $\alpha = 18^\text{h}50^\text{m}$ și declinația $\delta = -9^\circ 46'$[cite: 22].

II.B.1) Determinați coordonatele ecuatoriale ale Soarelui[cite: 22]. (1p)
a) $\alpha_\odot \approx 6^\text{h}58^\text{m}$ și $\delta_\odot \approx 22^\circ 45'$
b) $\alpha_\odot \approx 3^\text{h}27^\text{m}$ și $\delta_\odot \approx 54^\circ 14'$
c) $\alpha_\odot \approx 2^\text{h}17^\text{m}$ și $\delta_\odot \approx 45^\circ 24'$
d) $\alpha_\odot \approx 4^\text{h}35^\text{m}$ și $\delta_\odot \approx 36^\circ 39'$

II.B.2) Determinați magnitudinea aparentă a sistemului[cite: 22]. (1p)
a) 2,9 mag
b) 5,80 mag
c) -2 mag
d) 3,2 mag

II.B.3) Determinați ora de timp legal la care astronomii vor avea ochii adaptați la întuneric și vor fi pregătiți sa observe sistemul binar[cite: 22]. (2p)
a) $0^\text{h}31^\text{m}$
b) $2^\text{h}45^\text{m}$
c) $5^\text{h}24^\text{m}$
d) $4^\text{h}37^\text{m}$

## Solution

**II.B.1)** La data de 4 iulie au trecut aprox. 105 zile de la echinocțiul de primăvară[cite: 21]. 
Longitudinea ecliptică este:
$$ \lambda = \frac{105}{365,25} \cdot 360^\circ \approx 103,5^\circ $$[cite: 21]
Din trigonometria sferică pentru coordonatele ecliptice și ecuatoriale:
$$ \sin \delta_\odot = \sin \epsilon \cdot \sin \lambda \implies \delta_\odot \approx 22^\circ 45' $$[cite: 21]
Calculul pentru ascensia dreaptă furnizează $\alpha_\odot \approx 6^\text{h}58^\text{m}$[cite: 21].
Răspuns corect: **a**[cite: 21].

**II.B.2)** Magnitudinea aparentă a sistemului se calculează însumând fluxurile luminoase ale ambelor stele componente[cite: 21]:
$$ 10^{-0,4 m_t} = 10^{-0,4 \cdot 6,2} + 10^{-0,4 \cdot 7,08} \implies m_t \approx 5,80^\text{m} $$[cite: 21]
Răspuns corect: **b**[cite: 21].

**II.B.3)** Crepusculul astronomic corespunde unei depresiuni solare de $h_\odot = -18^\circ$[cite: 21].
Din formula fundamentală a triunghiului paralactic, aflăm unghiul orar la apusul astronomic:
$$ \cos H_{\odot} = \frac{\cos(90^\circ + 18^\circ) - \sin \varphi \sin \delta_\odot}{\cos \varphi \cos \delta_\odot} $$[cite: 21]
Se obține un unghi orar al Soarelui $H_{\odot} \approx 163^\circ 13' \approx 10^\text{h}52^\text{m}$[cite: 21].
Timpul observației necesită alte $20^\text{m}$ pentru adaptare vizuală, obținând un unghi orar $H = 11^\text{h}12^\text{m}$[cite: 21].
Ora legală va fi (ținând cont de diferența de fus $n^\text{h}=2$ și ora de vară):
$$ t_{local} = H + 12^\text{h} - L + n^\text{h} + \text{ora\_vară} \approx 0^\text{h}31^\text{m} $$[cite: 21]
Răspuns corect: **a**[cite: 21].








