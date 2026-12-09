---
id: ojaa-23-s2-p-01
title: Alt fel de cosmologie
contest: OJAA
year: 2023
round: Seniori 2
topics: [Cosmology, Extragalactic Astronomy]
difficulty: 4
answer: \approx 10^{10} \text{ ani}
---

## Problem

Teoria expansiunii Universului este cea mai populară și mai credibilă dintre modelele cosmologice moderne. Se spune că cel puțin 80% dintre astrofizicieni urmează această teorie fără nici o ezitare. Totuși unele teorii alternative există de asemenea.
Una dintre aceste teorii propune că Universul este stabil și că îndepărtarea (deplasarea) spre roșu cosmologică nu apare pe baza efectului Doppler ci prin „îmbătrânirea fotonilor” adică energia fiecărui foton devine mai mică după legea:
$$ E = E_0 \cdot 2^{-\frac{t}{T_0}} $$
unde $E_0$ este energia inițială a fotonului la apariția sa, $t$ timpul de viață al fotonului din momentul apariției, iar $T_0$ este așa numita perioadă de înjumătățire a fotonului, analog timpului de înjumătățire din fizica nucleară. Estimați valoarea acestei perioade de înjumătățire $T_0$ (în ani) din teoria „îmbătrânirii fotonilor” ce corespunde observațiilor astronomice. Se dă constanta lui Hubble $H=70 \frac{\text{km}}{\text{s} \cdot \text{Mpc}}$. (20 puncte)

## Solution

Pentru valori mici ale deplasării, derivăm relația energiei $E = E_0 \cdot 2^{-\frac{t}{T_0}}$ în raport cu timpul:
$$ dE = d\left(E_0 \cdot 2^{-\frac{t}{T_0}}\right) = dt \cdot \left(-\frac{\ln 2}{T_0}\right) \cdot \left(E_0 \cdot 2^{-\frac{t}{T_0}}\right) = -E \frac{\ln 2}{T_0} dt $$
De aici obținem variația relativă a energiei:
$$ \frac{dE}{E} = -\ln 2 \cdot \frac{dt}{T_0} $$
Pentru un timp de zbor $t$ mult mai mic decât $T_0$, se poate folosi aproximația diferențelor finite:
$$ \frac{\Delta E}{E} = -\ln 2 \cdot \frac{t}{T_0} $$
Din teoria clasică expansiunii Universului, observăm o deplasare spectrală pe baza efectului Doppler:
$$ \frac{\Delta E}{E} = -\frac{\Delta \lambda}{\lambda} = -\frac{v}{c} $$
Egalând cele două expresii pentru variația relativă a energiei:
$$ \frac{v}{c} = \ln 2 \cdot \frac{t}{T_0} $$
Conform legii lui Hubble, viteza de recesie aparentă este $v = H \cdot R$. De asemenea, timpul petrecut de foton pe drum este $t = \frac{R}{c}$. Înlocuind $v$:
$$ \frac{H \cdot R}{c} = \ln 2 \cdot \frac{t}{T_0} \implies H \cdot t = \ln 2 \cdot \frac{t}{T_0} $$
Simplificând timpul $t$, se obține formula pentru $T_0$:
$$ T_0 = \frac{\ln 2}{H} $$
Cunoscând valoarea lui $H = 70 \frac{\text{km/s}}{\text{Mpc}}$, inversul acestuia (timpul Hubble $\frac{1}{H}$) este de aproximativ $14 \cdot 10^9 \text{ ani}$. 
Valoarea perioadei de înjumătățire va fi:
$$ T_0 = 14 \cdot 10^9 \cdot \ln 2 \approx 14 \cdot 10^9 \cdot 0,693 \approx 9,7 \cdot 10^9 \text{ ani} \approx 10^{10} \text{ ani} $$
*(Notă: Această valoare a constantei $T_0$ rezultată din modelul „luminii obosite” este de același ordin de mărime cu vârsta cosmologică a Universului dedusă prin modelul expansiunii).*
