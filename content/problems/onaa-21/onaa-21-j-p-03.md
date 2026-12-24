---
id: onaa-21-j-p-03
title: Nave cosmice
contest: ONAA
year: 2021
round: Juniori
topics: [Celestial mechanics]
difficulty: 4
answer: a) $\dfrac{m}{M} = \dfrac{\sqrt{3}-\sqrt{2}}{\sqrt{3}\,(\sqrt{2}-1)} \approx 0{,}44$; b) $\Delta v = \sqrt{g_{0L}R_L}\,(\sqrt{2}-1)$; c) $\eta = \dfrac{\Delta v}{v_r + \Delta v}$
numericParts: [{"label": {"en": "a) Ratio $m/M$", "ro": "a) Raportul $m/M$"}, "value": 0.443, "tolerance": 0.03}]
---

## Problem

(20 puncte)

**A. Stația interplanetară**

Un satelit, $S$, purtător al unei stații interplanetare, $s$, evoluează în jurul Pământului pe o orbită circulară cu raza $2R$, unde $R$ este raza Pământului. La un anumit moment, de pe satelitul $S$ se lansează stația interplanetară, $s$, spre o altă planetă, evoluând pe o orbită parabolică, având centrul Pământului în focar, după care satelitul $S$ își continuă evoluția în jurul Pământului pe o orbită eliptică tangentă la suprafața Pământului în punctul diametral opus punctului de start al stației interplanetare.

a) (10 puncte) Să se determine raportul dintre masa stației interplanetare și masa satelitului purtător, $m/M$.

**B. Navă cosmică spre Lună**

O navă cosmică se apropie de Lună pe o traiectorie parabolică, aproape tangentă la suprafața Lunii. Pentru trecerea pe o orbită circulară joasă (foarte apropiată de suprafața Lunii), în momentul apropierii maxime de Lună se cuplează un motor de frânare.

b) (7 puncte) Să se determine variația vitezei navei pentru reușita acestei manevre. Accelerația căderii libere pe suprafața Lunii este $g_{0L}$ și raza Lunii este $R_L$.

c) (3 puncte) Să se stabilească ce procent, $\eta$, din masa inițială a navei o reprezintă masa combustibilului ars, dacă motorul de frânare, într-un timp foarte scurt, aruncă toate produsele arderii spre înainte, cu viteza relativă $v_r$ față de nava cosmică, aflată pe orbita parabolică, în momentul apropierii maxime față de suprafața Lunii.

## Solution

**a)** Notăm $c = \sqrt{\dfrac{KM_P}{R}}$. Pe orbita circulară de rază $2R$ viteza este $u = \sqrt{\dfrac{KM_P}{2R}} = \dfrac{c}{\sqrt{2}}$.

Pentru satelitul $S$, după desprinderea stației, orbita este elipsă cu apogeul la $2R$ (punctul de start) și perigeul la $R$. Conservarea momentului cinetic: $Mw\cdot 2R = Mw'\cdot R$, deci $w' = 2w$. Conservarea energiei:
$$\frac{w^2}{2} - K\frac{M_P}{2R} = \frac{w'^2}{2} - K\frac{M_P}{R} \;\Rightarrow\; \frac{3w^2}{2} = \frac{KM_P}{2R} \;\Rightarrow\; w = \frac{c}{\sqrt{3}}.$$
Stația $s$ pleacă pe o parabolă (energie totală nulă) din punctul de rază $2R$: $\dfrac{mv^2}{2} - K\dfrac{mM_P}{2R} = 0$, deci $v = c$.

Conservarea impulsului la desprindere (toate vitezele sunt coliniare): $(m + M)u = mv + Mw$, de unde
$$\frac{m}{M} = \frac{u - w}{v - u} = \frac{\dfrac{1}{\sqrt{2}} - \dfrac{1}{\sqrt{3}}}{1 - \dfrac{1}{\sqrt{2}}} = \frac{\sqrt{3}-\sqrt{2}}{\sqrt{3}\,(\sqrt{2}-1)} \approx 0{,}44.$$
(Baremul oficial indică, după corectura scrisă de mână, valoarea $\approx 0{,}44$; cifra $0{,}78$ din forma tipărită provine dintr-o simplificare greșită a fracției.)

**b)** Pe traiectoria parabolică energia totală este nulă: $\dfrac{mv_{II}^2}{2} - K\dfrac{mM_L}{R_L} = 0$, deci $v_{II} = \sqrt{2g_{0L}R_L}$ (a doua viteză cosmică). Pe orbita circulară joasă viteza este prima viteză cosmică, $v_I = \sqrt{g_{0L}R_L}$. Variația (scăderea) de viteză necesară este
$$\Delta v = v_{II} - v_I = \sqrt{g_{0L}R_L}\,(\sqrt{2}-1).$$

**c)** Fie $M_0$ masa inițială a navei și $m$ masa combustibilului ars, aruncat înainte cu viteza relativă $v_r$ față de navă. Conservarea impulsului față de un sistem solidar cu Luna:
$$M_0 v_{II} = (M_0 - m)v_I + m\,v, \qquad v - v_{II} = v_r .$$
Rezultă $(M_0 - m)(v_{II} - v_I) = m v_r$, adică $(M_0 - m)\Delta v = m v_r$, deci
$$\eta = \frac{m}{M_0} = \frac{\Delta v}{v_r + \Delta v} = \frac{\sqrt{g_{0L}R_L}\,(\sqrt{2}-1)}{v_r + \sqrt{g_{0L}R_L}\,(\sqrt{2}-1)}$$
(procentul se obține înmulțind cu $100$).
