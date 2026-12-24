---
id: ojaa-25-s-p-03
title: Sistemul binar OJAA25 și Telescopul ELT
contest: OJAA
year: 2025
round: Seniori
topics: [Stellar physics, Binaries and Variables, Optics and Detectors]
difficulty: 5
answer: a) 53,01 \text{ UA}, b) M_1=1,74\cdot 10^{31}\text{ kg}, M_2=5,28\cdot 10^{31}\text{ kg}, c) \alpha=3,56, d) FOV = 11,54\text{ arcsec}, e) \approx 53\text{ pixeli (baremul dă 17, fără factorul }\pi\text{)}, f) 21\text{ kpc}, g) 1,47 \cdot 10^{14}\text{ fotoni}
numericParts: [{"label": {"en": "a) Distance between the stars", "ro": "a) Distanța dintre stele"}, "value": 53, "unit": "UA", "tolerance": 0.03}, {"label": {"en": "b) Mass $M_1$", "ro": "b) Masa $M_1$"}, "value": 1.74e31, "unit": "kg", "tolerance": 0.05}, {"label": {"en": "b) Mass $M_2$", "ro": "b) Masa $M_2$"}, "value": 5.28e31, "unit": "kg", "tolerance": 0.05}, {"label": "c) $\\alpha$", "value": 3.53, "toleranceAbs": 0.05}, {"label": {"en": "d) Image scale", "ro": "d) Scala imaginii"}, "value": 6.1e-4, "unit": "'' / pixel", "tolerance": 0.03}, {"label": {"en": "d) Field of view, along one side of the sensor", "ro": "d) Câmpul de vizualizare, pe o latură a senzorului"}, "value": 11.55, "unit": "''", "tolerance": 0.03}, {"label": {"en": "e) Number of pixels in the first diffraction maximum (radius $1.22\\,\\lambda/D$)", "ro": "e) Numărul de pixeli din primul maxim de difracție (raza $1{,}22\\,\\lambda/D$)"}, "value": 53, "unit": "pixeli", "range": [49, 57]}, {"label": {"en": "f) Maximum distance $\\Delta$", "ro": "f) Distanța maximă $\\Delta$"}, "value": 21.1, "unit": "kpc"}, {"label": {"en": "g) Number of photons collected", "ro": "g) Numărul de fotoni colectați"}, "value": 1.47e14, "tolerance": 0.05}]
---

## Problem

Sistemul binar OJAA25 este format din două stele care se rotesc pe orbite circulare de raze $a_1$ și $a_2$ în jurul centrului comun de masă. Perioada de rotație a sistemului este $T=65$ ani, iar centrul de masă se consideră a fi în repaus în raport cu observatorul. Analiza spectroscopică arată că deplasările maxime ale liniei $H_\alpha$ din vizibil ($\lambda_0=656,8\text{ nm}$) pentru cele două stele sunt următoarele: $\Delta\lambda_1=0,02\text{ nm}$, respectiv $\Delta\lambda_2=0,0066\text{ nm}$. Unghiul între normala la planul mișcării orbitale al sistemului și direcția de observare este $i=30^\circ$. Se știe că raportul luminozităților este $L_2/L_1=50$, iar relația între luminozitatea unei stele și masa acesteia este: $L \sim M^\alpha$, unde $\alpha$ este o constantă numerică.

Să se determine:
a. (20p) Distanța între cele două stele exprimată în UA.
b. (20p) Masele celor două stele.
c. (5p) Valoarea coeficientului $\alpha$.

În viitor, Extremely Large Telescope (ELT) va fi cel mai mare telescop din lume. Acesta se află momentan în construcție la observatorul ESO din Chile, în deșertul Atacama. Telescopul va avea un diametru al oglinzii $D=39,3\text{ m}$ și distanța focală $f=743,4\text{ m}$.
Să presupunem că vom observa prin acest telescop sistemul binar OJAA25 într-un filtru de bandă îngustă cu lungimea de undă de 392 nm. Imaginea sistemului binar va fi înregistrată pe un senzor CCD cu o rezoluție de $18954 \times 18954$ pixeli și dimensiune fizică de $2,2 \times 2,2\ \mu\text{m/pixel}$.

