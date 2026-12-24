---
id: ojaa-18-s-p-01
title: Steaua neutronică și pulsarul
contest: OJAA
year: 2018
round: Seniori
topics: [Stellar physics, Celestial mechanics]
difficulty: 4
answer: a) T_1 = 2 \cdot 10^{12} s, b) \rho > 3,53 \cdot 10^{10} kg/m^3 \text{ (baremul dă greșit }1,1083 \cdot 10^{11}\text{)}, c) \alpha \approx 4,05^\circ
numericParts: [{"label": {"en": "a) Initial period $T_1$", "ro": "a) Perioada inițială $T_1$"}, "value": 2e12, "unit": "s", "tolerance": 0.05}, {"label": {"en": "b) Limiting density of the pulsar", "ro": "b) Densitatea limită a pulsarului"}, "value": 3.53e10, "unit": "\\text{kg/m}^3", "tolerance": 0.05}, {"label": {"en": "c) Apex angle $\\alpha$ of a cone", "ro": "c) Unghiul $\\alpha$ de la vârful unui con"}, "value": 4.05, "unit": "°", "tolerance": 0.03}]
---

## Problem

Teoriile formării stelelor neutronice afirmă că acestea rezultă în urma exploziei unor stele gigant cu masă de aproximativ 8 ori masa Soarelui. Ca urmare a colapsului gravitațional câmpul magnetic al stelei crește de aproximativ $10^{12}$ ori față de a câmpul stelei inițiale, crescând totodată și viteza de rotație a stelei. Unele stele neutronice emit radiație electromagnetică, fiind detectate ca pulsari. Presupunem că o stea neutronică are perioada de rotație $T_2=2\text{ s}$ și inducția câmpului magnetic $B_2=10^{12} \cdot B_1$, unde $B_1$ este inducția magnetică a câmpului generat inițial de stea, fluxul magnetic rămâne constant.

a) Să se determine perioada de rotație $T_1$ a stelei din care provine pulsarul;
b) Care este densitatea maximă a pulsarului cunoscând $k=6,67 \cdot 10^{-11}\text{ Nm}^2/\text{kg}^2$, neglijând efectele cuantice.
c) Pulsarul aflat la mare distanță de Pământ, emite radiații numai prin doi poli diametrali opuși, formând un fascicul de emisie omogen de forma unui dublu con cu unghiul la vârf $\alpha$. Știind că între axa de rotație a pulsarului și axa de simetrie a fasciculelor conice emise există unghiul $\beta=45^\circ$ și presupunând cunoscută probabilitatea de detectare a pulsurilor față de observator $p=2A_P(r)/(4\pi r^2)=5\%$, determinați unghiul $\alpha$ al unui fascicul conic. Considerăm suma ariilor celor două pălării sferice $2A_P(r)$.

## Solution

**Notă:** La b), valoarea oficială $1,1083 \cdot 10^{11}\text{ kg/m}^3$ este greșită: baremul folosește $3\pi^2$ în loc de $3\pi$. Formula corectă $\rho > \dfrac{3\pi}{k T^2}$ dă $\rho > 3,53 \cdot 10^{10}\text{ kg/m}^3$, valoarea verificată de căsuța de răspuns.

**a)** Din conservarea fluxului magnetic suprafeței sferice, scriem $\phi = B_1 S_1 = B_2 S_2 = \text{ct}$. 
$$ B_1 \pi R_1^2 = B_2 \pi R_2^2 \implies \frac{R_1}{R_2} = \sqrt{\frac{B_2}{B_1}} = \sqrt{10^{12}} = 10^6 $$
Din conservarea momentului cinetic, $L = I_1 \omega_1 = I_2 \omega_2 = \text{ct}$.
$$ \frac{2}{5} m R_1^2 \frac{2\pi}{T_1} = \frac{2}{5} m R_2^2 \frac{2\pi}{T_2} \implies T_1 = T_2 \left(\frac{R_1}{R_2}\right)^2 $$
$$ T_1 = 2 \cdot (10^6)^2 = 2 \cdot 10^{12}\text{ s} $$

**b)** Rotația pulsarului în jurul axei proprii este limitată de densitatea lui. Pentru stabilitate la ecuator, forța de atracție gravitațională trebuie să depășească forța centrifugă:
$$ g > a_{cf} \implies \frac{k M}{R^2} > \omega^2 R \implies \frac{k M}{R^3} > \left(\frac{2\pi}{T}\right)^2 $$
Folosind $M = \frac{4\pi}{3} R^3 \rho$ obținem:
$$ \rho > \frac{3\pi}{k T^2} = \frac{3\pi}{6,67 \cdot 10^{-11} \cdot 2^2} \approx 3,53 \cdot 10^{10}\text{ kg/m}^3 $$

**c)** Suma ariilor descrise de emisie în spațiu poate fi corelată cu unghiurile geometrice. Aria pălăriei sferice vizibile are legătură cu unghiul fasciculului $\alpha$ și înclinarea $\beta$:
$$ p = \frac{2 A_p(r)}{4\pi r^2} $$
Se consideră $A_p(r) = 2\pi r (h - H)$, unde se extrag limitele din vizibilitatea conică de-a lungul rotației $H = r - r \cos(\beta - \frac{\alpha}{2})$ și $h = r - r \cos(\beta + \frac{\alpha}{2})$.
$$ A_p(r) = 2\pi r^2 \left[ \cos\left(\beta - \frac{\alpha}{2}\right) - \cos\left(\beta + \frac{\alpha}{2}\right) \right] $$
Transformând prin formule trigonometrice (diferență de cosinusuri):
$$ \cos\left(\beta - \frac{\alpha}{2}\right) - \cos\left(\beta + \frac{\alpha}{2}\right) = 2 \sin(\beta) \sin\left(\frac{\alpha}{2}\right) $$
Probabilitatea de detectare devine:
$$ p = 2 \sin(\beta) \sin\left(\frac{\alpha}{2}\right) $$
Pentru $\beta = 45^\circ$ (unde $\sin(45^\circ) = \frac{\sqrt{2}}{2}$) și $p = 0,05$:
$$ \sin\left(\frac{\alpha}{2}\right) = \frac{0,05}{2\sin(45^\circ)} = \frac{0,05}{\sqrt{2}} \approx 0,0354 \implies \alpha \approx 4,05^\circ $$
(Baremul obține $\approx 4,06^\circ$ deoarece rotunjește $\sqrt{2} \approx 1,41$.)
