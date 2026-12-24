---
id: onaa-24-s2-p-05
title: Relația Bobrovnikov – Delsemme
contest: ONAA
year: 2024
round: Seniori 2
topics: [Planetary science, Celestial mechanics]
difficulty: 4
answer: a) $L = \dfrac{r^2v_0^2}{2\beta KM_\odot}$; b) minimă la periheliu ($L \propto r$); c) $v_0 \approx 290$ m/s; $t = \dfrac{r^2 v_0}{\beta K M_\odot} \approx 217$ h (baremul: $13{,}6$ h); d) $\theta = \dfrac{v_0t\sin\phi}{2\Delta} \approx 7''$ (baremul: $\approx 0{,}4''$)
numericParts: [{"label": {"en": "c) Time interval at 4 AU", "ro": "c) Intervalul de timp la 4 UA"}, "value": 217, "unit": "h", "tolerance": 0.03}, {"label": {"en": "d) Angular size of the coma", "ro": "d) Dimensiunea unghiulară a coamei"}, "value": 7.04, "unit": "''", "tolerance": 0.04}]
---

## Problem

(9 puncte)

Particulele de praf cometar se desprind de nucleu ca mai apoi să fie antrenate în mișcarea gazului cometar ajungând rapid la viteza inițială de ejecție, $v_0 = v_0(r)$. Valoarea acestei viteze depinde de distanța heliocentrică conform relației empirice Bobrovnikov – Delsemme:
$$v_0(r) \sim \frac{1}{\sqrt{r}}$$

După desprinderea de nucleu, asupra prafului cometar acționează presiunea radiației solare care limitează mărimea coamei în direcția Soarelui, accelerația imprimată fiind direct proporțională cu forța gravitațională exercitată de Soare,
$$a_{rad} = -\beta\frac{KM_\odot}{r^2}$$
unde $\beta$ este coeficientul de presiune solară, care depinde de proprietățile fizice ale particulelor de praf, $K$ – constanta atracției universale, $M_\odot$ – masa Soarelui și $r$ – distanța heliocentrică.

Vom considera o cometă care se apropie de Soare pentru care s-a determinat viteza inițială de ejecție ca fiind 580 m/s atunci când se afla la distanța heliocentrică de 1 UA.

a) (3 puncte) Determinați lungimea coamei cometei în direcția Soarelui în funcție de $r, v_0, \beta, K$ și $M_\odot$. Presupuneți neglijabilă variația distanței heliocentrice.

b) (1 punct) Lungimea coamei la periheliu va fi maximă sau minimă?

c) (2 puncte) Presupunând că nucleul a început să sublimeze la aproximativ 4 UA față de Soare, estimați intervalul de timp măsurat de la începerea ejecției necesar coamei să se extindă până la dimensiunea maximă permisă de presiunea radiației solare. Considerați $\beta = 1$ și dimensiunea nucleului neglijabilă.

d) (3 puncte) Determinați dimensiunea unghiulară a coamei văzută de pe Pământ imediat după ce cometa a început să sublineze și coama s-a extins la dimensiunea maximă, știind că se află la distanța geocentrică de $\Delta = 4{,}5$ UA.

Se dau: $K = 6{,}67\cdot 10^{-11}\ \text{N m}^2\text{kg}^{-2}$, $M_\odot = 2\cdot 10^{30}$ kg, $1\ \text{UA} = 1{,}5\cdot 10^{11}$ m.

## Solution

**a)** Neglijând variația distanței heliocentrice, decelerarea este uniformă: $v = v_0 + a_{rad}t = v_0 - \beta\dfrac{KM_\odot}{r^2}t$. La extremitatea coamei $v = 0$, de unde
$$t = \frac{r^2v_0}{\beta KM_\odot}.$$
Viteza medie, la decelerare uniformă, este $\bar v = v_0/2$, deci lungimea coamei este $L = \bar v t$:
$$L = \frac{r^2v_0^2}{2\beta KM_\odot}.$$

**b)** Ținând cont de dependența vitezei de ejecție de distanță, $v_0^2 \sim 1/r$:
$$L = \frac{r^2v_0^2(r)}{2\beta KM_\odot} \sim r^2\cdot\frac1r \Rightarrow L \sim r.$$
Lungimea coamei este direct proporțională cu distanța heliocentrică, deci va fi **minimă la periheliu**.

**c)** Viteza de ejecție la 4 UA, din relația Bobrovnikov – Delsemme:
$$v_0(4\ \text{UA}) = v_0(1\ \text{UA})\sqrt{\frac{1\ \text{UA}}{4\ \text{UA}}} = 290\ \text{m/s}.$$
Intervalul de timp: $t = \dfrac{r^2v_0}{\beta KM_\odot}$.

Cu $r = 4\ \text{UA} = 6\cdot 10^{11}$ m se obține
$$t = \frac{(6\cdot 10^{11})^2\cdot 290}{6{,}67\cdot 10^{-11}\cdot 2\cdot 10^{30}} \approx 7{,}8\cdot 10^5\ \text{s} \approx 9\ \text{zile} \ (\approx 217\ \text{h}).$$

**Notă:** Baremul înlocuiește $r = 1{,}5\cdot 10^{11}$ m, adică 1 UA în loc de 4 UA cât cere enunțul, și obține $13{,}6$ h. De aici provin și lungimea de $7000$ km și unghiul de $0{,}4''$ de la d).

**d)** Lungimea coamei: $L = \dfrac{v_0t}{2}$. Cu $t \approx 7{,}8\cdot 10^5$ s rezultă $L \approx 1{,}13\cdot 10^8$ m $\approx 1{,}13\cdot 10^5$ km (baremul: $7000$ km, cu $t = 13{,}6$ h).

Lungimea aparentă depinde de unghiul de fază $\phi$ (unghiul Soare–cometă–Pământ). Din triunghiul Soare–Pământ–cometă, cu distanța heliocentrică $r = 4$ UA, distanța geocentrică $\Delta = 4{,}5$ UA și Soare–Pământ $= 1$ UA, teorema cosinusului dă
$$\cos\phi = \frac{\Delta^2 + r^2 - r_{PS}^2}{2r\Delta} = \frac{4{,}5^2 + 4^2 - 1^2}{2\cdot 4{,}5\cdot 4} = 0{,}97916 \Rightarrow \phi = 11{,}7^\circ.$$
Lungimea aparentă este proiecția pe planul cerului, $L_{ap} = L\sin\phi$, iar dimensiunea unghiulară
$$\theta = \frac{L\sin\phi}{\Delta} = \frac{v_0t\sin\phi}{2\Delta}.$$
Numeric: $\theta = \dfrac{1{,}13\cdot 10^5\ \text{km}\cdot\sin 11{,}7^\circ}{4{,}5\cdot 1{,}5\cdot 10^8\ \text{km}}\cdot 206265'' \approx 7''$ (baremul, cu $L \approx 7000$ km: $0{,}4''$).