d. (10p) Care este scala imaginii? Evaluați câmpul de vizualizare al telescopului (FOV).
e. (15p) Calculați numărul aproximativ de pixeli pe care se împrăștie semnalul provenit de la o stea într-o expunere corectă (raport semnal - zgomot suficient de mare).
f. (5p) Să se calculeze distanța maximă, $\Delta$, la care se poate afla sistemul binar OJAA2025, astfel încât să putem distinge cele două componente ale sistemului în expunerile CCD.

Înlocuim filtrul de bandă îngustă cu un filtru de bandă în domeniul 500 nm - 600 nm și constatăm că magnitudinea sistemului binar OJAA25 în această bandă este +2,42. Din datele de calibrare radiometrică cunoaștem că pentru o stea de referință cu magnitudinea 0 îi corespunde un flux de fotoni egal cu $F=1250\text{ fotoni/s} \times \text{cm}^2 \times \text{nm}$.
g. (15p) Câți fotoni sunt colectați de telescop într-un timp de expunere $\Delta t=15$ minute atunci când observăm sistemul OJAA25?

## Solution

**Notă:** La b), baremul oficial dă $M_1 = 1,74 \cdot 10^{30}\text{ kg}$, cu exponentul greșit: corect este $M_1 \approx 1,74 \cdot 10^{31}\text{ kg}$, de circa 3 ori mai puțin decât $M_2$. Valorile $1,74$ și $5,28$ se obțin cu $\Delta\lambda_2 = 0,0066\text{ nm}$ din enunț, adică $v_{2o} \approx 3,015\text{ km/s}$. Baremul scrie însă la a) $v_{2o} = 3,045\text{ km/s}$, ceea ce corespunde raportului exact $\Delta\lambda_1/\Delta\lambda_2 = 3$; cu această viteză, masele ar fi $1,77 \cdot 10^{31}\text{ kg}$ și $5,30 \cdot 10^{31}\text{ kg}$. La c), baremul ia raportul maselor egal cu 3; cu raportul $3,03$ rezultă $\alpha \approx 3,53$.

**a.** Fie $v_1$ și $v_2$ vitezele orbitale ale celor două stele. Pe direcția de observare, componentele vitezei radiale maxime sunt $v_{1o} = v_1 \sin i$ și $v_{2o} = v_2 \sin i$.
Din efectul Doppler, determinăm aceste componente:
$$ v_{1o} = c \frac{\Delta\lambda_1}{\lambda_0} = 3 \cdot 10^5 \cdot \frac{0,02}{656,8} \approx 9,135\text{ km/s} $$
$$ v_{2o} = c \frac{\Delta\lambda_2}{\lambda_0} = 3 \cdot 10^5 \cdot \frac{0,0066}{656,8} \approx 3,045\text{ km/s} $$
Deoarece orbitele sunt circulare, razele orbitale sunt date de:
$$ a_1 = \frac{T}{2\pi} v_1 = \frac{T}{2\pi} \frac{v_{1o}}{\sin i} \approx 39,76\text{ UA} $$
$$ a_2 = \frac{T}{2\pi} v_2 = \frac{T}{2\pi} \frac{v_{2o}}{\sin i} \approx 13,25\text{ UA} $$
Distanța totală între stele este $a = a_1 + a_2 = 53,01\text{ UA}$.

**b.** Din conservarea impulsului în centrul de masă ($\vec{p_1} + \vec{p_2} = 0$), obținem raportul maselor:
$$ M_1 v_1 = M_2 v_2 \implies M_1 v_{1o} = M_2 v_{2o} \ \ \ (1) $$
Aplicând legea a III-a a lui Kepler generalizată:
$$ M_1 + M_2 = \frac{T}{2\pi G} (v_1 + v_2)^3 = \frac{T}{2\pi G (\sin i)^3} (v_{1o} + v_{2o})^3 \ \ \ (2) $$
Combinând (1) și (2), obținem masa primei stele:
$$ M_1 = \frac{\frac{T}{2\pi G (\sin i)^3}(v_{1o} + v_{2o})^3}{1 + \frac{v_{1o}}{v_{2o}}} \approx 1,74 \cdot 10^{31}\text{ kg} $$
Și pentru a doua stea: $M_2 \approx 5,28 \cdot 10^{31}\text{ kg}$.

