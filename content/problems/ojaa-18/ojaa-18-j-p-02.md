---
id: ojaa-18-j-p-02
title: Dispută telefonică (Eclipse)
contest: OJAA
year: 2018
round: Juniori
topics: [Celestial mechanics]
difficulty: 3
answer: a) deplasare de la V spre E, uneori invers, b) max 7 eclipse pe an, c) r = 0,726 R_P, d) A = 15386 km^2
numericParts: [{"label": "2.c $r / R_P$", "value": 0.726, "tolerance": 0.02}, {"label": {"en": "2.d Area of the shadow", "ro": "2.d Aria umbrei"}, "value": 15468, "unit": "\\text{km}^2", "tolerance": 0.03}]
---

## Problem

Moș Martin și Ursul Polar se angajează într-o dispută legată de eclipsele de Soare. Iată întrebările la care te rugăm să răspunzi:
2.a Unul dintre cei doi urși susține că totdeauna, în timpul eclipsei de Soare umbra lunii se va deplasa de la Vest către Est. Explică de ce! Este posibil ca în timpul unei eclipse de Soare umbra să se deplaseze invers, de la Est către Vest? Unde și când ar fi posibil acest lucru?
2.b Ursul Polar susține că nu este posibil ca într-un an civil să se producă 8 eclipse de Soare. Explicați de ce Ursul Polar are dreptate.
2.c Se cunosc: raza Pământului $R_P$, raza Soarelui $R_S=109 \cdot R_P$, distanța dintre cele două corpuri cerești $d_{PS}=23680 \cdot R_P$, distanța dintre Lună și Pământ $d_{PL}=60 \cdot R_P$. Calculează raza $r$ a secțiunii normale a conului de umbră al Pământului la distanța $d_{PL}$ de Pământ.
2.d Calculează ce suprafață măsurată în kilometri pătrați acoperă umbra Lunii în timpul unei eclipse totale de Soare, pe suprafața Pământului considerat plat. Se cunosc: distanța Pământ-Soare $d_{PS}=15 \cdot 10^7\text{ km}$, distanța Lună-Pământ $d_{PL}=36 \cdot 10^4\text{ km}$, diametrul Soarelui $a=14 \cdot 10^5\text{ km}$, diametrul Lunii $b=35 \cdot 10^2\text{ km}$.

## Solution

**2.a** Umbra se deplasează în timpul eclipsei de la vest către est din cauza vitezelor diferite pe care le au pe bolta cerească Soarele și Luna, deși ambele se deplasează de-a lungul eclipticii de la Est la Vest datorită rotației Pământului. Întrucât mișcarea orbitală a Lunii este mai lentă pe cer (din perspectiva mișcării diurne), ea „rămâne în urma” Soarelui, așadar umbra se va deplasa spre Est pe suprafața Pământului.
Dacă eclipsa este observată la Nord de Cercul Polar, la amiază (când Soarele traversează meridianul la latitudini arctice pe timpul verii), este posibil ca deplasarea umbrei să se facă în sens opus celui normal.

**2.b** Numărul maxim de eclipse care au loc într-un an (calendaristic) este 7. Opt eclipse ar trebui să aibă loc într-o perioadă minimă de aproximativ 12,5 luni lunare (aproximativ 369 de zile). Sezonul eclipselor durează 31 – 37 zile și are loc când Soarele este aproape de nodurile orbitei Lunii. În timpul unui sezon de eclipse se pot produce cel puțin 2 eclipse și cel mult 3 eclipse. Dacă prima eclipsă are loc în ianuarie, o eventuală a opta eclipsă ar necesita depășirea numărului de zile dintr-un an civil, deci nu pot avea loc toate în același an.

**2.c** Considerând conul de umbră generat de Pământ și aplicând asemănarea triunghiurilor din secțiunea geometrică:
$$ \frac{x}{x + d_{PS}} = \frac{R_P}{R_S} \implies x \cdot R_S = (x + d_{PS}) \cdot R_P \implies x = \frac{d_{PS} \cdot R_P}{R_S - R_P} \approx 219 R_P $$
Folosind din nou asemănarea triunghiurilor pentru a găsi raza secțiunii $r$ la distanța Lunii $d_{PL}$:
$$ \frac{x - d_{PL}}{x} = \frac{r}{R_P} \implies r = R_P \cdot \frac{x - d_{PL}}{x} $$
$$ r = R_P \cdot \frac{219 R_P - 60 R_P}{219 R_P} \approx 0,726 R_P $$

**2.d** Din asemănarea triunghiurilor pentru conul de umbră al Lunii (unde $h$ este lungimea conului de umbră):
$$ \frac{h - x}{h} = \frac{d}{b} \text{ (unde } d \text{ este diametrul umbrei pe Pământ)} $$
$$ \frac{h}{h + d_{PS} - d_{PL}} = \frac{b}{a} \text{ sau echivalent } \frac{x}{d_{PS} - d_{PL}} = \frac{b - d}{a - b} $$
Calculând, diametrul umbrei obținut pe suprafața terestră este $d = \frac{b \cdot d_{PS} - a \cdot d_{PL}}{d_{PS} - d_{PL}}$.
Aria suprafeței acoperite va fi:
$$ A = \frac{\pi \cdot d^2}{4} \approx 15386\text{ km}^2 $$
