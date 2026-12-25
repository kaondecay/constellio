---
id: onaa-26-j-p-02
title: Arcturus
contest: ONAA
year: 2026
round: Juniori
topics: [Spherical astronomy, Coordinates, Time]
difficulty: 4
answer: a) $\varphi \approx 55^\circ 10'$; b) $N \approx 2{,}26$; c) $N \in [0{,}423;\,2{,}646]$; d) $7^h 40^m$; e) 26 aprilie, $\pm 1$ zi
numericParts: [{"label": {"en": "a) Latitude", "ro": "a) Latitudinea"}, "value": 55.17, "unit": "°", "toleranceAbs": 0.15}, {"label": {"en": "c) Smallest day/night ratio, with refraction and the Sun's radius", "ro": "c) Raportul zi/noapte minim, cu refracția și raza Soarelui"}, "value": 0.423, "toleranceAbs": 0.007}, {"label": {"en": "c) Largest day/night ratio, with refraction and the Sun's radius", "ro": "c) Raportul zi/noapte maxim, cu refracția și raza Soarelui"}, "value": 2.646, "toleranceAbs": 0.04}, {"label": {"en": "d) Longest observing time (decimal hours)", "ro": "d) Durata maximă de observare (ore, cu zecimale)"}, "value": 7.67, "unit": "h", "toleranceAbs": 0.08}]
---

## Problem

Într-un anumit loc de pe Pământ, timpul în care steaua Arcturus ($\alpha = 14^h 16^m$, $\delta = 19^\circ 11'$) se află sub planul orizontului matematic este egal cu o treime dintr-o zi siderală. Pentru punctele a) și b) se va considera orizontul matematic, fără refracție atmosferică.

a) [4 p] Care este latitudinea geografică a locului de observare?

b) [4 p] Cum se vor schimba condițiile de observare ale stelei Arcturus pentru un astronom aflat de două ori mai aproape de ecuator?

c) [4 p] Pe parcursul unui an, între ce valori variază raportul dintre durata zilei și durata nopții în locul determinat la punctul a)?

d) [4 p] Care este durata maximă de observare vizuală a stelei Arcturus de către astronomul amator pe parcursul unui an? Se consideră crepusculul nautic, adică limita $z = 96^\circ$ pentru centrul Soarelui.

e) [4 p] În ce perioadă (zi, lună) este posibil acest lucru?

## Solution

**a)** Steaua este sub orizont o treime dintr-o zi siderală ($8^h$), deci timpul deasupra orizontului este $16^h$ și semiarcul diurn este $t = 120^\circ$. Din condiția de răsărit/apus $\cos t = -\tan\varphi\tan\delta$:
$$\varphi = \arctan\left(-\frac{\cos t}{\tan\delta}\right) = \arctan\left(-\frac{\cos 120^\circ}{\tan 19^\circ 11'}\right) = 55^\circ 10'.$$

**b)** Noua latitudine este $\varphi/2 = 27^\circ 35'$. Timpul petrecut sub orizont crește și este de $N$ ori mai mic decât ziua siderală:
$$N = \frac{180^\circ}{180^\circ - \arccos\left(-\tan\delta\tan\frac{\varphi}{2}\right)} \approx 2{,}26\ \text{ori}.$$

**Notă:** punctul b) nu are căsuță de răspuns. Enunțul întreabă cum se schimbă condițiile de observare și nu definește un raport; valoarea $2{,}26$ din barem este raportul dintre ziua siderală și timpul petrecut sub orizont. Același rezultat, spus altfel: steaua stă sub orizont circa $10{,}6$ ore siderale în loc de $8$, deci este vizibilă circa $13{,}4$ ore în loc de $16$.

**c)** Raportul zi/noapte variază între extremele solstițiilor. Distanța zenitală a centrului Soarelui la apus este $z_s = 90^\circ 51'$ (include refracția de $35'$ și raza aparentă de $16'$), iar declinația Soarelui la solstiții este $\delta_{1,2} = \pm 23^\circ 26'$. Unghiurile orare de apus:
$$t_s = \arccos\frac{\cos z_s - \sin\varphi\sin\delta}{\cos\varphi\cos\delta}:\quad t_{s1} \approx 8{,}709^h,\quad t_{s2} \approx 3{,}568^h.$$
Raportul zi/noapte $N = \dfrac{2t_s}{24^h - 2t_s}$ ia valorile $N_1 = 2{,}646$ și $N_2 = 0{,}423$, deci $N \in [0{,}423;\,2{,}646]$.

**d)** Durata maximă de observare apare în noaptea opoziției dintre Arcturus și Soare, când $\alpha_\odot = 2^h 16^m$, $\delta_\odot = 13^\circ 38'$. Vizibilitatea este limitată de durata nopții (de la sfârșitul crepusculului de seară până la începutul celui de dimineață). Pentru $z = 96^\circ$:
$$\tau = 24^h - 2\arccos\left(\frac{\cos 96^\circ - \sin\delta_s\sin\varphi}{\cos\delta_s\cos\varphi}\right) = 7^h 40^m.$$
Cum $7^h 40^m < 16^h$ (cât stă steaua deasupra orizontului), durata este limitată de crepuscul: $\Delta\tau = 7^h 40^m$.

**e)** Momentul opoziției, cu $\alpha_\odot = 2^h 16^m$, corespunde primăverii: data este **26 aprilie**, plus/minus o zi.
