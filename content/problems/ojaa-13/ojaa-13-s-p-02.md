---
id: ojaa-13-s-p-02
title: Parametrii conjuncției pentru Venus
contest: OJAA
year: 2013
round: Seniori
topics: [Celestial mechanics, Planetary science]
difficulty: 4
answer: a) 5 septembrie, după $\approx 247$ de zile (baremul: 6 iulie, 186 de zile); b) $\approx 1{,}056 \cdot 10^8$ km (baremul: 107.387.262 km); c) $\approx 23{,}4''$ (baremul: $23''$)
numericParts: [{"label": {"en": "a) Days from 1 January to the greatest eastern elongation", "ro": "a) Numărul de zile de la 1 ianuarie până la elongația maximă estică"}, "value": 247, "unit": "zile", "toleranceAbs": 3}, {"label": {"en": "b) Distance from Venus to the Earth at that moment", "ro": "b) Distanța dintre Venus și Pământ în acel moment"}, "value": 1.056e8, "unit": "km", "range": [1.035e8, 1.065e8]}, {"label": {"en": "c) Apparent diameter of Venus", "ro": "c) Diametrul aparent al planetei Venus"}, "value": 23.4, "unit": "''", "range": [23, 24]}]
---

## Problem
Longitudinea ecliptică heliocentrică a planetei Venus era $260^\circ 40'$ la 1 ianuarie, iar a Pământului era $99^\circ 55'$. Se cunoaște că Venus are $a=0,72\text{ UA}$, iar Pământul are excentricitatea $e=0,0167$ și $a=149.600.000\text{ km}$. Să se determine:
a. ziua elongației maxime estice a lui Venus;
b. distanța dintre Venus și Pământ în acel moment;
c. diametrul său aparent știind că raza planetei este 6000 km.

## Solution
*   **a.** La 1 ianuarie, Venus se află cu $260^\circ 40' - 99^\circ 55' = 160^\circ 45'$ înaintea Pământului în longitudine heliocentrică, adică cu $\Delta\lambda_1 = 360^\circ - 160^\circ 45' = 199^\circ 15'$ în urma lui.
În momentul elongației maxime estice, triunghiul Soare-Venus-Pământ este dreptunghic în Venus, iar Venus, care se mișcă mai repede, este încă în urma Pământului (urmează conjuncția inferioară). Diferența unghiulară la Soare se determină din:
$$\cos(\Delta\lambda_2) = \frac{a_V}{a_E} = 0,72 \implies \Delta\lambda_2 = 43^\circ 57'$$.
Unghiul relativ de recuperat este:
$$\Delta\lambda_1 - \Delta\lambda_2 = 199^\circ 15' - 43^\circ 57' = 155^\circ 18'$$.
Perioada siderală a lui Venus este:
$$T_V = \sqrt{a_V^3} = \sqrt{0,72^3} = 0,61\text{ ani} = 223\text{ zile}$$.
Vitezele unghiulare zilnice sunt:
$$\omega_V = \frac{360^\circ}{223} = 1,613266^\circ/\text{zi}$$
$$\omega_\oplus = \frac{360^\circ}{365,25} = 0,9856^\circ/\text{zi}$$
Timpul până la elongație este:
$$\Delta t = \frac{\Delta\lambda_1 - \Delta\lambda_2}{\omega_V - \omega_\oplus} = \frac{155^\circ 18'}{0,6276^\circ/\text{zi}} \approx 247\text{ de zile}$$.
Din 1 ianuarie adunând 247 de zile rezultă data de **5 septembrie**.
*   **b.** La 5 septembrie, la două luni după afeliu, distanța de la Soare la Pământ este (cu $e = 0,0167$ și periheliul la începutul lui ianuarie):
$$d_E \approx 1,008\text{ UA}$$.
Triunghiul fiind dreptunghic în Venus, distanța de la Pământ la Venus este:
$$d = \sqrt{d_E^2 - a_V^2} = \sqrt{1,008^2 - 0,72^2} \approx 0,706\text{ UA} \approx 1,056 \cdot 10^8\text{ km}$$.
(Cu orbita Pământului circulară, $d_E = 1\text{ UA}$, rezultă $1,038 \cdot 10^8\text{ km}$.)
*   **c.** Diametrul aparent (notat cu $\rho_{ap}$) se determină prin relația pentru unghiuri mici:
$$\tan\left(\frac{\rho_{ap}}{2}\right) = \frac{R}{d} = \frac{6000\text{ km}}{1,056 \cdot 10^8\text{ km}}$$.
Calculând, obținem $\rho_{ap} \approx 23,4''$.

**Notă:** baremul oficial dă 6 iulie (186 de zile), $107.387.262\text{ km}$ și $23''$. El scade $160^\circ 45' - 43^\circ 56' = 116^\circ 49'$, ca și cum Venus ar trebui să piardă teren față de Pământ; Venus este însă mai rapidă, iar diferența crește, deci după 186 de zile nu este la elongație maximă. Distanța din barem corespunde Pământului la afeliu ($1,0167\text{ UA}$), adică datei greșite. Căsuțele de răspuns verifică valorile recalculate.



