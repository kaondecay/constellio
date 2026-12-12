---
id: ojaa-23-j1-p-01
title: Greutatea unui corp pe suprafața Soarelui
contest: OJAA
year: 2023
round: Juniori 1
topics: [Stellar physics, Celestial mechanics]
difficulty: 2
answer: 1512 \text{ kg}
---

## Problem

Se știe că accelerația gravitațională pe suprafața Soarelui este de $274 \text{ m/s}^2$, iar pe suprafața Pământului este de $9,8 \text{ m/s}^2$. Un corp aflat pe Pământ are masa de $m_1=54 \text{ kg}$ și greutatea de $G_{1P}=529,2 \text{ N}$. Ce masă ar avea un alt corp $m_2$, dacă greutatea lui pe Pământ $G_{2P}$ este egală cu greutatea primului corp pe suprafața Soarelui $G_{1S}$? (20 puncte)

## Solution

Prin calcul direct al raportului dintre cele două accelerații gravitaționale, obținem factorul de multiplicare pe care baremul îl rotunjește:
$$ g_S \approx g_P \cdot 28 \quad \left( \text{din } \frac{274}{9,8} \approx 27,959 \approx 28 \right) $$
Greutatea corpului doi pe Pământ este:
$$ G_{2P} = m_2 \cdot g_P $$
Greutatea corpului unu pe Soare este:
$$ G_{1S} = m_1 \cdot g_S = m_1 \cdot g_P \cdot 28 $$
Egalând cele două greutăți, conform cerinței problemei ($G_{1S} = G_{2P}$):
$$ m_1 \cdot g_P \cdot 28 = m_2 \cdot g_P $$
Prin simplificarea accelerației gravitaționale terestre $g_P$, obținem masa:
$$ m_2 = 28 \cdot m_1 = 28 \cdot 54 = 1512 \text{ kg} $$

*(Notă metodologică: Calculul direct exact ar fi $m_2 = \frac{54 \cdot 274}{9,8} \approx 1509,79 \text{ kg}$, dar modelul de evaluare oficial punctează rotunjirea raportului accelerațiilor la 28)*.
