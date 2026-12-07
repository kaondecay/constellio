---
id: ojaa-16-j-p-01
title: Sateliți geostaționari
contest: OJAA
year: 2016
round: Juniori
topics: [Orbital Mechanics, Spherical Trigonometry]
difficulty: 3
answer: a) orbită fixă deasupra ecuatorului, b) 37676 km, c) 2647 sateliți, d) lat 81^\circ
---

## Problem

În munții Grohotiș, $45^\circ$ latitudine N și $26^\circ$ longitudine E, la 20 februarie 2016, într-o vizuină, Rilă Iepurilă și Rița Veverița se pregătesc să participe la OJAA.
a. Cei doi nu știu ce reprezintă un satelit geostaționar. Vă rugăm să le explicați voi prin ce se caracterizează un satelit geostaționar!
b. Cei doi... se uită la TV la o emisiune de știință transmisă prin intermediul unui satelit geostaționar. Te rugăm să îi ajuți să înțeleagă felul în care pot vedea emisiunea calculând distanța față de cei doi la care se găsește satelitul. Ei știu că Pământul este un corp sferic cu raza $R_p = 6378$ km și la televizor au aflat că înălțimea la care evoluează satelitul exact deasupra ecuatorului terestru este $h = 35786$ km.
c. Din cauza perturbațiilor în recepția și retransmisia emisiunilor, sateliții geostaționari trebuie plasați unul față de celălalt la o distanță de cel puțin 100 km. Calculează numărul maxim de sateliți geostaționari ce pot fi plasați deasupra ecuatorului terestru.
d. Prietenul celor doi, Ursul polar, se află la Polul Nord. Din păcate pentru el, nu poate să recepționeze emisiunea urmărită de cei doi. Ajută-l să poată vedea și el emisiunea, calculând latitudinea geografică la care, mergând de-a lungul meridianului pe care se află cei doi, ursul poate vedea emisiunea orientând antena spre orizont.

## Solution

**a.** Sateliții geostaționari sunt sateliți care mențin o poziție fixă deasupra unui punct de pe suprafața Pământului. Sunt plasați în planul ecuatorial și se rotesc cu aceeași viteză unghiulară ca Pământul, permițând forței centrifuge să echilibreze gravitația.

**b.** Din geometria problemei, formăm un triunghi cu centrul Pământului $O$, observatorul $G$ și proiecția lui $G$ pe planul ecuatorial, notată $M$.
Unghiul din $O$ este $45^\circ$, iar unghiul din $M$ este de $90^\circ$.
Distanța la centrul Pământului este $R_p = 6378$ km. Proiecția $MO = GO \cdot \cos 45^\circ \approx 4510$ km.
Distanța de la centrul Pământului la satelitul $A$ este $AO = 6378 + 35786 = 42164$ km.
Aplicând Teorema Cosinusului în triunghiul $AGO$:
$$ AG^2 = AO^2 + GO^2 - 2 \cdot AO \cdot GO \cdot \cos 45^\circ $$
Obținem distanța $AG \approx 37676$ km.

**c.** Lungimea orbitei sateliților geostaționari este $L = 2 \cdot \pi \cdot AO$.
Numărul maxim de sateliți se obține împărțind această circumferință la distanța minimă de separare:
$$ N_{max} = \frac{2 \cdot \pi \cdot 42164}{100} \approx 2647 \text{ sateliți} $$

**d.** Pentru a vedea satelitul orientând antena exact spre orizont, raza vizuală de la observatorul marginal $B$ la satelitul $A$ trebuie să fie tangentă la suprafața Pământului (astfel încât unghiul în $B$ să fie de $90^\circ$).
$$ \cos \widehat{O} = \frac{BO}{AO} = \frac{6378}{42164} \approx 0,1513 $$
Rezultă $\widehat{O} \approx 8^\circ 42'$.
Latitudinea geografică se calculează față de Ecuator, astfel că poziția maximă spre pol (complementul) este $90^\circ - 8^\circ 42' \approx 81^\circ$.
