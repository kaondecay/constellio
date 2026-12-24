---
id: onaa-17-s-p-01
title: Marte, Deimos și Phobos
contest: ONAA
year: 2017
round: Seniori
topics: [Celestial mechanics, Planetary science]
difficulty: 4
answer: a) $\Delta t \approx 5\cdot10^7$ ani; b) $\pm52{,}4^\circ$ (opoziție), $\pm48{,}7^\circ$ (conjuncție); c) $23{,}5^\circ$, $\Delta t \approx 1{,}90$ h (baremul: $1{,}86$ h); d) $v_{PS}\approx26{,}3$ km/s, $v_{DS}\approx25{,}5$ km/s $< 34{,}0$ km/s
numericParts: [{"label": {"en": "a) Time $\\Delta t$ until the ring can form", "ro": "a) Timpul $\\Delta t$ după care s-ar putea forma inelul"}, "value": 4.99e7, "unit": "ani", "range": [4.5e7, 5.1e7]}, {"label": {"en": "b) Deimos at opposition: angle between the radius vectors of Phobos and Deimos", "ro": "b) Deimos la opoziție: unghiul dintre razele vectoare ale lui Phobos și Deimos"}, "value": 52.1, "unit": "°", "toleranceAbs": 0.6, "acceptAbs": true}, {"label": {"en": "b) Deimos at conjunction: angle between the radius vectors of Phobos and Deimos", "ro": "b) Deimos la conjuncție: unghiul dintre razele vectoare ale lui Phobos și Deimos"}, "value": 48.2, "unit": "°", "toleranceAbs": 0.7, "acceptAbs": true}, {"label": {"en": "c) 1) Maximum angular separation Mars–Phobos seen from Deimos", "ro": "c) 1) Deschiderea unghiulară maximă Marte–Phobos, văzută de pe Deimos"}, "value": 23.52, "unit": "°", "toleranceAbs": 0.3}, {"label": {"en": "c) 2) Time from opposition to quadrature", "ro": "c) 2) Timpul dintre opoziție și cvadratură"}, "value": 1.9, "unit": "h", "toleranceAbs": 0.05}, {"label": {"en": "d) Speed needed to leave the Solar System", "ro": "d) Viteza necesară pentru a părăsi Sistemul Solar"}, "value": 34.1, "unit": "km/s", "tolerance": 0.01}, {"label": {"en": "d) Maximum speed of Phobos relative to the Sun", "ro": "d) Viteza maximă a lui Phobos față de Soare"}, "value": 26.27, "unit": "km/s", "tolerance": 0.01}, {"label": {"en": "d) Maximum speed of Deimos relative to the Sun", "ro": "d) Viteza maximă a lui Deimos față de Soare"}, "value": 25.5, "unit": "km/s", "tolerance": 0.01}]
---

## Problem

(10 puncte)

Din analiza evoluției satelitului Phobos al planetei Marte rezultă că în viitor ar putea să dispară. S-a constatat că raza orbitei (considerată circulară) a lui Phobos în jurul planetei Marte scade cu aproximativ $1{,}8$ m/secol. Acest lucru poate duce la un moment dat fie la ciocnirea satelitului de planeta Marte, fie la ruperea satelitului datorită forțelor mareice și formarea din materia acestuia a unui inel ce orbitează în jurul planetei Marte.

a) Calculează după cât timp $\Delta t$ ar fi posibilă formarea inelului din substanța satelitului Phobos în jurul planetei. Se cunoaște raza planetei Marte $R_M = 3393$ km, raportul dintre densitatea planetei și a satelitului se presupune $(\rho_M/\rho_P)^{1/3} = 2$.

b) Care ar fi trebuit să fie orientarea razei vectoare a lui Phobos față de direcția după care sunt aliniate Soarele, Marte și Deimos, pentru a avea același modul al vitezei relative față de Soare ca și Deimos, în următoarele două situații: când se află în opoziție și, respectiv, în conjuncție față de Marte. Se consideră că traiectoriile sateliților sunt sferice. Se cunosc: $T_{Phobos} = T_P = 7$ h $40$ min; $T_{Deimos} = T_D = 30$ h; $d_{Deimos\text{-}Marte} = d_{DM} = 23500$ km; $d_{Phobos\text{-}Marte} = d_{PM} = 9380$ km; $v_{Marte\text{-}Soare} = v_{MS} = 24{,}13$ km/s.

c) Pe sateliții Deimos și Phobos se plasează aparatură ce permite observarea astronomică. Se presupun cunoscute distanțele dintre centrele sateliților și centrul planetei Marte $d_{PM} = 9380$ km, respectiv $d_{DM} = 23500$ km. Să se determine: 1) deschiderea unghiulară maximă dintre centrul planetei Marte și Phobos, măsurată de pe Deimos; 2) intervalul de timp dintre opoziția și cvadratura lui Deimos măsurată de pe Phobos, dacă se cunosc $T_P = 7$ h $40$ min și $T_D = 30$ h.

d) Presupunem că orbita lui Marte și a sateliților lui sunt circulare. Dacă Marte ar dispărea brusc, ce viteze ar trebui să aibă sateliții lui pentru a părăsi Sistemul Solar? Calculați vitezele sateliților în situația în care au valorile maxime față de Soare. Care ar fi soarta celor doi sateliți?

