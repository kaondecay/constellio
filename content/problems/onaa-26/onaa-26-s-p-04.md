---
id: onaa-26-s-p-04
title: Refracția atmosferică
contest: ONAA
year: 2026
round: Seniori
topics: [Optics and Detectors, Spherical astronomy]
difficulty: 4
answer: a) $R = (n_0 - 1)\tan z$; b) $R \approx 5{,}05''$; c) separarea se comprimă cu $\approx 3{,}04''$; d) $\Delta\varphi = -R \approx -4''$
numericParts: [{"label": {"en": "b) Refraction $R$", "ro": "b) Refracția $R$"}, "value": 5.05, "unit": "''", "tolerance": 0.02}, {"label": {"en": "c) Change of the angular separation, with or without sign", "ro": "c) Modificarea separării unghiulare, cu sau fără semn"}, "value": -3.04, "unit": "''", "tolerance": 0.03, "acceptAbs": true}, {"label": {"en": "d) Error $\\Delta\\varphi$ (value found minus true value)", "ro": "d) Eroarea $\\Delta\\varphi$ (valoarea găsită minus cea reală)"}, "value": -4.04, "unit": "''", "tolerance": 0.03}]
---

## Problem

Refracția astronomică constă în schimbarea direcției de propagare a razelor de lumină care vin de la astrii îndepărtați datorită faptului că de la intrarea în atmosferă indicele de refracție al straturilor de aer din atmosferă crește ușor (datorită creșterii densității), până la suprafața Pământului.

O schemă a acestui fenomen este prezentată în figura alăturată, în care $S$ reprezintă poziția reală a unei stele iar $S'$ este poziția aparentă (observată).

![Refracția atmosferică: poziția reală S și poziția aparentă S′, cu distanțele zenitale z₀ și z și refracția R](/problems/onaa-26-s-p-04-refractie.png)

Parametrul ce caracterizează acest fenomen la observarea unui astru este mărimea $R = z_0 - z$ numită *refracție*, adică diferența dintre distanța zenitală adevărată a stelei și distanța zenitală aparentă (observată).

Pentru distanțe zenitale mici, se poate admite că straturile de aer cu indici de refracție diferiți pe care le străbate raza de lumină sunt plane și paralele.

Se cunosc:

- indicele de refracție al atmosferei la suprafața Pământului: $n_0 = 1{,}00028$;
- $1\ \text{rad} = 206265''$.

Cerințe:

a) [3 p] Deduceți în aceste condiții relația de dependență a refracției în funcție de distanța zenitală aparentă $z$;

b) [2 p] Se măsoară altitudinea unei stele și se obține $h = 85^\circ$. Calculează refracția $R$ în secunde de arc;

c) [3 p] Două stele A și B se află pe același cerc vertical (aceeași direcție zenitală), de aceeași parte a zenitului, cu distanțe zenitale aparente $z_A = 3^\circ$, respectiv $z_B = 6^\circ$. Determinați cu cât se modifică separarea unghiulară aparentă $\Delta z = z_B - z_A$ față de separarea unghiulară adevărată $\Delta z_0 = z_{0B} - z_{0A}$;

d) [2 p] Un elev determină latitudinea observatorului măsurând la culminația meridiană o stea apropiată de zenit. Steaua are declinația cunoscută $\delta$, iar la culminație se află la sud de zenit (deci $z_0 = \varphi - \delta$). Elevul ignoră refracția astronomică și folosește distanța zenitală aparentă în loc de cea adevărată. Exprimați eroarea $\Delta\varphi$ în funcție de $R$ și calculați $\Delta\varphi$ în secunde de arc pentru o distanță zenitală aparentă $z = 4^\circ$.

## Solution

**a)** Se consideră două straturi vecine cu indici $n$ și $n + dn$; legea refracției dă $n\sin i = (n + dn)\sin(i + di)$. Aplicată succesiv de la intrarea în atmosferă ($n = 1$, $i = z_0$) până la sol ($n = n_0$, $i = z$):
$$\sin z_0 = n_0\sin z.$$
Cu $z_0 = z + R$: $\sin z\cos R + \sin R\cos z = n_0\sin z$. Pentru $R$ mic ($\cos R \approx 1$, $\sin R \approx R$): $R\cos z = (n_0 - 1)\sin z$, deci
$$R = (n_0 - 1)\tan z = a_r\tan z.$$

**b)** $z = 90^\circ - 85^\circ = 5^\circ$, $a_r = 2{,}8\cdot 10^{-4}$:
$$R = 2{,}8\cdot 10^{-4}\tan 5^\circ \approx 2{,}45\cdot 10^{-5}\ \text{rad} \approx 5{,}05''.$$

**c)** $\Delta z = \Delta z_0 - a_r(\tan z_B - \tan z_A)$. Cu $\tan 6^\circ \approx 0{,}1051$ și $\tan 3^\circ \approx 0{,}05241$:
$$\Delta z - \Delta z_0 = -2{,}8\cdot 10^{-4}(0{,}1051 - 0{,}05241)\cdot 206265'' \approx -3{,}04''.$$
Distanțele pe verticală se comprimă, deoarece steaua aflată mai departe de zenit este refractată mai mult.

**d)** Latitudinea reală este $\varphi = z_0 + \delta$, iar elevul obține $\varphi' = z + \delta$ cu $z = z_0 - R$. Eroarea este $\Delta\varphi = \varphi' - \varphi = -R$. Pentru $z = 4^\circ$:
$$\Delta\varphi = -a_r\tan 4^\circ \approx -2{,}8\cdot 10^{-4}\cdot 0{,}06993\cdot 206265'' \approx -4''.$$
Latitudinea este subevaluată cu aproximativ $4''$.
