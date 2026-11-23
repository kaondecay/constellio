---
id: ojaa-13-s-p-02
title: Parametrii conjuncției pentru Venus
contest: OJAA
year: 2013
round: Seniori
topics: [Celestial Mechanics, Planetary Astronomy]
difficulty: 4
answer: a) 6 iulie; b) 107.387.262 km; c) 23"
---

## Problem
Longitudinea ecliptică heliocentrică a planetei Venus era $260^\circ 40'$ la 1 ianuarie, iar a Pământului era $99^\circ 55'$. Se cunoaște că Venus are $a=0,72\text{ UA}$, iar Pământul are excentricitatea $e=0,0167$ și $a=149.600.000\text{ km}$. Să se determine:
a. ziua elongației maxime estice a lui Venus;
b. distanța dintre Venus și Pământ în acel moment;
c. diametrul său aparent știind că raza planetei este 6000 km.

## Solution
*   **a.** La 1 ianuarie, diferența de longitudine heliocentrică este $\Delta\lambda_1 = 260^\circ 40' - 99^\circ 55' = 160^\circ 45'$.
În momentul elongației maxime estice (triunghiul Soare-Venus-Pământ fiind dreptunghic în Venus), diferența unghiulară la Soare se determină din:
$$\cos(\Delta\lambda_2) = \frac{a_V}{a_E} = 0,72 \implies \Delta\lambda_2 = 43^\circ 56'$$.
Unghiul relativ de recuperat este:
$$\Delta\lambda_1 - \Delta\lambda_2 = 160^\circ 45' - 43^\circ 56' = 116^\circ 49'$$.
Perioada siderală a lui Venus este:
$$T_V = \sqrt{a_V^3} = \sqrt{0,72^3} = 0,61\text{ ani} = 223\text{ zile}$$.
Vitezele unghiulare zilnice sunt:
$$\omega_V = \frac{360^\circ}{223} = 1,613266^\circ/\text{zi}$$
$$\omega_\oplus = \frac{360^\circ}{365,25} = 0,9856^\circ/\text{zi}$$
Timpul până la elongație este:
$$\Delta t = \frac{\Delta\lambda_1 - \Delta\lambda_2}{\omega_V - \omega_\oplus} = \frac{116^\circ 49'}{0,6276^\circ/\text{zi}} = 186\text{ zile}$$.
Din 1 ianuarie adunând 186 de zile rezultă data de **6 iulie**.
*   **b.** La 6 iulie, Pământul se află aproape de afeliu, așadar distanța de la Soare la Pământ este:
$$d_E = a(1 + e) = 1(1 + 0,0167) = 1,0167\text{ UA}$$.
Distanța de la Pământ la Venus (folosind teorema lui Pitagora generalizată pe model) va fi $0,71783\text{ UA} = 107.387.262\text{ km}$.
*   **c.** Diametrul aparent (notat cu $\rho_{ap}$) se determină prin relația pentru unghiuri mici:
$$\tan\left(\frac{\rho_{ap}}{2}\right) = \frac{R}{d} = \frac{6000\text{ km}}{107.387.262\text{ km}}$$.
Calculând, obținem $\rho_{ap} = 23" $.



