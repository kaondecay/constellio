---
id: ojaa-26-j-p-02
title: Triunghi de corpuri care se rotesc în spațiul cosmic
contest: OJAA
year: 2026
round: Juniori
topics: [Celestial Mechanics, Orbital Dynamics, Law of Gravitation]
difficulty: 4
answer: M \approx 1.79 \cdot 10^4 \text{ kg}
---

## Problem

Trei corpuri identice de masă $M$ sunt plasate în spațiul cosmic, fixate în vârfurile unui triunghi echilateral de latură $l = 6 \cdot 10^{-7} R_P$, unde $R_P$ este raza Pământului. Datorită atracției universale dintre corpuri, acestea evoluează pe o orbită circulară circumscrisă triunghiului echilateral, cu o perioadă de 3 ori mai mică decât perioada unui satelit staționar al Pământului care orbitează la înălțimea $H = 5 R_P$ față de suprafața Pământului. Calculați masa $M$ a unui corp. Se cunoaște masa Pământului $M_P = 5,97 \cdot 10^{24}$ kg.

## Solution

Fiecare corp masează celelalte două corpuri din vârfurile triunghiului echilateral. Forța gravitațională rezultantă asupra unuia dintre ele este orientată spre centrul de masă (centrul cercului circumscris).
Forța dintre două corpuri este $F_g = \frac{G M^2}{l^2}$.
Suma vectorială a celor două forțe (unghi de $60^\circ$ între ele) dă forța rezultantă centripetă $F_c$:
$$ F_c = 2 F_g \cos(30^\circ) = 2 \frac{G M^2}{l^2} \frac{\sqrt{3}}{2} = \sqrt{3} \frac{G M^2}{l^2} $$
Această forță imprimă mișcarea circulară pe o rază $r$ egală cu raza cercului circumscris: $r = \frac{l}{\sqrt{3}}$.
Ecuația fundamentală a mișcării circulare este:
$$ F_c = M \omega_{sys}^2 r = M \left(\frac{2\pi}{T_{sys}}\right)^2 \frac{l}{\sqrt{3}} $$
Egalând cele două expresii pentru $F_c$, obținem masa:
$$ \sqrt{3} \frac{G M^2}{l^2} = M \frac{4\pi^2}{T_{sys}^2} \frac{l}{\sqrt{3}} \implies M = \frac{4\pi^2 l^3}{3 G T_{sys}^2} $$

Apoi, evaluăm perioada $T_{sat}$ a satelitului terestru orbitând la înălțimea $H = 5R_P$ (raza orbitei $a = R_P + 5R_P = 6R_P$).
Conform legii a III-a a lui Kepler pentru satelit:
$$ T_{sat}^2 = \frac{4\pi^2 (6R_P)^3}{G M_P} = \frac{4\pi^2 \cdot 216 R_P^3}{G M_P} $$
Se știe că perioada sistemului de corpuri este $T_{sys} = \frac{T_{sat}}{3}$, de unde:
$$ T_{sys}^2 = \frac{T_{sat}^2}{9} = \frac{4\pi^2 \cdot 24 R_P^3}{G M_P} $$
Introducem expresia lui $T_{sys}^2$ în relația pentru masa $M$:
$$ M = \frac{4\pi^2 l^3}{3 G} \cdot \frac{G M_P}{4\pi^2 \cdot 24 R_P^3} = \frac{M_P}{72} \left(\frac{l}{R_P}\right)^3 $$
Înlocuim valorile date: $l / R_P = 6 \cdot 10^{-7}$ și $M_P = 5,97 \cdot 10^{24}$ kg:
$$ M = \frac{5,97 \cdot 10^{24}}{72} (6 \cdot 10^{-7})^3 = \frac{5,97 \cdot 10^{24}}{72} \cdot 216 \cdot 10^{-21} = 3 \cdot 10^{-21} \cdot 5,97 \cdot 10^{24} $$
$$ M = 17,91 \cdot 10^3 \text{ kg} = 17910 \text{ kg} $$
