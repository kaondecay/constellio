---
id: ojaa-23-s1-p-01
title: Temperatura unei nave cosmice
contest: OJAA
year: 2023
round: Seniori 1
topics: [Radiation, Celestial mechanics]
difficulty: 3
answer: T_n \approx 280\text{ K}
numericRange: [268, 286]
---

## Problem

O navă cosmică în formă de sferă se deplasează în jurul Soarelui, pe o orbită circulară. Să se determine temperatura navei, dacă energiile emise de suprafețele Soarelui și a navei sunt direct proporționale cu puterea a patra a temperaturii absolute. Cosmonauții care se află pe navă văd Soarele ca având diametrul unghiular de $\alpha=30'$. Temperatura la suprafața Soarelui este $T_S=6000\text{K}$. (20 puncte)

## Solution

**Notă:** Baremul oficial dă $T_n \approx 270\text{ K}$, valoare care se obține doar dacă $\sqrt{\alpha} = 0,0934$ se rotunjește la $0,09$. Aceeași formulă, calculată exact, dă $T_n \approx 280\text{ K}$. Căsuța de răspuns acceptă ambele valori.

La echilibru termic, temperatura navei nu variază, astfel că energia primită de navă de la Soare în unitatea de timp ($W_p$) este egală cu energia eliberată în mediul exterior în aceeași unitate de timp ($W_e$):
$$W_p = W_e$$

Energia eliberată de navă este proporțională cu aria suprafeței sale sferice ($S_n = 4\pi R_n^2$) și cu puterea a patra a temperaturii navei ($T_n$):
$$W_e = 4\pi k R_n^2 T_n^4$$

unde $k$ este un coeficient de proporționalitate (același pentru ambele corpuri).

Pentru a determina energia emisă de Soare, pe unitatea de arie avem $w = k T_S^4$. De pe întreaga arie a Soarelui ($4\pi R_S^2$) se emite o energie totală:
$$W_S = 4\pi k R_S^2 T_S^4$$

La distanța orbitală $L$ a navei cosmice, această energie este distribuită pe aria unei sfere gigantice cu suprafața $S = 4\pi L^2$.
Prin unitatea de arie trece o energie $\frac{W_S}{S}$. Aria secțiunii transversale a navei (care interceptează radiația) este $\pi R_n^2$, așadar energia recepționată de navă va fi:
$$W_p = \frac{\pi R_n^2 \cdot W_S}{4\pi L^2} = \frac{\pi k R_n^2 R_S^2 T_S^4}{L^2}$$

Cosmonauții văd Soarele sub un diametru unghiular $\alpha$. În radiani, aproximația unghiurilor mici permite scrierea:
$$\alpha = \frac{2R_S}{L} \implies \frac{R_S^2}{L^2} = \frac{\alpha^2}{4}$$

Substituind în expresia energiei primite:
$$W_p = \frac{\pi k R_n^2 \alpha^2 T_S^4}{4}$$

Egalând energiile ($W_p = W_e$):
$$\frac{\pi k R_n^2 \alpha^2 T_S^4}{4} = 4\pi k R_n^2 T_n^4$$

Simplificând termenii comuni ($\pi, k, R_n^2$):
$$T_n^4 = T_S^4 \frac{\alpha^2}{16} \implies T_n = T_S \frac{\sqrt{\alpha}}{2}$$

Transformăm $\alpha = 30'$ în radiani:
$$\alpha = \frac{30}{60} \cdot \frac{\pi}{180} = \frac{\pi}{360} \text{ rad}$$
Înlocuind numeric:
$$T_n = 6000 \cdot \frac{\sqrt{\pi/360}}{2} \approx 280\text{ K}$$
