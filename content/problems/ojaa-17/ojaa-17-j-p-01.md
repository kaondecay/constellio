---
id: ojaa-17-j-p-01
title: A venit vacanța - Observații astronomice
contest: OJAA
year: 2017
round: Juniori
topics: [Spherical astronomy, Celestial mechanics, Planetary science]
difficulty: 3
answer: a) da (20^\circ > 15^\circ), b) 111,2 km (Adrian), 83,7 km (Mircea), 78,7 km (altitudine), c) ora 12, 14^\circ 27' pe oră
numericParts: [{"label": {"en": "1.b Distance from Adrian", "ro": "1.b Distanța de la Adrian"}, "value": 111.2, "unit": "km", "tolerance": 0.02}, {"label": {"en": "1.b Distance from Mircea", "ro": "1.b Distanța de la Mircea"}, "value": 83.66, "unit": "km", "tolerance": 0.02}, {"label": {"en": "1.b Altitude of the fireball", "ro": "1.b Altitudinea globului de foc"}, "value": 78.6, "unit": "km", "tolerance": 0.02}, {"label": {"en": "1.c.b Motion of the Moon relative to the horizon in one hour, in decimal degrees", "ro": "1.c.b Deplasarea Lunii față de orizont într-o oră, în grade zecimale"}, "value": 14.45, "unit": "°", "toleranceAbs": 0.07}]
---

## Problem

1.a Adrian și Mircea pleacă în vacanță într-o excursie în Alpii Scandinaviei. Cabana lor se află într-o vale lată de 7,5 Km înconjurată de munți înalți de 2000 m. Adrian știe că la culminația superioară planeta Jupiter se va afla la $20^\circ$ deasupra orizontului sudic. Vor vedea cei doi planeta Jupiter peste crestele munților? Justifică răspunsul.

1.b Mircea pleacă la o altă cabană aflată pe același meridian cu Adrian, la distanța de 50 Km față de acesta. Noaptea, cei doi efectuează „Observații astronomice în dublă stație” și observă un asteroid cu magnitudinea -6. Adrian vede globul de foc la $45^\circ$ deasupra orizontului chiar pe direcția Sud. Marcel vede același obiect pe cer la $70^\circ$ deasupra orizontului tot pe direcția Sud. Aflați distanțele de la Adrian și respectiv de la Mircea până la „globul de foc” precum și altitudinea la care s-a produs fenomenul.

1.c Acasă, la București, colegul lor, Radu observă Luna.
a. La ce oră Timp Legal Român a răsărit Luna, dacă Radu a observat-o la Primul Pătrar.
b. Cu câte grade s-a deplasat Luna pe cer într-o oră?

## Solution

**1.a** Fie $O$ observatorul (situat la marginea văii, considerând lățimea ei ca distanță până la bază), $B$ vârful munților și $A$ baza munților.
Avem $OA = 7500\text{ m}$ și $AB = 2000\text{ m}$.
$$ \tan \widehat{O} = \frac{AB}{OA} = \frac{2000}{7500} \approx 0,2667 $$
Rezultă unghiul $\widehat{O} \approx 15^\circ$.
Cum culminația lui Jupiter este de $20^\circ$, planeta este vizibilă peste crestele munților ($20^\circ > 15^\circ$).

**1.b** Fie $A$ și $M$ pozițiile lui Adrian și Mircea (Marcel), iar $G$ globul de foc. 
Într-un sistem geometric plan:
$$ m(\widehat{AMG}) = 180^\circ - 70^\circ = 110^\circ $$
$$ m(\widehat{AGM}) = 180^\circ - (45^\circ + 110^\circ) = 25^\circ $$
Se aplică teorema sinusurilor în triunghiul $AGM$:
$$ \frac{AG}{\sin 110^\circ} = \frac{GM}{\sin 45^\circ} = \frac{AM}{\sin 25^\circ} = \frac{50\text{ Km}}{0,422} = 118,31\text{ Km} $$
Distanța de la Mircea: $GM = 118,31 \cdot \sin 45^\circ \approx 83,7\text{ Km}$.
Distanța de la Adrian: $AG = 118,31 \cdot \sin 110^\circ \approx 111,2\text{ Km}$.
Altitudinea (în triunghiul dreptunghic format de G cu orizontala lui M):
$$ GD = GM \cdot \sin 70^\circ = 83,7 \cdot 0,939 \approx 78,7\text{ Km} $$

**1.c** 
**a.** La primul pătrar (când elongația Lunii este de $90^\circ$ est), Luna răsare la mijlocul zilei, aproximativ ora 12:00.
**b.** Perioada siderală a Lunii este $27\text{ zile } 07\text{ h } 43\text{ m } 11\text{ s} \approx 27,3217\text{ zile}$.
Mișcarea proprie printre stele: $\frac{360^\circ}{27,3217} \approx 13,18^\circ$ în 24 de ore.
Într-o oră, deplasarea este $\frac{13,18^\circ}{24} \approx 33'$.
Cum sfera cerească execută mișcarea diurnă aparentă cu $15^\circ$ pe oră de la Est la Vest, Luna se deplasează pe cer (aparent) cu $15^\circ - 33' = 14^\circ 27'$ într-o oră de la Est spre Vest.

