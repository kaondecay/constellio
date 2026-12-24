---
id: ojaa-26-s-p-03
title: Norul de hidrogen
contest: OJAA
year: 2026
round: Seniori
topics: [Galaxies, Celestial mechanics, Instruments]
difficulty: 4
answer: a) R = 4.25 \text{ kpc}, V = 235 \text{ km/s}, b) \nu \in [1419.813, 1420.405] \text{ MHz}
numericParts: [{"label": {"en": "a) Orbital speed of the cloud", "ro": "a) Viteza orbitală a norului"}, "value": 235, "unit": "km/s", "tolerance": 0.02}, {"label": {"en": "a) Galactocentric radius", "ro": "a) Raza galactocentrică"}, "value": 4.25, "unit": "kpc", "tolerance": 0.02}, {"label": {"en": "b) Lowest observed frequency (at least 6 significant digits)", "ro": "b) Frecvența minimă observată (cel puțin 6 cifre semnificative)"}, "value": 1419.813, "unit": "MHz", "toleranceAbs": 0.02}]
---

## Problem

Hidrogenul neutru (HI) din discul Galaxiei emite o linie spectrală la frecvența de $\nu_0 = 1420.405\text{ MHz}$ datorită tranziției hiperfine a spinului electronului. Această radiație penetrează praful interstelar, permițând cartografierea structurii galaxiei. Presupunem că Soarele și regiunile HI se deplasează pe orbite aproape circulare în jurul centrului galactic, iar Soarele se află la o distanță $R_\odot = 8.5\text{ kpc}$ de centrul galactic și se deplasează cu o viteză orbitală $V_\odot = 220\text{ km s}^{-1}$. La o longitudine galactică $l = 30^\circ$, se măsoară o viteză radială maximă (relativă la Soare), numită viteză terminală, de $v_T = 125\text{ km s}^{-1}$.

a) (6p) Determinați viteza orbitală liniară și raza galactocentrică a norului de gaz HI pentru care s-a măsurat viteza terminală de $v_T = 125\text{ km s}^{-1}$.
b) (4p) Determinați intervalul de frecvențe observate de pe Pământ pentru regiunile HI aflate la o longitudine galactică $l = 30^\circ$. Se cunoaște viteza luminii, $c = 300000\text{ km/s}$.

## Solution

**a)** Viteza terminală $v_T$ se atinge în punctul în care raza vizuală este tangentă la orbita circulară a norului de gaz. În acest punct, unghiul format de linia de vizare și direcția spre centrul galactic din perspectiva norului este de $90^\circ$, iar vectorul viteză al norului este complet aliniat pe linia de vizare.
Raza galactocentrică a norului se deduce trigonometric:
$$ R = R_\odot \sin(l) = 8.5 \times \sin(30^\circ) = 8.5 \times 0.5 = 4.25\text{ kpc} $$
Viteza radială măsurată față de Soare este diferența dintre proiecțiile vitezelor orbitale pe linia de vizare. În punctul tangent, toată viteza norului $V$ este proiectată pe linia de vizare, iar din viteza Soarelui se proiectează $V_\odot \sin(l)$:
$$ v_T = V - V_\odot \sin(l) \implies V = v_T + V_\odot \sin(l) $$
$$ V = 125 + 220 \times \sin(30^\circ) = 125 + 110 = 235\text{ km/s} $$

**b)** Frecvența observată se supune legii efectului Doppler, folosind aproximația nerelativistă pentru recesiune:
$$ \nu_{obs} = \nu_0 \left(1 - \frac{v_r}{c}\right) $$
Gazul se află la viteze radiale pozitive $v_r$ curprinse între $0$ (pentru materialul din imediata vecinătate a Soarelui) și un maxim absolut dictat de punctul tangent, anume $v_T$.
Astfel, frecvența variază între $\nu_{max}$ (la $v_r = 0$) și $\nu_{min}$ (la $v_r = v_T$):
$$ \nu_{max} = \nu_0 \left(1 - 0\right) = 1420.405\text{ MHz} $$
$$ \nu_{min} = 1420.405 \times \left(1 - \frac{125}{300000}\right) \approx 1419.813\text{ MHz} $$
Intervalul frecvențelor este $[1419.813, 1420.405]\text{ MHz}$.
