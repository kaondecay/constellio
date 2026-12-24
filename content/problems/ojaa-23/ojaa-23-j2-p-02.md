---
id: ojaa-23-j2-p-02
title: Un stâlp și umbra lui
contest: OJAA
year: 2023
round: Juniori 2
topics: [Spherical astronomy, Stellar physics]
difficulty: 4
answer: b) \phi = 80^\circ, \delta_\odot = 20^\circ
numericParts: [{"label": {"en": "b) Latitude", "ro": "b) Latitudinea"}, "value": 80, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "b) Declination of the Sun", "ro": "b) Declinația Soarelui"}, "value": 20, "unit": "°", "toleranceAbs": 0.5}]
---

## Problem

Unul dintre cele mai noi obiective turistice din emisfera nordică îl reprezintă un stâlp vertical cu înălțimea de $1000\text{ m}$. Un tânăr astronom constată că pe parcursul unei zile cea mai mică umbră a stâlpului este de $1732\text{ m}$ iar cea mai lungă umbră este de $5671\text{ m}$. Neglijând refracția atmosferică și considerând Soarele ca sursă punctiformă de lumină:
a) explicați dacă o asemenea situație este posibilă și realizați un desen sugestiv în acest sens; (10 puncte)
b) calculați latitudinea localității în care se află obiectivul turistic și declinația Soarelui $\delta_\odot$, în ziua în care s-au făcut măsurătorile. (10 puncte)

## Solution

**a)** Situația este perfect posibilă. Deoarece umbra stâlpului are pentru ziua dată lungimi finite (și măsurabile) la extremele sale, înseamnă că Soarele se află deasupra orizontului pe toată durata zilei de 24 de ore. Soarele este, așadar, un astru circumpolar pentru locația respectivă în acea zi. Acest fenomen este vizibil exclusiv în timpul verii emisferei locale, în regiunile situate dincolo de Cercul Polar (apropierea polului nord sau sud).

**b)** Fie înălțimile Soarelui la culminația inferioară și superioară $\theta_1$, respectiv $\theta_2$. Din geometria stâlpului ($H=1000\text{ m}$) și lungimile umbrelor, determinăm aceste unghiuri.
Pentru cea mai scurtă umbră (culminația superioară):
$$ \cot \theta_1 = \frac{1732}{1000} = 1,732 \implies \tan \theta_1 = \frac{1}{1,732} $$
Aceasta înseamnă că $\theta_1 = 30^\circ$, care din geometrie unghiulară sferică corespunde lui $\theta_1 = 90^\circ - \phi + \delta_\odot$.
Echivalent, conform sistemului baremului:
$$ \cot(90^\circ - \phi + \delta_\odot) = 1,732 \implies \tan(\phi - \delta_\odot) = 1,732 $$
$$ \phi - \delta_\odot = \tan^{-1}(1,732) = 60^\circ $$

Pentru cea mai lungă umbră (culminația inferioară):
$$ \cot \theta_2 = \frac{5671}{1000} = 5,671 $$
Relația pentru culminația inferioară (Soare circumpolar):
$$ \theta_2 = \phi - 90^\circ + \delta_\odot $$
Așadar:
$$ \cot(\phi - 90^\circ + \delta_\odot) = 5,671 \implies \tan(\phi - 90^\circ + \delta_\odot) = \frac{1}{5,671} $$
$$ \phi + \delta_\odot - 90^\circ = \tan^{-1}\left(\frac{1}{5,671}\right) = 10^\circ \implies \phi + \delta_\odot = 100^\circ $$

Rezolvând sistemul de ecuații liniar:
1) $\phi - \delta_\odot = 60^\circ$
2) $\phi + \delta_\odot = 100^\circ$

Prin adunare obținem $2\phi = 160^\circ \implies \phi = 80^\circ$ latitudine nordică.
Înlocuind în oricare dintre ecuații, declinația Soarelui este $\delta_\odot = 20^\circ$.
