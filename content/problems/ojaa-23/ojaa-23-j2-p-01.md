---
id: ojaa-23-j2-p-01
title: Sistemul Lună-Pământ-Soare și un satelit de cercetare
contest: OJAA
year: 2023
round: Juniori 2
topics: [Celestial mechanics]
difficulty: 3
answer: A) Conjuncție: 149116000 km, Opoziție: 149884000 km, Pătrar: 149500330 km, Octante: 149228550 km și 149771610 km. B) a: 2519,5 km, b: 2490,44 km, e: 0,151, T: 3,148 h.
numericParts: [{"label": {"en": "A.a) Conjunction (at least 6 significant digits)", "ro": "A.a) Conjuncție (cel puțin 6 cifre semnificative)"}, "value": 1.49116e8, "unit": "km", "toleranceAbs": 20000}, {"label": {"en": "A.b) Opposition (at least 6 significant digits)", "ro": "A.b) Opoziție (cel puțin 6 cifre semnificative)"}, "value": 1.49884e8, "unit": "km", "toleranceAbs": 20000}, {"label": {"en": "A.c) Quarters (at least 7 significant digits)", "ro": "A.c) Pătrare (cel puțin 7 cifre semnificative)"}, "value": 1.49500493e8, "unit": "km", "toleranceAbs": 250}, {"label": {"en": "A.d) Octants, the smaller distance (at least 6 significant digits)", "ro": "A.d) Octante, distanța mai mică (cel puțin 6 cifre semnificative)"}, "value": 1.49228718e8, "unit": "km", "toleranceAbs": 20000}, {"label": {"en": "A.d) Octants, the larger distance (at least 6 significant digits)", "ro": "A.d) Octante, distanța mai mare (cel puțin 6 cifre semnificative)"}, "value": 1.49771775e8, "unit": "km", "toleranceAbs": 20000}, {"label": {"en": "B.a) Semi-major axis $a$", "ro": "B.a) Semiaxa mare $a$"}, "value": 2519.5, "unit": "km", "toleranceAbs": 5}, {"label": {"en": "B.b) Semi-minor axis $b$", "ro": "B.b) Semiaxa mică $b$"}, "value": 2490.4, "unit": "km", "toleranceAbs": 5}, {"label": {"en": "B.c) Eccentricity $e$", "ro": "B.c) Excentricitatea $e$"}, "value": 0.1514, "tolerance": 0.03}, {"label": {"en": "B.d) Period $T$, in hours (decimal)", "ro": "B.d) Perioada $T$, în ore (zecimal)"}, "value": 3.148, "unit": "h", "tolerance": 0.02}]
---

## Problem

A. (15 puncte) Cunoscând distanțele aproximative de la Pământ la Soare: $D=149\ 500\ 000\text{ km}$ și de la Pământ la Lună: $d=384\ 000\text{ km}$, să se determine distanțele dintre Lună și Soare când Luna se află, pentru un observator de pe Pământ, la:
a) conjuncție;
b) opoziție;
c) pătrare (toate pozițiile);
d) octante (toate pozițiile).

B. (15 puncte) Un satelit pentru cercetare a fost lansat de către o navă spațială la o înălțime de $h=400\text{ km}$ față de suprafața Lunii. Satelitul va orbita și analiza Luna. În cursul descrierii mișcării eliptice, el atinge o înălțime maximă de $H=1163\text{ km}$ față de suprafața Lunii. Se cunosc: raza Lunii $R=1738\text{ km}$, perioada de rotație a Lunii în jurul Pământului $T_L=27,3\text{ zile}$, semiaxa mare a orbitei Lunii în jurul Pământului $a_L=384\ 400\text{ km}$, raportul dintre masa Pământului și masa Lunii $\frac{m_P}{m_L}=81$.
Să se determine:
a) semiaxa mare $a$ a elipsei satelitului;
b) semiaxa mică $b$ a elipsei satelitului;
c) excentricitatea $e$ a elipsei satelitului;
d) perioada de rotație a satelitului în jurul Lunii $T$.

## Solution

**Partea A: Distanțele Sistemului Pământ-Lună-Soare**
Fie $x$ distanța Lună-Soare căutată.
a) La conjuncție (Lună Nouă), Luna se află între Pământ și Soare pe aceeași axă:
$$ x = D - d = 149\ 116\ 000\text{ km} $$
b) La opoziție (Lună Plină), Pământul este între Lună și Soare:
$$ x = D + d = 149\ 884\ 000\text{ km} $$
c) La pătrar, unghiul Pământ-Lună-Soare formează un triunghi dreptunghic la Pământ:
$$ x^2 = D^2 + d^2 \implies x = \sqrt{D^2 + d^2} = 149\ 500\ 330\text{ km} $$
*(Pozițiile la Primul și Ultimul Pătrar sunt simetrice, având aceeași distanță)*.
d) La octante, unghiul format la Pământ între Lună și Soare este de $45^\circ$ sau $135^\circ$. Folosind teorema cosinusului:
$$ x^2 = D^2 + d^2 - 2dD \cos(45^\circ) \implies x = 149\ 228\ 550\text{ km} $$
$$ x'^2 = D^2 + d^2 - 2dD \cos(135^\circ) \implies x' = 149\ 771\ 610\text{ km} $$

**Partea B: Orbita Satelitului Lunar**
a) Semiaxa mare $a$ a elipsei satelitului:
Axa mare este compusă din diametrul Lunii, perigeul și apogeul satelitului față de suprafață:
$$ 2a = h + H + 2R \implies a = \frac{h + H}{2} + R $$
$$ a = \frac{400 + 1163}{2} + 1738 = 2519,5\text{ km} $$
b) Semiaxa mică $b$ se determină din geometria elipsei:
Distanța focală liniară $c = a - (h + R)$. Din relația $a^2 = b^2 + c^2$:
$$ b = \sqrt{a^2 - (a - h - R)^2} = \sqrt{2519,5^2 - (2519,5 - 400 - 1738)^2} \approx 2490,44\text{ km} $$
c) Excentricitatea $e$:
Distanța la apocentru și pericentru sunt $(1+e)a = H+R$ și $(1-e)a = h+R$. Raportându-le obținem:
$$ e = \frac{H - h}{H + h + 2R} = \frac{1163 - 400}{1163 + 400 + 2 \cdot 1738} = 0,151 $$
d) Perioada de rotație $T$:
Aplicând Legea a III-a a lui Kepler pentru satelit (în jurul Lunii) și pentru Lună (în jurul Pământului):
$$ \frac{T^2}{a^3} = \frac{4\pi^2}{K m_L} \quad \text{și} \quad \frac{T_L^2}{a_L^3} = \frac{4\pi^2}{K (m_P + m_L)} $$
Făcând raportul (considerând $m_s \approx 0$):
$$ \frac{T^2 a_L^3}{a^3 T_L^2} = \frac{m_P + m_L}{m_L} \implies T = T_L \frac{a}{a_L} \sqrt{\frac{a}{a_L} \left(\frac{m_P}{m_L} + 1\right)} $$
Înlocuind datele numerice se obține $T \approx 3,148\text{ h}$.
