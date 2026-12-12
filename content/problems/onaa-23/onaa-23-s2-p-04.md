---
id: onaa-23-s2-p-04
title: Corp negru
contest: ONAA
year: 2023
round: Seniori 2
topics: [Radiation, Photometry]
difficulty: 4
answer: A) $B_\nu \approx \dfrac{2\nu^2kT}{c^2}$ (Rayleigh–Jeans), $B_\nu \approx \dfrac{2h\nu^3}{c^2}e^{-h\nu/kT}$ (Wien); $B_\lambda(T) = \dfrac{2hc^2}{\lambda^5}\dfrac{1}{e^{hc/\lambda kT}-1}$; B) $T_C = \dfrac{7000\ \text{K}}{(B-V)+0{,}47}$
---

## Problem

(8 puncte)

**A.** În urmă cu mai bine de un secol, Max Planck a găsit forma corectă pentru intensitatea radiației emise de un corp negru, aflat la echilibru termic la temperatura $T$, în funcție de frecvență:
$$B_\nu(T) = \frac{2h\nu^3}{c^2}\cdot\frac{1}{e^{\frac{h\nu}{kT}} - 1}\quad(\text{W m}^{-2}\,\text{Hz}^{-1}\,\text{sr}^{-1}).$$
Tot atunci au fost descoperite alte două legi, care descriu destul de bine emisia de radiație electromagnetică de către un corp cald. Una dintre ele dădea rezultate bune la lungimi de undă mari ale radiației emise (legea Rayleigh-Jeans). Cealaltă avea erori mai mici la lungimi de undă mici (aproximarea lui Wien). Se cere:

a) (2 puncte) să se deducă legea Rayleigh-Jeans și legea lui Wien din legea lui Planck

b) (1 punct) de ce legea Rayleigh-Jeans este evident în dezacord cu realitatea la frecvențe mari?

c) (2 puncte) găsiți o formă echivalentă a legii lui Planck, care să exprime intensitatea radiației în funcție de lungimea de undă a radiației emise $B_\lambda(T)$ ($\text{W m}^{-2}\,\text{m}^{-1}\,\text{sr}^{-1}$).

**B.** Legea lui Planck ne arată, că intensitatea radiației emise de un corp negru nu este aceeași în tot spectrul de lungimi de undă. Stelele mai fierbinți ne apar albastre, iar cele mai reci le percepem ca fiind roșiatice. Pentru aceeași stea, putem măsura mai multe magnitudini la diverse lungimi de undă și astfel putem determina clasa spectrală căreia îi aparține steaua. Sistemul de magnitudini UBVRI folosește magnitudinea B (albastru) care crespunde lungimii de undă de 440 nm, respectiv magnitudinea V (în vizual) care corespunde lungimii de undă de 558 nm. Diferența celor două magnitudini se numește indice de culoare și poate fi folosită pentru detereminarea **temperaturii de culoare**. Sistemul UBVRI este calibrat astfel ca să rezulte un indice de culoare B-V de valoare zero, pentru o stea de clasă spectrală A0 cu o temperatură de culoare de aproximativ 15 000 K.

d) (3 puncte) Să se demonstreze că temperatura de culoare $T_C$ are expresia:
$$T_C = \frac{7000\ \text{K}}{(B-V) + 0{,}47}$$

## Solution

**a)** La frecvențe mici, $\dfrac{h\nu}{kT} \ll 1$, deci $e^{h\nu/kT} \cong 1 + \dfrac{h\nu}{kT}$ și $e^{h\nu/kT} - 1 \cong \dfrac{h\nu}{kT}$:
$$B_\nu(T) = \frac{2h\nu^3}{c^2}\cdot\frac{kT}{h\nu} = \frac{2\nu^2k}{c^2}\,T\quad\text{(aproximarea Rayleigh-Jeans)}.$$
La frecvențe mari, $e^{h\nu/kT} \gg 1$:
$$B_\nu(T) = \frac{2h\nu^3}{c^2}\,e^{-h\nu/kT}\quad\text{(aproximarea lui Wien)}.$$

**b)** La frecvențe mari, legea Rayleigh-Jeans dă valori ale intensității corpului negru care tind la infinit, ceea ce nu are sens fizic (catastrofa ultravioletă).

**c)** Intensitatea pe unitatea de lungime de undă: $B_\lambda(T)\,|\Delta\lambda| = B_\nu(T)\,\Delta\nu$, cu $\nu = c/\lambda$, deci $\Delta\nu = -\dfrac{c}{\lambda^2}\Delta\lambda$ (se poate obține și din $\dfrac{hc}{\lambda + \Delta\lambda} = h(\nu + \Delta\nu)$ pentru $\Delta\lambda \ll \lambda$, sau cu derivate: $B_\lambda d\lambda = -B_\nu d\nu$). Rezultă
$$B_\lambda(T) = B_\nu(T)\frac{c}{\lambda^2} = \frac{2hc^2}{\lambda^5}\cdot\frac{1}{e^{\frac{hc}{\lambda kT}} - 1}.$$

**d)** Diferența de magnitudini la două lungimi de undă:
$$m_{\lambda_1} - m_{\lambda_2} = -2{,}5\lg\frac{B_{\lambda_1}}{B_{\lambda_2}} + \text{const.}$$
(constanta de calibrare a punctului de zero)
$$= -2{,}5\lg\frac{\lambda_2^5}{\lambda_1^5}\cdot\frac{e^{\frac{hc}{\lambda_2kT}} - 1}{e^{\frac{hc}{\lambda_1kT}} - 1} + \text{const.}$$
În aproximarea Wien (lungimi de undă scurte, $e^{hc/\lambda kT} \gg 1$):
$$m_{\lambda_1} - m_{\lambda_2} \cong -2{,}5\cdot 5\lg\frac{\lambda_2}{\lambda_1} - 2{,}5\,\frac{hc}{kT}\left(\frac{1}{\lambda_2} - \frac{1}{\lambda_1}\right)\frac{1}{\ln 10} + \text{const.}\qquad(1)$$
Pentru steaua de referință de clasă A0, temperatura de culoare $15000$ K și indicele de culoare $0$, din (1) se află valoarea constantei: $\text{const.} = 1{,}501$. Tot din (1) se obține
$$B - V = -0{,}47 + \frac{7000}{T_C} \quad\Rightarrow\quad T_C = \frac{7000\ \text{K}}{(B-V) + 0{,}47}.$$
