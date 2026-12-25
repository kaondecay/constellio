---
id: ojaa-16-j-p-02
title: Eclipsa de superlună
contest: OJAA
year: 2016
round: Juniori
topics: [Celestial mechanics]
difficulty: 3
answer: a) 1386036 km, b) refracția atmosferei, c) 12227,76 km, d) sensul de mișcare Vest-Est al Lunii
numericParts: [{"label": {"en": "a) Length of the Earth's umbral cone", "ro": "a) Lungimea conului de umbră al Pământului"}, "value": 1386037, "unit": "km", "tolerance": 0.005}, {"label": {"en": "c) Path travelled by the Moon", "ro": "c) Lungimea drumului parcurs de Lună"}, "value": 12228, "unit": "km", "tolerance": 0.01}]
---

## Problem

Pe data de 28 septembrie 2015 a avut loc o eclipsă totală de superlună. Explicați de unde provine această denumire a eclipsei.
a. La ora 5h 47 min 24s (ora de vară) a reprezentat momentul maximului eclipsei, în acel moment distanța Pământ - Soare fiind $D = 149.921.907$ km. Calculați lungimea conului de umbră al Pământului considerat un corp sferic cu raza $r = 6378$ km și știind că raza Soarelui este $R_S = 6,9626 \cdot 10^5$ km. (Ajustare unități cf. contextului astronomic).
b. Care este motivul pentru care în timpul trecerii prin conul de umbră, Luna rămâne vizibilă și are o culoare roșiatică?
c. Durata tranzitului prin umbră a fost de 3h 19,8 min, viteza lunii pe orbită $1,02$ km/s, calculați: Lungimea drumului parcurs de Lună în acest interval de timp; Cu câte grade s-a deplasat Luna pe bolta cerească în timpul tranzitului prin umbră.
d. De ce toate eclipsele de Lună, vizibile din emisfera nordică încep din partea estică a Lunii?

## Solution

Denumirea de „superlună” este atribuită atunci când distanța Pământ-Lună este minimă (la perigeu) și este în faza de Lună plină, apărând aparent cu până la 14% mai mare pe cer.

**a.** Lungimea conului de umbră $h$ se deduce prin asemănarea triunghiurilor descrise de razele solare și razele corpurilor:
$$ \frac{h}{D} = \frac{r}{R_S - r} \implies h = \frac{D \cdot r}{R_S - r} $$
Folosind datele problemei, lungimea conului este de aproximativ $1.386.036$ km.

**b.** Vizibilitatea și culoarea roșiatică sunt datorate fenomenului de refracție suferit de lumină la trecerea prin atmosfera terestră, care dispersează razele albastre și concentrează razele roșii spre interiorul conului de umbră.

**c.** Lungimea traseului pe orbită este produsul dintre viteză și timpul de tranzit (convertit în secunde):
$$ L = v \cdot t = 1,02 \text{ km/s} \cdot (3 \cdot 3600 + 19,8 \cdot 60)\text{ s} \approx 12227,76 \text{ km} $$

**Notă:** întrebarea „cu câte grade s-a deplasat Luna” nu are căsuță de răspuns: baremul nu dă niciun rezultat, iar enunțul nu dă distanța Pământ-Lună. Cu viteza unghiulară medie a Lunii ($360^\circ$ în 27,32 zile) rezultă circa $1,83^\circ$; cu distanța de la perigeu, circa $356.900$ km, rezultă circa $1,96^\circ$.

**d.** Pământul se rotește în jurul Soarelui de la Vest la Est, la fel cum Luna se rotește în jurul Pământului (sens direct trigonometric). Din această cauză (dinamica relativă fiindcă viteza unghiulară proprie a Lunii este mai mare decât deplasarea umbrei), umbra Pământului va întâlni Luna inițial pe latura ei estică.
