---
id: ojaa-19-s1-p-02
title: Observabilitatea muntelui Olimpus de pe Pământ
contest: OJAA
year: 2019
round: Seniori 1
topics: [Optics, Resolving Power]
difficulty: 2
answer: Nu poate fi observat cu ochiul liber
---

## Problem

Pe Marte există cel mai înalt munte din Sistemul solar, Olimpus, având la bază un diametru $d=600\text{ km}$. Diametrul deschiderii pupilei umane este $D=6\text{ mm}$, distanța Pământ-Marte este $r=1,52\text{ UA}$ și lungimea de undă a radiației vizibile este $\lambda=500\text{ nm}$. Să se analizeze dacă muntele ar putea fi observat direct cu ochiul liber de un observator de pe Pământ.

## Solution

Utilizând relația geometrică pentru mărimea unghiulară:
$$ \theta = \frac{d}{r} = \frac{600\text{ km}}{55,65 \cdot 10^6\text{ km}} \approx 0,0000107\text{ rad} = 1,07 \cdot 10^{-5}\text{ rad} $$
(*Distanța efectivă Pământ-Marte considerată în rezolvare corespunde apropierii la opoziție.*)
Diametrul minim al obiectivului necesar pentru a distinge un obiect sub unghiul $\theta$, conform criteriului Rayleigh:
$$ D_{min} = \frac{1,22 \lambda}{\theta} = \frac{1,22 \cdot 500 \cdot 10^{-9}\text{ m}}{1,07 \cdot 10^{-5}} \approx 5,7 \cdot 10^{-2}\text{ m} = 5,7\text{ cm} $$
Deoarece diametrul deschiderii circulare a pupilei umane este $D=6\text{ mm}$, observăm că $D_{min} > D$, așadar rezultă că **nu este posibilă observarea cu ochiul liber** a muntelui Olimpus aflat pe Marte.