**c.** Relația masă-luminozitate este:
$$ \frac{L_2}{L_1} = \left(\frac{M_2}{M_1}\right)^\alpha $$
Prin logaritmare:
$$ \alpha = \frac{\ln(L_2/L_1)}{\ln(M_2/M_1)} = \frac{\ln 50}{\ln 3} \approx 3,56 $$

**d.** Scala imaginii se calculează utilizând distanța focală a telescopului:
$$ s(''/\mu\text{m}) = \frac{206265}{1000 \cdot f(\text{mm})} = \frac{206265}{1000 \cdot 743400} = 0,277 \cdot 10^{-3}\text{ arcsec/}\mu\text{m} $$
Transformând la rezoluția pe pixel:
$$ s = 0,277 \cdot 10^{-3} \cdot 2,2 = 0,609 \cdot 10^{-3}\text{ arcsec/pixel} $$
Câmpul de vizualizare (FOV) este:
$$ FOV_x = FOV_y = 18954 \times 0,609 \cdot 10^{-3} = 11,54\text{ arcsec} $$
Aria subtinsă este $A_o = 11,54 \times 11,54 \approx 133,20\text{ arcsec}^2$.

**e.** Pentru difracție, aplicăm criteriul Rayleigh ($\theta \approx 1,22 \lambda / D$):
$$ \theta \cong 1,22 \frac{392 \cdot 10^{-9}}{39,3} \cong 12,17 \cdot 10^{-9}\text{ rad} = 0,0025\text{ arcsec} $$
Raza primului maxim de difracție în planul focal este:
$$ R_1 = f \cdot \theta(\text{rad}) = 743,4 \cdot 12,17 \cdot 10^{-9} = 9,047 \cdot 10^{-6}\text{ m} $$
În pixeli, aceasta înseamnă $R_1 = \frac{9,047 \cdot 10^{-6}}{2,2 \cdot 10^{-6}} \cong 4\text{ px}$.
Aria primului maxim de difracție este $A_1 = \pi R_1^2 = 257,1 \cdot 10^{-12}\text{ m}^2$.
Aria unui pixel este $A_{pixel} = (2,2 \cdot 10^{-6})^2 = 4,84 \cdot 10^{-12}\text{ m}^2$.
Numărul de pixeli impresionați va fi:
$$ N_{1pix} = \frac{A_1}{A_{pixel}} \cong 53\text{ pixeli} $$

**Notă:** la e), baremul oficial indică $17$ pixeli: valoarea lui pentru arie, $81,85 \cdot 10^{-12}\text{ m}^2$, este $R_1^2$, fără factorul $\pi$. Căsuța de răspuns verifică valoarea recalculată.

**f.** Pentru a putea distinge cele două componente, distanța unghiulară trebuie să corespundă razei primului maxim de difracție ($\theta = 0,0025\text{ arcsec}$).
Distanța liniară $a = 53,01\text{ UA}$ ne permite determinarea distanței sistemului $\Delta$:
$$ \Delta = \frac{a}{\theta} = \frac{53,01\text{ UA}}{0,0025\text{ arcsec}} \approx 21\text{ kpc} $$

**g.** Folosind legea lui Pogson, aflăm fluxul de fotoni venit de la stea:
$$ \frac{F}{F_0} = 10^{-0,4m} \implies F = 1250 \times 10^{-0,4 \times 2,42} \approx 135\text{ fotoni/s cm}^2\text{ nm} $$
Lărgimea benzii filtrului este:
$$ \Delta\lambda = 600\text{ nm} - 500\text{ nm} = 100\text{ nm} $$
Numărul total de fotoni colectați ($N$) se obține înmulțind fluxul cu suprafața oglinzii și timpul de expunere:
$$ N = F \cdot \Delta\lambda \cdot \Delta t \cdot \frac{\pi D^2}{4} $$
$$ N = 135 \times 100 \times (15 \times 60) \times \frac{3,14 \times (39,3 \times 100\text{ cm})^2}{4} \approx 1,47 \times 10^{14}\text{ fotoni} $$