Se știe că: $(KM_{Sun}/d_{Mars\text{-}Sun})^{1/2} = 24{,}13$ km/s.

## Solution

**a)** Phobos se rupe când forța mareică ce acționează asupra unui corp de masă $m$ de pe suprafața sa egalează atracția gravitațională a satelitului. Forța mareică (cu $R_P \ll d_{PM}$) este

$$F_m = K\frac{mM_M}{(d_{PM}-R_P)^2} - K\frac{mM_M}{d_{PM}^2} \approx 2K\frac{mM_M R_P}{d_{PM}^3},\qquad F_{PC} = K\frac{mM_P}{R_P^2}.$$

Din $F_m = F_{PC}$ și $M = \rho\,\dfrac{4\pi R^3}{3}$ rezultă

$$d_{PM}^3 = \frac{2\rho_M R_M^3}{\rho_P},\qquad d_{PM} = \sqrt[3]{2}\,R_M\sqrt[3]{\frac{\rho_M}{\rho_P}} = 1{,}25\cdot 3393\cdot 2 \approx 8482{,}5\ \text{km}.$$

Raza orbitei scade cu $1{,}8$ m/secol $= 18\cdot10^{-6}$ km/an, deci

$$\Delta t = \frac{9380 - 8482{,}5}{18\cdot10^{-6}}\ \text{ani} \approx 49{,}86\cdot10^{6}\ \text{ani} \approx 50\cdot10^{6}\ \text{ani}.$$

**b)** Vitezele liniare în jurul lui Marte:

$$v_{DM} = \frac{2\pi}{T_D}d_{DM} \approx 1{,}366\ \tfrac{\text{km}}{\text{s}},\qquad v_{PM} = \frac{2\pi}{T_P}d_{PM} \approx 2{,}136\ \tfrac{\text{km}}{\text{s}}.$$

*Opoziție:* viteza lui Deimos față de Soare este $v_R = v_{MS} + v_{DM}$. Pentru Phobos, cu unghiul $\alpha$ dintre $\vec v_{PM}$ și $\vec v_{MS}$, $v_R^2 = v_{PM}^2 + v_{MS}^2 + 2v_{PM}v_{MS}\cos\alpha$, deci

$$\cos\alpha = \frac{(v_{DM}+v_{MS})^2 - v_{PM}^2 - v_{MS}^2}{2v_{PM}v_{MS}} \approx 0{,}6124,\qquad \alpha \approx \pm 52{,}41^\circ$$

(două puncte simetrice față de axă).

*Conjuncție:* $v_R' = v_{MS} - v_{DM}$, iar

$$\cos\alpha' = \frac{(v_{MS}-v_{DM})^2 - v_{PM}^2 - v_{MS}^2}{2v_{PM}v_{MS}} \approx -0{,}66,\qquad \alpha' \approx 131{,}29^\circ,\quad \beta' = 180^\circ - \alpha' \approx \pm 48{,}71^\circ.$$

**c)** 1) Deschiderea unghiulară maximă se obține când vizarea de pe Deimos este tangentă la orbita lui Phobos: $\sin\alpha = d_{PM}/d_{DM} = 9380/23500 = 0{,}399$, deci $\alpha \approx 23{,}52^\circ$.

2) De pe Phobos, Deimos este în opoziție când cei doi sateliți sunt pe aceeași rază și în cvadratură când unghiul dintre razele lor este $\Delta\alpha$ cu $\cos\Delta\alpha = d_{PM}/d_{DM} = 0{,}399$, adică $\Delta\alpha \approx 66{,}48^\circ \approx 1{,}16$ rad. Din
$\Delta\alpha = (\omega_P - \omega_D)\Delta t = 2\pi\left(\dfrac{1}{T_P} - \dfrac{1}{T_D}\right)\Delta t$ cu $T_P = 25200 + 2400 = 27600$ s și $T_D = 108000$ s:

$$\Delta t \approx 6{,}85\cdot10^{3}\ \text{s} \approx 1{,}90\ \text{h}.$$

**Notă:** Baremul ia $66{,}48^\circ \approx 1{,}15$ rad și obține $1{,}86$ h; conversia corectă este $1{,}160$ rad, deci $\Delta t \approx 6846$ s $\approx 1{,}90$ h.

**d)** Viteza de evadare din Sistemul Solar la distanța lui Marte este $v_{ev} = \sqrt{2KM_{Sun}/d_{MS}} = \sqrt2\,v_{MS} \approx 34{,}02$ km/s (sateliții sunt aproximativ la distanța Marte–Soare). Vitezele față de Soare sunt maxime în opoziție:

$$v_{PS} = v_{MS} + v_{PM} \approx 26{,}26\ \tfrac{\text{km}}{\text{s}},\qquad v_{DS} = v_{MS} + v_{DM} \approx 25{,}49\ \tfrac{\text{km}}{\text{s}}.$$

Deoarece $v_{DS} < v_{PS} < v_{ev}$, nici unul dintre sateliți nu poate părăsi Sistemul Solar: rămân pe orbite în jurul Soarelui.
