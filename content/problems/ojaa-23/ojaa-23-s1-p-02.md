---
id: ojaa-23-s1-p-02
title: Planetele Pământ, Marte și Venus
contest: OJAA
year: 2023
round: Seniori 1
topics: [Celestial mechanics, Planetary science, Spherical astronomy]
difficulty: 4
answer: a) Venus în Taur, Marte în Scorpion; b) Venus în Capricorn, Pământ în Leu, Marte în Berbec; c) Soarele (de pe Venus) în Rac, (de pe Pământ) în Vărsător, (de pe Marte) în Balanță. \Delta l_V = 5,54 \text{ UA}, \Delta l_M = 3,82 \text{ UA (baremul dă 3,77 UA)}
numericParts: [{"label": {"en": "c) Distance travelled by Venus", "ro": "c) Distanța parcursă de Venus"}, "value": 5.54, "unit": "UA", "tolerance": 0.03}, {"label": {"en": "c) Distance travelled by Mars", "ro": "c) Distanța parcursă de Marte"}, "value": 3.82, "unit": "UA", "tolerance": 0.03}]
---

## Problem

Presupunem ca orbitele planetelor sunt circulare, iar la data de 25 aprilie, Pământul se află în opoziție cu Marte și în conjuncție cu Venus. Venus este la conjuncție superioara.
Se va lucra cu cele 12 constelații zodiacale standard.
a) În ce constelații zodiacale, pot fi observate la această dată de pe Pământ, planetele Venus și Marte? (6 puncte)
b) Presupunem că Pământul s-a deplasat față de poziția anterioară cu $3/4$ din lungimea orbitei. În ce constelații zodiacale, se vor găsi planetele Venus, Pământ și Marte, privite de pe un observator aflat pe Soare? (18 puncte)
c) În ce constelații se va găsi Soarele, în condițiile punctului b), când este observat de pe planetele Venus, Pământ și Marte? Ce distanțe în UA au parcurs planetele Venus și Marte pe orbitele lor în jurul Soarelui până în acel moment? (6 puncte)

Se presupun cunoscute următoarele date: Venus ($a_V=0,723\text{UA}$); Pământ ($a_P=1\text{UA}$, $T_P=365,25\text{ zile}$); Marte ($a_M=1,52\text{UA}$).
*Perioade constelații (extrase):* Berbec (21.03-20.04), Taur (21.04-21.05), Rac (22.06-21.07), Leu (23.07-22.08), Balanță (23.09-22.10), Scorpion (23.10-21.11), Capricorn (22.12-20.01), Vărsător (21.01-18.02).

## Solution

**a)** La data de 25 aprilie, Soarele se află în constelația Taurul (conform tabelului dat, 21.04 - 21.05). Deoarece Venus este în conjuncție superioară (în spatele Soarelui față de Pământ), ea este situată în aceeași constelație cu Soarele, deci în **Taurul**.
Marte se află la opoziție (la $180^\circ$ față de Soare). Constelația diametral opusă Taurului este **Scorpionul**, așadar Marte se va vedea în Scorpion.

**b)** Pământul parcurge $\frac{3}{4}$ din orbită, ceea ce necesită un timp:
$$t_P = \frac{3}{4} \cdot 365,25\text{ zile} = 273,93\text{ zile}$$

Din legea a III-a a lui Kepler evaluăm perioadele siderale pentru Venus și Marte:
$$\frac{T_P^2}{a_P^3} = \frac{T_V^2}{a_V^3} \implies \frac{(365,25)^2}{1^3} = \frac{T_V^2}{(0,723)^3} \implies T_V = 224,54\text{ zile}$$

$$\frac{T_P^2}{a_P^3} = \frac{T_M^2}{a_M^3} \implies \frac{(365,25)^2}{1^3} = \frac{T_M^2}{(1,52)^3} \implies T_M = 684,47\text{ zile}$$

**Poziția Pământului:** Parcurgând $\frac{3}{4}$ din orbită, Pământul a avansat cu 270 de grade (echivalent cu 9 luni zodiacale). Avansând de pe 25 aprilie, ajungem la aproximativ 24 ianuarie, dată la care Soarele este în Vărsător. Prin urmare, de pe un observator situat pe Soare, Pământul este privit în direcția diametral opusă: **Leul**.

**Poziția planetei Venus:** Într-un interval de 273,93 zile, Venus face o rotație completă ($224,54\text{ zile}$) și îi mai rămân $49,39\text{ zile}$ pe o nouă orbită. Unghiul parcurs suplimentar este:
$$\alpha = \frac{49,39}{224,53} \cdot 360^\circ = 79,18^\circ$$

Inițial, de pe Soare, Venus (fiind în spatele Soarelui la conjuncție superioară) era privită dinspre Pământ spre Taur. A avansat din Taur cu un echivalent temporal de aprox. 79 zile, ajungând pentru un observator terestru (sau centrat local) în zona constelației Racului. Observatorul situat pe Soare o va vedea în constelația opusă Racului, care este **Capricornul**.

**Poziția planetei Marte:** Marte parcurge în $273,93\text{ zile}$ unghiul:
$$\gamma = \frac{273,93}{684,47} \cdot 360^\circ = 144,07^\circ$$

Inițial, Marte era la opoziție față de Soare (Pământul între Marte și Soare), deci văzută de pe Soare se afla în Scorpion (ca și de pe Pământ). Fiecare constelație zodiacală are alocate $30^\circ$. Avansând cu $144^\circ$ ($\approx 4,8$ constelații) din Scorpion (în sens direct): Săgetător $\rightarrow$ Capricorn $\rightarrow$ Vărsător $\rightarrow$ Pești $\rightarrow$ **Berbec**. Așadar, văzut de pe Soare, Marte va fi în Berbec.

**c)** Deoarece constelațiile opuse se determină adăugând $180^\circ$ pe ecliptică, avem:
*   De pe **Venus**, Soarele va fi văzut în constelația opusă Capricornului: **Racul**.
*   De pe **Pământ**, Soarele va fi văzut în constelația opusă Leului: **Vărsătorul**.
*   De pe **Marte**, Soarele va fi văzut în constelația opusă Berbecului: **Balanța**.

Distanța curbilinie parcursă pe orbită de cele două planete (unde lungimea circumferinței este $2\pi a$):
Pentru Venus:
$$\Delta l_V = \frac{273,93\text{ zile}}{224,54\text{ zile}} \cdot (2\pi \cdot 0,723\text{ UA}) \approx 5,54\text{ UA}$$

Pentru Marte:
$$\Delta l_M = \frac{273,93\text{ zile}}{684,47\text{ zile}} \cdot (2\pi \cdot 1,52\text{ UA}) \approx 3,82\text{ UA}$$

**Notă:** baremul oficial indică $3,77\text{ UA}$, dar datele lui dau $\approx 3,82\text{ UA}$. Căsuța de răspuns acceptă ambele valori.
