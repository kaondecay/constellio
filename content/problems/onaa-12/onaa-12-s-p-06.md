---
id: onaa-12-s-p-06
title: TutankhaMOON
contest: ONAA
year: 2012
round: Seniori
topics: [Instruments, Celestial mechanics]
difficulty: 4
answer: a) $H = \frac{l\sqrt{2}\,\sin\varphi\,\sin h}{\sin(\varphi + h)}$, cu $h = 90^\circ - \varphi + \delta$; b) $T \approx 5 \cdot 10^{4}$ s
numericParts: [{"label": {"en": "b) Orbital period of the satellite", "ro": "b) Perioada satelitului"}, "value": 50700.0, "unit": "s"}]
---

## Problem

(10 puncte) Mai jos aveți comunicatul unui astronom fotograf, din care lipsește o secțiune:

„Sunt în Egipt, la latitudinea $\varphi$, și stau pe unul dintre colțurile piramidei lui Keops (care este o piramidă oarecare cu baza pătrată). Soarele a apus de câteva ore și observ, îndreptat către est, răsăritul Lunii exact pe direcția punctului cardinal est. Mutându-mi privirea cu $90^\circ$, observ, de-a lungul muchiei piramidei, steaua polară. Ducându-mă în colțul opus al piramidei, constat că pe direcția muchiei celelalte se află o stea cu declinația $\delta$. Folosindu-mi trepiedul cu înălțimea reglabilă în intervalul (0 m – 1 m) reușesc după câteva calcule să determin înălțimea piramidei fără a face măsurători decât la nivelul solului.

[…]
După ce am determinat înălțimea piramidei, Luna era deja deasupra orizontului, așa că i-am făcut pozele cerute cu un aparat (distanța focală $f = 500$ mm) și după developare am constatat că diametrul acesteia pe imaginea imprimată era $d_1 = 4$ mm”.

În același timp, Luna este fotografiată din una și aceeași parte de pe un satelit al acesteia cu un aparat identic și se obține o imagine cu diametrul de $d_2 = 250$ mm.

a) (4 puncte) Cum a determinat astronomul înălțimea piramidei? Justifică, prin calcule, răspunsul dat. *Nu se fac măsurători asupra posibilei umbre a piramidei datorată Lunii.*

b) (6 puncte) Calculați perioada de rotație a satelitului pe orbita sa circulară în jurul Lunii știind că distanța de la Pământ la Lună este $D = 380000$ km și $g_L = \dfrac{g_P}{6}$.

## Solution

**a)** Astronomul măsoară cu trepiedul (a cărui înălțime este reglabilă, deci poate măsura și lungimi care nu sunt multiplu întreg al înălțimii trepiedului) latura $l$ a bazei piramidei. Muchia care pornește din colțul observatorului este orientată spre Steaua Polară, deci face cu orizontul unghiul $\varphi$ (latitudinea locului), iar triunghiul format de cele două muchii și diagonala bazei se află chiar în planul meridian al locului. Din colțul opus, steaua se află la culminație superioară, deci muchia respectivă face cu orizontul unghiul $h = 90^\circ - \varphi + \delta$.

![Piramida și cele două muchii orientate spre Steaua Polară și spre stea](/problems/onaa-12-s-p-06-piramida.png)

În triunghiul vertical format de diagonala bazei $l\sqrt{2}$ și cele două muchii, unghiurile de la bază sunt $\varphi$ și $h$, iar cel de la vârf este $\pi - \varphi - h$. Din teorema sinusurilor, lungimea muchiei dinspre colțul opus este $L = \dfrac{l\sqrt{2}\sin\varphi}{\sin(\varphi + h)}$, iar înălțimea piramidei este

$$H = L \sin h = \frac{l\sqrt{2}\,\sin\varphi\,\sin h}{\sin(\varphi + h)} .$$

**b)** Pentru un satelit pe o orbită circulară de rază $R$ în jurul Lunii, $m\omega^2 R = \dfrac{k m M_L}{R^2}$, iar la suprafață $m g_L = \dfrac{k m M_L}{R_L^2}$. Rezultă

$$T = \frac{2\pi R}{R_L}\sqrt{\frac{R}{g_L}} . \tag{1}$$

![Fotografierea Lunii de pe Pământ](/problems/onaa-12-s-p-06-luna1.png)

Imaginea Lunii se formează în planul focal al obiectivului. Din figură, cu $D \gg R_L$:

$$\frac{d_1}{2R_L} = \frac{f}{D} \quad\Rightarrow\quad R_L = \frac{d_1 D}{2f} . \tag{2}$$

La fotografierea de pe satelit, pe placa fotografică se obține imaginea unei părți din suprafața Lunii, mărginită de tangentele $OA$ și $OB$.

![Fotografierea Lunii de pe satelit](/problems/onaa-12-s-p-06-luna2.png)

Din asemănarea triunghiurilor $OCB$ și $OJN$:

$$\frac{R}{ON} = \frac{2R_L}{d_2} \quad\Rightarrow\quad R = \frac{2R_L\sqrt{f^2 + d_2^2/4}}{d_2} = \frac{d_1 D\sqrt{4f^2 + d_2^2}}{2 f d_2} . \tag{3}$$

Introducând (2) și (3) în (1):

$$T = 2\pi\,\frac{\sqrt{4f^2 + d_2^2}}{d_2}\sqrt{\frac{d_1 D\sqrt{4f^2 + d_2^2}}{2 f d_2 g_L}} .$$

Numeric, cu $g_P = 9{,}81\ \mathrm{m/s^2}$, se obține $R \approx 6{,}3\cdot 10^{6}$ m și $T \approx 5{,}1 \cdot 10^{4}$ s (circa 14 ore).

*Notă:* baremul oficial indică $T \approx 6{,}23\cdot 10^{4}$ s; cu aceleași formule și datele din enunț calculul dă $5{,}1\cdot 10^{4}$ s.
