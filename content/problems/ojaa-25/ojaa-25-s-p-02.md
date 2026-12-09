---
id: ojaa-25-s-p-02
title: Forța mareică
contest: OJAA
year: 2025
round: Seniori
topics: [Celestial Mechanics, Tides]
difficulty: 4
answer: F \approx 0,824 \cdot 10^{-6} \text{ N}
---

## Problem

Ce forță mareică exercită Luna asupra unei mase $m=1\text{ kg}$ de apă de pe suprafața oceanului planetar, orientată la $\alpha=45^\circ$ față de direcția Lună - Pământ ($d=3,78 \cdot 10^8\text{ m}$)?

## Solution

Studiind punctul material aflat pe suprafața Pământului, observăm că forța rezultantă mareică depinde de unghiul $\phi$ sub care se află masa de apă față de axa Pământ-Lună. Aproximând interacțiunea diferențială (unde $D \gg R_p \cos\phi$), forța mareică de-a lungul razei Pământului se exprimă ca diferența forțelor gravitaționale.
Valoarea forței mareice într-o aproximație standard este dată de:
$$ F = \frac{2 K m M_L}{D^2} \cdot \frac{R_p}{D} \cos\phi = \frac{2 K m M_L}{D^3} R_p \cos\phi $$
Înlocuind constantele cunoscute ($K = 6,67 \cdot 10^{-11}\text{ N m}^2/\text{kg}^2$, $M_L = 7,43 \cdot 10^{22}\text{ kg}$, $R_p = 6370000\text{ m}$):
$$ F = \frac{2 \cdot 6,67 \cdot 10^{-11} \cdot 1 \cdot 7,43 \cdot 10^{22} \cdot 6370000}{(3,78 \cdot 10^8)^3} \cdot \frac{\sqrt{2}}{2} \approx 0,8240745 \cdot 10^{-6}\text{ N} $$
