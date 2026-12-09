---
id: ojaa-26-j-p-01
title: Un Pământ înclinat altfel
contest: OJAA
year: 2026
round: Juniori
topics: [Spherical Astronomy, Seasons, Coordinate Systems]
difficulty: 3
answer: 1) 6 luni pe ambele planete, 2) 37°50', 3) a-C, b-D, c-A, d-B, 4) 52°10' N, 5) 37°50' S, 6) \delta \approx 23^\circ 25', \alpha \approx 2h 15m
---

## Problem

Un sistem planetar a evoluat extrem de asemănător cu sistemul Solar, singura diferență fiind înclinarea axei de rotație a „Pământului B” față de ecliptică în acest sistem: valoarea este $\epsilon = 37^\circ 50'$.

1. Pentru un observator de la Polul Nord al Pământului nostru, cât durează o noapte polară? Ce durată va avea o noapte polară pentru un observator aflat la Polul Nord al Pământului B?
2. Pentru un observator de la Polul Nord de pe Pământul B, care este înălțimea maximă pe care o poate atinge Soarele pe parcursul unui an?
3. Pe Pământul nostru există unele paralele speciale:
   (a) Cercul polar arctic sau de nord
   (b) Cercul polar antarctic sau de sud
   (c) Tropicul racului sau tropicul de nord
   (d) Tropicul capricornului sau tropicul de sud
   La ce latitudini se găsesc aceste paralele speciale? Alegeți din lista de mai jos ce fenomen se întâmplă la fiecare paralelă.
   (A) Soarele ajunge la zenit în iunie
   (B) Soarele ajunge la zenit în decembrie
   (C) Există fenomenul de „noapte albă” în iunie
   (D) Există fenomenul de „noapte albă” în decembrie
4. Pentru Pământ B, la ce latitudine se va întâmpla fenomenul corespunzător cercului polar arctic?
5. Pentru Pământ B, la ce latitudine se va întâmpla fenomenul corespunzător tropicului capricornului?
6. Pentru Pământ B, Soarele trece prin punctul vernal pe 21 martie. Longitudinea ecliptică a Soarelui variază constant în timp. Care vor fi declinația și ascensia dreaptă a Soarelui pe 1 mai?

## Solution

**1.** Durata nopții polare la Polul Nord este determinată de intervalul de timp în care Soarele are declinație negativă (de la echinocțiul de toamnă până la cel de primăvară). Aceasta depinde doar de faptul că axa este înclinată, nu de mărimea înclinării. Așadar, noaptea polară durează **6 luni** atât pe Pământul nostru, cât și pe Pământul B.

**2.** La Polul Nord (latitudine $\varphi = 90^\circ$), înălțimea Soarelui este egală cu declinația sa: $h = \delta$. Soarele atinge declinația maximă la solstițiul de vară, care este egală cu înclinarea axei, $\epsilon$. Prin urmare, înălțimea maximă este:
$$ h_{max} = \epsilon = 37^\circ 50' $$

**3.** Paralelele speciale de pe Pământ și fenomenele asociate:
*   (a) Cercul polar arctic: $66^\circ 33'$ N $\rightarrow$ **(C)** Există fenomenul de „noapte albă” în iunie.
*   (b) Cercul polar antarctic: $66^\circ 33'$ S $\rightarrow$ **(D)** Există fenomenul de „noapte albă” în decembrie.
*   (c) Tropicul racului: $23^\circ 27'$ N $\rightarrow$ **(A)** Soarele ajunge la zenit în iunie.
*   (d) Tropicul capricornului: $23^\circ 27'$ S $\rightarrow$ **(B)** Soarele ajunge la zenit în decembrie.

**4.** Cercul polar arctic este situat la latitudinea de $90^\circ - \epsilon$. Pentru Pământul B:
$$ \varphi_{arctic} = 90^\circ - 37^\circ 50' = 52^\circ 10' \text{ N} $$

**5.** Tropicul capricornului (sud) este situat la latitudinea sudică egală cu $\epsilon$. Pentru Pământul B:
$$ \varphi_{tropic\_S} = 37^\circ 50' \text{ S} $$

**6.** Între 21 martie și 1 mai sunt 41 de zile (10 în martie, 30 în aprilie, 1 în mai).
Considerând variația constantă și anul de ~365,25 zile (sau 365 de zile), longitudinea ecliptică $\lambda$ a Soarelui este:
$$ \lambda = \frac{41}{365,25} \times 360^\circ \approx 40,41^\circ $$
Declinația $\delta$ se obține din relația:
$$ \sin \delta = \sin \epsilon \cdot \sin \lambda $$
$$ \sin \delta = \sin(37^\circ 50') \cdot \sin(40,41^\circ) \approx 0,6134 \cdot 0,6483 \approx 0,3977 \implies \delta \approx 23^\circ 26' $$
Ascensia dreaptă $\alpha$ se obține din:
$$ \tan \alpha = \cos \epsilon \cdot \tan \lambda $$
$$ \tan \alpha = \cos(37^\circ 50') \cdot \tan(40,41^\circ) \approx 0,7898 \cdot 0,8514 \approx 0,6724 \implies \alpha \approx 33,91^\circ $$
Transformând în ore ($15^\circ = 1h$):
$$ \alpha = \frac{33,91^\circ}{15} \approx 2,26 \text{ h} \approx 2h\ 15m\ 39s $$
