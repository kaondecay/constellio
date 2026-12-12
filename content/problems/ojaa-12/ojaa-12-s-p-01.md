---
id: ojaa-12-s-p-01
title: Modificarea orbitei terestre din cauza pierderii de masă a Soarelui
contest: OJAA
year: 2012
round: Seniori
topics: [Celestial mechanics, Stellar physics]
difficulty: 4
answer: 1,2 cm/an
---

## Problem

Soarele pierde masă prin vântul solar și prin procesele termonucleare. Știind că luminozitatea Soarelui este $3,8 \cdot 10^{26}\text{ W}$ și că rata pierderii de masă prin vântul solar este aproximativ $10^{-14} M_{\text{Soare}}/\text{an}$, calculați rata de modificare a razei orbitei terestre ca urmare a pierderii combinate de masă de către Soare.

## Solution

Rata totală de pierdere de masă a Soarelui se compune din rata datorată reacțiilor nucleare și rata datorată vântului solar:
$$ \frac{\Delta M_S}{\Delta t} = \left(\frac{\Delta M_S}{\Delta t}\right)_{\text{nuc}} + \left(\frac{\Delta M_S}{\Delta t}\right)_{\text{vânt}} $$

Masa pierdută prin echivalentul energetic al luminozității se calculează cu ecuația lui Einstein, $L_S = \frac{\Delta M_S \cdot c^2}{\Delta t}$:
$$ \left(\frac{\Delta M_S}{\Delta t}\right)_{\text{nuc}} = \frac{L_S}{c^2} \approx 6,75 \cdot 10^{-14} M_\odot/\text{an} $$
Rata combinată va fi:
$$ \frac{\Delta M_S}{\Delta t} = 6,75 \cdot 10^{-14} + 10^{-14} = 7,75 \cdot 10^{-14} M_\odot/\text{an} $$

Din conservarea momentului cinetic (sau a energiei) sistemului pentru o pierdere lentă de masă, se păstrează invarianța produsului $M_S \cdot r$. Altfel formulat, din expresia energiei orbitale $E = -G\frac{M_P \cdot M_S}{2r}$ și luând în considerare faptul că impulsul unghiular orbital se conservă, raza orbitei crește liniar proporțional cu pierderea de masă relativă:
$$ \Delta r_{21} = r_1 \cdot \frac{\Delta M_S}{M_{S1}} $$
Împărțind la unitatea de timp, obținem viteza de îndepărtare:
$$ \frac{\Delta r_{21}}{\Delta t} = \frac{r_1}{M_{S1}} \cdot \frac{\Delta M_S}{\Delta t} $$
Înlocuind datele ($r_1 = 1\text{ UA}$):
$$ \frac{\Delta r_{21}}{\Delta t} = 1\text{ UA} \cdot 7,75 \cdot 10^{-14} \text{ an}^{-1} = 7,75 \cdot 10^{-14} \text{ UA/an} $$
Convertind în centimetri (unde $1\text{ UA} \approx 1,496 \cdot 10^{13}\text{ cm}$):
$$ \frac{\Delta r_{21}}{\Delta t} \approx 1,2 \text{ cm/an} $$
