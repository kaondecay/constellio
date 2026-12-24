---
id: ojaa-15-s-p-01
title: Vântul solar și stația spațială
contest: OJAA
year: 2015
round: Seniori
topics: [Stellar physics, Celestial mechanics]
difficulty: 4
answer: a) 1,3 \cdot 10^9 Kg/s, b) ecuație distanță de echilibru
numericParts: [{"label": {"en": "a) Mass-loss rate of the Sun", "ro": "a) Rata pierderii de masă a Soarelui"}, "value": 1320000000.0, "unit": "kg/s"}]
---

## Problem

A. Vântul solar este fenomenul de emisie de plasmă din atmosfera superioară a Soarelui. Vântul solar are două componente... Viteza vântului solar lent, măsurată pe Pământ are valoare aproximativă $v_s=400\text{ Km/s}$. Densitatea protonilor ce intră în componența vântului solar are valoarea aproximativă de $n_p=7\text{ particule/cm}^3$.
a. În ipoteza simetriei sferice a emisiei de plasmă solară, estimați rata pierderii de masă de către Soare.
b. O stație spațială destinată studiului Soarelui trebuie plasată la distanța $R$ de Pământ pe dreapta ce unește centrele celor două corpuri cerești. Energia stației spațiale este asigurată de mari panouri solare cu suprafața $S$ orientate normal pe direcția Pământ Soare. Calculați distanța $R$ pentru care stația spațială este în echilibru. În urma ciocnirii cu orice parte a suprafeței navei un proton pierde o fracțiune $(1-\alpha)$ din impuls și se va neglija efectul presiunii radiației luminoase.

## Solution

**a.** Cantitatea de masă $\Delta m$ ce străbate un înveliș sferic de rază $r_{ps}$ este dată de fluxul de masă:
$$ \frac{\Delta m}{\Delta t} = \rho \cdot \frac{\Delta V}{\Delta t} = \rho \cdot 4\pi r_{ps}^2 \cdot v_s $$
Deoarece masa electronilor e neglijabilă, densitatea materiei este $\rho = n_p \cdot m_H$, unde $m_H$ e masa unui proton.
Cu $r_{ps} = 1\text{ UA} \approx 1,5 \cdot 10^{11}\text{ m}$, calculul indică rata pierderii de masă a Soarelui:
$$ \frac{\Delta m}{\Delta t} \approx 1,3 \cdot 10^9\text{ Kg/s} $$

**b.** Stația este în echilibru când forța gravitațională totală (Soare trăgând-o spre Soare minus Pământ trăgând-o spre Pământ) este compensată de presiunea dinamică (forța de împingere) a vântului solar.
Forța gravitațională spre Soare minus cea spre Pământ:
$$ F_G = k \cdot m_{ST} \left( \frac{M_S}{(r_{ps} - R)^2} - \frac{M_P}{R^2} \right) $$
Forța generată de fluxul de particule (vântul solar) pe panourile cu arie $S$ cu coeficient de transfer de impuls $\alpha$:
Cantitatea de masă interceptată pe secundă de aria $S$ la distanța de Soare $r_{ps}-R$ este:
$$ \left( \frac{\Delta m}{\Delta t} \right)_S = \frac{\Delta m}{\Delta t} \cdot \frac{S}{4\pi (r_{ps} - R)^2} \cdot \text{factor unghi solid} $$
Forma utilizată în barem (considerând geometria fluxului) este:
$$ F_P = \alpha \frac{\Delta m}{\Delta t} \frac{S}{(r_{ps}-R)^2} v_s $$
Condiția de echilibru $F_G = F_P$:
$$ k \cdot m_{ST} \left( \frac{M_S}{(r_{ps} - R)^2} - \frac{M_P}{R^2} \right) = \alpha \frac{\Delta m}{\Delta t} \frac{S \cdot v_s}{(r_{ps} - R)^2} $$
$$ \frac{1}{(r_{ps}-R)^2} \left( k M_S m_{ST} - \alpha S v_s \frac{\Delta m}{\Delta t} \right) = k m_{ST} \frac{M_P}{R^2} $$
Prin extragerea radicalului și separarea rapoartelor:
$$ \frac{r_{ps}}{R} - 1 = \sqrt{\frac{k M_S m_{ST} - \alpha S v_s \frac{\Delta m}{\Delta t}}{k m_{ST} M_P}} $$
$$ R = r_{ps} \left( 1 + \sqrt{\frac{M_S}{M_P} - \frac{\alpha S v_s \frac{\Delta m}{\Delta t}}{k m_{ST} M_P}} \right)^{-1} $$
