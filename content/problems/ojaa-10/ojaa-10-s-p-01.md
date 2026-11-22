---
id: ojaa-10-s-p-01
title: Magnitudinea roiului de stele
contest: OJAA
year: 2010
round: Seniori
topics: [Photometry, Stellar Clusters, Mass-Luminosity Relation]
difficulty: 4
answer: m = 4,63
---

## Problem

Într-un roi de dimensiuni unghiulare reduse s-au numarat 101 stele. Studiindu-se cu atenție roiul s-a observat că stelele au mase în progresie aritmetica, cea mai mică masă fiind $M = M_\odot$ iar cea mai mare masă $M = 1,1 M_\odot$. Se cere să se calculeze magnitudinea aparentă a roiului. Se cunosc: masa Soarelui $M_\odot = 1,99 \cdot 10^{30}\text{ kg}$, luminozitatea Soarelui $L_\odot = 3,85 \cdot 10^{26}\text{ W}$, magnitudinea absolută a Soarelui $M_{\text{abs}\odot} = 4.83$, paralaxa roiului $\pi = 0,01''$. Pentru $x \ll 1$ se poate folosi formula de aproximare $(1+x)^n \cong 1+nx$, $n \in \mathbb{R}$.

## Solution

Din relația masă-luminozitate pentru stele din secvența principală:
$L \propto M^{3,8}$ (1) și $L_\odot \propto M_\odot^{3,8}$ (2).
Împărțind relațiile (1) și (2) obținem:
$$ L = \left( \frac{M}{M_\odot} \right)^{3,8} \cdot L_\odot $$
Sunt 101 stele cu mase cuprinse între $M_1 = M_\odot$ și $M_{101} = 1,1 M_\odot$. Cum sunt în progresie aritmetică, rația $\Delta M$ este:
$$ M_{101} = M_1 + 100 \Delta M \implies M_\odot + 100 \Delta M = 1,1 M_\odot \implies 100 \Delta M = 0,1 M_\odot \implies \Delta M = \frac{M_\odot}{1000} $$
Luminozitățile succesive ale stelelor:
$L_1 = L_\odot$
$L_2 = \left( 1 + 1 \cdot \frac{1}{1000} \right)^{3,8} L_\odot \cong \left( 1 + 3,8 \cdot \frac{1}{1000} \right) L_\odot$
$L_3 = \left( 1 + 2 \cdot \frac{1}{1000} \right)^{3,8} L_\odot \cong \left( 1 + 3,8 \cdot 2 \cdot \frac{1}{1000} \right) L_\odot$
...
$L_{101} = \left( 1 + 100 \cdot \frac{1}{1000} \right)^{3,8} L_\odot \cong \left( 1 + 3,8 \cdot 100 \cdot \frac{1}{1000} \right) L_\odot$
Luminozitatea totală a roiului $L_{roi} = L_1 + L_2 + \dots + L_{101}$.
$$ L_{roi} = \sum_{k=0}^{100} \left( 1 + k \cdot 3,8 \cdot \frac{1}{1000} \right) L_\odot = \left[ 101 + \frac{100 \cdot 101}{2} \cdot 3,8 \cdot \frac{1}{1000} \right] L_\odot $$
Calculând suma: $\frac{100 \cdot 101}{2} = 5050$. Apoi $5050 \cdot 3,8 / 1000 = 19,19$.
$$ L_{roi} = (101 + 19,19) L_\odot = 120,19 \cdot L_\odot $$

Pentru a găsi magnitudinea absolută a roiului ($M^{abs}$):
$$ \log \frac{L_{roi}}{L_\odot} = -0,4 (M^{abs} - M_{\text{abs}\odot}) $$
$$ \log(120,19) \approx 2,0799 = -0,4 (M^{abs} - 4,83) \implies M^{abs} - 4,83 = -5,199 \implies M^{abs} = -0,37 $$
Magnitudinea aparentă $m$ se află din modulul distanței:
$$ M^{abs} = m + 5 + 5 \log \pi $$
$$ m = M^{abs} - 5 - 5 \log \pi $$
Pentru $\pi = 0,01''$, $\log \pi = -2$.
$$ m = -0,37 - 5 - 5(-2) = -0,37 - 5 + 10 = 4,63 $$

