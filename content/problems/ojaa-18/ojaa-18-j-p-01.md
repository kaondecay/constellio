---
id: ojaa-18-j-p-01
title: Pe drumuri de munte...
contest: OJAA
year: 2018
round: Juniori
topics: [Spherical astronomy, Coordinates, Time]
difficulty: 3
answer: a) 221,5 km (baremul dă 231 km, cu o eroare de calcul), b) Lună în creștere (drum luminat), c) ora 12
numericParts: [{"label": {"en": "a) Distance along the $45^\\circ$ parallel", "ro": "a) Distanța de-a lungul paralelei de $45^\\circ$"}, "value": 221.5, "unit": "km", "tolerance": 0.03}]
---

## Problem

În munții Grohotiș (latitudine $45^\circ 28' 29''$ N și longitudine $25^\circ 45' 13''$ E) locuiește Rița Veverița. Prietenul ei Moș Martin locuiește într-o pădure de lângă Tismana (latitudine $45^\circ 03' 02''$ N și longitudine $22^\circ 56' 56''$ E).
a. Moș Martin intenționează să îi facă o vizită Riței. Pentru aceasta dorește să afle ce distanță are de parcurs dacă se va deplasa de-a lungul paralelei $45^\circ$. Te rugăm să explici cum se poate calcula distanta și care este valoarea ei. Vei considera Pământul sferic, $R_P = 6400\text{ Km}$.
b. În luna lui „Brumar” 2017, într-o noapte fără Lună, Moș Martin privea cerul observând ploaia de „stele căzătoare”. Era fascinat de faptul că prelungind imaginar traiectoria pe cer a fiecărei „stele căzătoare” acestea plecau toate din zona constelației Leu. Folosind această informație, te rugăm să ne spui dacă în seara zilei de 24 decembrie 2017, ora 22:00 (Timp legal român) când Moș Martin a ajuns la prietena lui, a avut drumul luminat de Lună?
c. Ajuns la destinație, la data și ora de la punctul precedent, Moș Martin îl sună pe prietenul său Ursul Polar a cărui locuință se află pe țărmul golfului Amundsen – latitudine $70^\circ$ N și longitudine $120^\circ$ V. Ce oră este la reședința Ursului Polar la momentul apelului telefonic.

## Solution

**a.** Raza paralelei de $45^\circ$ se determină din triunghiul dreptunghic format cu raza Pământului: $r = R_P \cos 45^\circ$.
Lungimea arcului de cerc pe această paralelă se obține cu formula: $l_{AB} = \frac{\pi r n}{180^\circ}$.
Diferența de longitudine (în grade) este $n = 25^\circ 45' 13'' - 22^\circ 56' 56'' = 2^\circ 48' 17'' = 10097''$.
Calculând, $r = 6400 \cdot \cos 45^\circ \approx 4525\text{ km}$, iar distanța este $l_{AB} \approx 221,5\text{ km}$.

**Notă:** baremul oficial indică $231\text{ km}$, dar formula și datele lui dau $\approx 221\text{ km}$. Caseta de răspuns verifică valoarea recalculată.

**b.** Stelele căzătoare descrise, care par să provină din constelația Leu, sunt Leonidele. Acestea au avut un maximum de activitate în noaptea de 18 noiembrie 2017, moment în care pe cer a fost Lună Nouă (conform datelor din problemă, o „noapte fără Lună”).
Știind că perioada sinodică este de aproximativ 29,5 zile, următoarea Lună Nouă va cădea pe data de 18 decembrie 2017. Astfel, în seara de 24 decembrie 2017, Luna se va afla în faza de creștere. În concluzie, Moș Martin a avut drumul luminat.

**c.** Ora legală în România (fusul 2) este 22:00.
Timpul Universal (UTC) se obține scăzând 2 ore: $22 - 2 = 20:00$.
Pentru longitudinea de $120^\circ$ V, determinăm decalajul orar: $120 / 15 = 8$ (deoarece fiecare fus orar acoperă $15^\circ$). Fiind vestic, este cu 8 ore în urma Timpului Universal.
Ora la reședința Ursului Polar este $20 - 8 = 12$, deci ora 12:00.
