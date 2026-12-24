---
id: onaa-24-s2-p-03
title: Soarele în viitorul îndepărtat
contest: ONAA
year: 2024
round: Seniori 2
topics: [Stellar physics, Planetary science]
difficulty: 4
answer: a) Mercur și Venus; b) $T \approx 1470$ K (Pământul); c) Uranus
numericParts: [{"label": {"en": "b) Mean surface temperature", "ro": "b) Temperatura medie la suprafață"}, "value": 1500, "unit": "K", "tolerance": 0.04}]
---

## Problem

(8 puncte)

Într-un viitor îndepărtat, Soarele se va transforma într-o gigantă roșie, atingând astfel dimensiunea maximă în decursul evoluției sale. Raza sa va fi de 256 ori mai mare decât în prezent iar luminozitatea va crește de 2730 ori, pe când masa se va micșora cu 33,2%. Se consideră că pierderea de masă a Soarelui în faza de gigantă roșie se produce lent iar orbitele planetelor sunt circulare. Se cunoaște luminozitatea Soarelui $L_0 = 3{,}846\cdot 10^{26}$ W și constanta Stefan-Boltzmann $\sigma = 5{,}67\cdot 10^{-8}$ W/m²K.

a) (3 puncte) Care dintre planetele Sistemului Solar vor fi „înghițite" de Soare?

b) (3 puncte) Determinați temperatura medie absolută la suprafața primei planete care nu va fi înghițită de Soare.

c) (2 puncte) Care dintre planete se vor afla în zona de habitabilitate? Se neglijează efectul de seră.

Puteți folosi datele din tabelul de mai jos.

| Planeta | Semiaxa mare (UA) | Albedoul |
| ------- | ----------------- | -------- |
| Mercur  | 0,386             | 0,12     |
| Venus   | 0,724             | 0,59     |
| Pământ  | 1,00              | 0,31     |
| Marte   | 1,52              | 0,15     |
| Jupiter | 5,20              | 0,44     |
| Saturn  | 9,58              | 0,46     |
| Uranus  | 19,2              | 0,56     |
| Neptun  | 30,1              | 0,51     |

## Solution

**a)** Masa Soarelui se modifică lent, deci orbitele planetelor rămân circulare. Legea a III-a a lui Kepler: $\dfrac{a_0^3}{T_0^2M_0} = \dfrac{a^3}{T^2M}$. Se conservă și momentul cinetic: $a_0v_0 = av$, adică $\dfrac{a_0^2}{T_0} = \dfrac{a^2}{T}$. Din cele două relații rezultă
$$M_0a_0 = Ma.$$
Noua masă este $M = 0{,}668\,M_0$ (barem: scris $0{,}688M_0$, dar factorul 1,497 de mai jos corespunde lui $0{,}668$), deci razele orbitelor tuturor planetelor care nu vor fi înghițite cresc de $M_0/M = 1{,}497$ ori.

Noua rază a Soarelui este de $\approx 1{,}20$ UA, deci Soarele va înghiți planetele aflate inițial la o distanță mai mică de $1{,}20/1{,}497 = 0{,}80$ UA: **Mercur și Venus**.

**b)** Echilibru termic: fluxul absorbit este egal cu cel radiat,
$$\frac{L(1-A)\,\pi r^2}{4\pi a^2} = 4\pi r^2\sigma T^4 \quad\Rightarrow\quad T = \sqrt[4]{\frac{L(1-A)}{16\pi\sigma a^2}} = \frac12\sqrt{\frac{M}{M_0a_0}}\;\sqrt[4]{\frac{L(1-A)}{\pi\sigma}},$$
unde $L = 2730\,L_0$ și s-a folosit $a = M_0a_0/M$. Prima planetă rămasă este Pământul; pentru el se obține temperatura de echilibru termic $T \approx 1470$ K (valoarea din barem).

**Notă:** recalculat cu datele din enunț și $1\ \text{UA} = 1{,}496\cdot 10^{11}$ m, rezultă $T \approx 1500$ K. Caseta de răspuns acceptă ambele valori.

**c)** Distanța față de Soare a unei zone cu temperatura $T$ este
$$a = \frac{1}{4T^2}\sqrt{\frac{L(1-A)}{\pi\sigma}}, \qquad a_0 = \frac{1}{4T^2}\sqrt{\frac{L(1-A)}{\pi\sigma}}\,\frac{M}{M_0}.$$
Zona de habitabilitate este regiunea în care temperatura permite apa lichidă, $273\ \text{K} < T < 373\ \text{K}$. Marginile ei, în funcție de albedo:
- marginea interioară ($T = 373$ K): $a = 29{,}30\sqrt{1-A}$ UA, adică în raport cu orbita inițială $a_0 = 19{,}53\sqrt{1-A}$ UA;
- marginea exterioară ($T = 273$ K): $a = 54{,}56\sqrt{1-A}$ UA, adică $a_0 = 36{,}45\sqrt{1-A}$ UA.

(În barem indicii „1" și „2" sunt asociați invers temperaturilor $T_1 = 273$ K, $T_2 = 373$ K; valorile numerice corespund asocierii de mai sus.)

Comparând cu tabelul dat, doar **Uranus** ($a_0 = 19{,}2$ UA, $A = 0{,}56$: interval $12{,}9 - 24{,}2$ UA) se află în zona de habitabilitate.
