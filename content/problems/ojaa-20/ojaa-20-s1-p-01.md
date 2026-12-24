---
id: ojaa-20-s1-p-01
title: Scăderea luminozității stelei Betelgeuse
contest: OJAA
year: 2020
round: Seniori 1
topics: [Photometry, Stellar physics, Radiation]
difficulty: 3
answer: a) 56,8%, b) 22,7% (baremul dă 18%, cu raportul razelor inversat), c) 6,37 ani, d) 4,4 km
numericParts: [{"label": {"en": "a) Decrease in luminosity", "ro": "a) Scăderea luminozității"}, "value": 56.8, "unit": "%", "toleranceAbs": 0.5}, {"label": {"en": "b) Decrease in temperature", "ro": "b) Scăderea temperaturii"}, "value": 22.7, "unit": "%", "toleranceAbs": 0.7}, {"label": {"en": "c) Time visible to the naked eye (limit $6^\\text{m}$)", "ro": "c) Cât timp este vizibilă cu ochiul liber (limita $6^\\text{m}$)"}, "value": 6.37, "unit": "ani", "tolerance": 0.03}, {"label": {"en": "d) Radius of the black hole", "ro": "d) Raza găurii negre"}, "value": 4.42, "unit": "km", "tolerance": 0.05}]
---

## Problem

Măsurători recente arată faptul că steaua Betelgeuse a început să își piardă din strălucire. Ecuația care descrie cel mai bine creșterea magnitudinii în timp conform graficului (curba de lumină în intervalul 24 oct. 2019 – 20 ian. 2020) este:
$$ m = 0,01035\text{ t/zile} - 607.69 $$
unde $t \in [58780\text{ MJD}, 58868\text{ MJD}]$.

![Curba de lumină a stelei Betelgeuse: magnitudinea aparentă în funcție de ziua iuliană modificată](/problems/ojaa-20-s1-p-01-betelgeuse.png)

a) Cu câte procente a scăzut luminozitatea lui Betelgeuse?
b) Presupunând că raza lui Betelgeuse a crescut cu 10% în acest interval, cu câte procente a scăzut temperatura?
c) Se estimează că atunci când Betelgeuse va exploda într-o supernovă de tip II-P, aceasta se va vedea la fel de strălucitoare ca Luna Plină ($m=-12,6$). Pentru cât timp va fi vizibilă cu ochiul liber știind că magnitudinea pentru astfel de supernove crește cu o rată de $0,008^\text{m}/\text{zi}$ după ce își ating maximul de strălucire?
d) În urma colapsului gravitațional, Betelgeuse ar putea lăsa în urma ei o gaură neagră cu masa de 1,5 mase solare. Ce rază va avea această gaură neagră? Se știe că $1M_\odot = 1,99 \cdot 10^{30}\text{ kg}$.

## Solution

**a)** Folosind ecuația de magnitudine, determinăm magnitudinea aparentă inițială ($t = 58780\text{ MJD}$) și cea finală ($t = 58868\text{ MJD}$):
$$ m_i = 0,01035 \cdot 58780 - 607,69 = 0,683 $$
$$ m_f = 0,01035 \cdot 58868 - 607,69 = 1,594 $$
Distanța la stea este constantă, așadar $m_i - m_f = M_i - M_f$.
Calculăm raportul luminozităților din legea lui Pogson:
$$ \frac{L_f}{L_i} = 10^{-0,4(m_f - m_i)} = 10^{-0,4(1,594 - 0,683)} = 10^{-0,4(0,911)} = 0,432 $$
Scăderea procentuală a luminozității este:
$$ \Delta L = L_i - L_f = 0,568 L_i \implies \frac{\Delta L}{L_i} = 56,8\% $$

**b)** Aplicăm legea Stefan-Boltzmann pentru cele două momente de timp:
$$ L_i = 4\pi R_i^2 \sigma T_i^4 \quad \text{și} \quad L_f = 4\pi R_f^2 \sigma T_f^4 $$
Obținem ecuația raportului:
$$ \frac{L_i}{L_f} = \frac{R_i^2 T_i^4}{R_f^2 T_f^4} \implies \frac{T_f}{T_i} = \sqrt[4]{\frac{L_f R_i^2}{L_i R_f^2}} $$
Știind că $R_f = 1,1 R_i$ (creștere cu 10%), raportul $\frac{T_f}{T_i}$ devine $\sqrt[4]{\frac{0,432}{1,21}} \approx 0,773$.
Scăderea de temperatură față de cea inițială este de:
$$ \frac{\Delta T}{T_i} = 1 - 0,773 \approx 22,7\% $$

**Notă:** baremul oficial indică $18\%$: el inversează raportul razelor și obține $T_i / T_f \approx 1,18$ în loc de $1,29$. Căsuța de răspuns verifică valoarea recalculată.

**c)** Limita de vizibilitate a ochilui liber este magnitudinea $m_{lim} = 6^\text{m}$. Intervalul de timp $\Delta t$ în care steaua scade în strălucire de la $m_{max} = -12,6^\text{m}$ până la $6^\text{m}$ este:
$$ \Delta t = \frac{6^\text{m} - (-12,6^\text{m})}{0,008^\text{m}/\text{zi}} = \frac{18,6}{0,008}\text{ zile} $$
$$ \Delta t = 2325\text{ zile} \approx 6,37\text{ ani} $$

**d)** Raza (Schwarzschild) a unei găuri negre de masă $M$ este dată de relația:
$$ R = \frac{2KM}{c^2} $$
Înlocuim masa $M = 1,5 M_\odot$:
$$ R = \frac{2 \cdot 6,67 \cdot 10^{-11} \cdot 1,5 \cdot 1,99 \cdot 10^{30}}{(3 \cdot 10^8)^2} \approx 4,4\text{ km} $$
