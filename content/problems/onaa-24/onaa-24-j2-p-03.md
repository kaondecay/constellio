---
id: onaa-24-j2-p-03
title: Naufragiați pe insulă
contest: ONAA
year: 2024
round: Juniori 2
topics: [Spherical astronomy, Coordinates]
difficulty: 4
answer: a) zona tropicală, emisfera sudică; b) $\varphi \approx -4^\circ 12'$; c) $\approx 99{,}8\%$; d) $\approx 140$ s la solstițiu, $\approx 128$ s la echinocțiu, diferență $\approx 12$ s
numericParts: [{"label": {"en": "b) Latitude (north positive)", "ro": "b) Latitudinea (pozitivă spre nord)"}, "value": -4.2, "unit": "°", "toleranceAbs": 0.1}, {"label": {"en": "c) Visible fraction of the celestial sphere", "ro": "c) Procentul vizibil din sfera cerească"}, "value": 99.87, "unit": "%", "toleranceAbs": 0.08}, {"label": {"en": "d) Difference between the durations", "ro": "d) Diferența dintre durate"}, "value": 11.6, "unit": "s", "range": [10.8, 12.6]}]
---

## Problem

(12 puncte)

Un grup de oameni au naufragiat pe o insulă nelocuită, departe de civilizație. Timp de un an de zile, ei au observat că 2 zile pe an, gnomonul nu are umbră, iar lungimea umbrei la amiază în luna decembrie este de 1,5 ori mai mică decât la amiază în iunie. Folosind aceste date, răspundeți la următoarele întrebări:

a) (1 punct) În ce zonă climatică se află oamenii? În ce emisferă este insula?

b) (4 puncte) Care este latitudinea locului geografic?

c) (2 puncte) Ce procent din sfera cerească este disponibilă pentru observații?

d) (5 puncte) Care este diferența dintre durata apusului la echinocții și solstiții?

Se consideră că Pământul se rotește în jurul Soarelui pe o orbită circulară iar raza aparentă a Soarelui este de $16'$. Refracția atmosferică se consideră $35'$.

## Solution

**a)** Gnomonul nu lasă umbră când Soarele este la zenit, lucru posibil doar între tropicul Racului și tropicul Capricornului; deci naufragiații se află în zona tropicală. Umbra gnomonului este mai mare în decembrie decât în iunie, deci Soarele este mai jos pe cer în decembrie (iarnă în emisfera de unde se observă): insula se află în emisfera sudică.

**b)** Lungimea umbrei este $l = h\tan z$, cu $h$ înălțimea gnomonului și $z$ distanța zenitală a Soarelui la amiază, $z = \pm(\delta - \varphi)$.

În decembrie umbra este maximă: $l_d = h\tan(\varphi + 23^\circ 26')$ (în valoare absolută), iar în iunie minimă: $l_i = h\tan(-\varphi + 23^\circ 26')$. Raportul lor dă
$$\frac{l_i}{l_d} = \frac{\tan(-\varphi + 23^\circ 26')}{\tan(\varphi + 23^\circ 26')} = 1{,}5,$$
$$\tan(-\varphi + 23^\circ 26') = 1{,}5\tan(\varphi + 23^\circ 26').$$
Rezolvând ecuația se obține $\varphi \approx -4^\circ 12'$.

**c)** Fracția din sfera cerească vizibilă:
$$\frac{A}{A_0} = \frac{2\pi(1 + \cos\varphi)}{4\pi} = \frac{1 + \cos(-4^\circ 12')}{2} \approx 0{,}998,$$
adică $\approx 99{,}8\%$.

**d)** Unghiul orar al unui astru se află din
$$\cos z = \sin\delta\sin\varphi + \cos\delta\cos\varphi\cos H, \qquad \cos H = \frac{\cos z - \sin\delta\sin\varphi}{\cos\delta\cos\varphi}.$$
Apusul începe când marginea inferioară a discului solar atinge orizontul: $z_1 = 90^\circ - 16' + 35' = 90^\circ 19'$, și se termină când marginea superioară trece sub orizont: $z_2 = 90^\circ + 16' + 35' = 90^\circ 51'$. Durata apusului este
$$\Delta t = \arccos\frac{\cos z_2 - \sin\delta\sin\varphi}{\cos\delta\cos\varphi} - \arccos\frac{\cos z_1 - \sin\delta\sin\varphi}{\cos\delta\cos\varphi}.$$
- La solstițiu ($\delta = 23^\circ 26'$, $\varphi = -4^\circ 12'$): $\Delta t \approx 140$ s.
- La echinocțiu ($\delta = 0^\circ$): $\Delta t' \approx 128$ s.

Diferența este de aproximativ $12$ s.
