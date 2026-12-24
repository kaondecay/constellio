---
id: ojaa-24-s1-p-02
title: Analiza unui roi globular de stele
contest: OJAA
year: 2024
round: Seniori 1
topics: [Stellar physics, Photometry, Galaxies]
difficulty: 4
answer: a) 40\text{ mm}, b) \approx 316228\text{ pc}, c) m \approx 4,06 m_S, d) \approx 11,9\text{ pc}
numericParts: [{"label": {"en": "a) Minimum diameter", "ro": "a) Diametrul minim"}, "value": 40.1, "unit": "mm", "tolerance": 0.05}, {"label": {"en": "b) Distance to the cluster", "ro": "b) Distanța până la roi"}, "value": 316200, "unit": "pc", "tolerance": 0.05}, {"label": {"en": "c) Mass of a star (relation $L \\propto M^{3.5}$)", "ro": "c) Masa unei stele (relația $L \\propto M^{3{,}5}$)"}, "value": 4.07, "unit": "M_\\odot", "tolerance": 0.05}, {"label": {"en": "d) Mean distance between two stars", "ro": "d) Distanța medie dintre două stele"}, "value": 11.9, "unit": "pc", "range": [9.3, 12.2]}]
---

## Problem

Se observă un roi globular sferic, format din aproximativ $100\ 000$ de stele, presupuse toate identice. Analizele arată că stelele au clasa spectrală A0V (corespunzătoare temperaturii superficiale de $7200\text{K}$ și a magnitudinii absolute $M = -0,5$). Magnitudinea aparentă a roiului este $m_r = 9,5$, iar diametrul său unghiular (așa cum este observat de pe Pământ) este $\theta = 6'$. Magnitudinea absolută a Soarelui este $M_S = 4,83$.
a) (10 puncte) Care este diametrul minim al unui instrument optic prin care putem observa acest roi? Se consideră că ochiul uman poate distinge o stea de magnitudine $m_0 = 6$, când diametrul maxim al pupilei este de $\pi_{ochi} = 8\text{mm}$.
b) (10 puncte) Determinați distanța de la Pământ la acest roi globular.
c) (5 puncte) Estimați masa unei astfel de stea.
d) (5 puncte) Presupunând o distribuție omogenă, calculați distanța medie dintre două stele.

## Solution

**a)** Magnitudinea limită a unui instrument optic de diametru $D$ (comparativ cu ochiul de diametru $\pi_{ochi}$) este dată de formula fluxurilor:
$$ m_{lim} = m_0 + 5 \log_{10}\left(\frac{D}{\pi_{ochi}}\right) \implies D = \pi_{ochi} \cdot 10^{0,2(m_{lim} - m_0)} $$
Pentru ca roiul să fie vizibil (la limita observației), instrumentul trebuie să atingă măcar magnitudinea roiului ($m_r \le m_{lim}$). 
$$ D \ge 8\text{ mm} \cdot 10^{0,2(9,5 - 6)} = 8\text{ mm} \cdot 10^{0,7} \approx 40\text{ mm} $$

**b)** Notăm cu $M_r$ magnitudinea absolută totală a roiului și cu $L$ luminozitatea unei singure stele. Luminozitatea roiului este $L_r = 100\ 000 \cdot L$. Folosind relația luminozitate-magnitudine:
$$ 100\ 000 = \frac{L_r}{L} = 10^{0,4(M - M_r)} $$
$$ M_r = M - \frac{1}{0,4} \log_{10}(100\ 000) = -0,5 - 2,5(5) = -13 $$
Aplicând formula lui Pogson pentru modulul distanței:
$$ M_r = m_r + 5 - 5 \log_{10} d \implies -13 = 9,5 + 5 - 5 \log_{10} d $$
$$ 5 \log_{10} d = 27,5 \implies \log_{10} d = 5,5 \implies d = 10^{5,5} \text{ pc} \approx 316228 \text{ pc} $$

**c)** Aplicând raportul de luminozități pentru o stea din roi și Soare:
$$ \frac{L}{L_S} = 10^{0,4(M_S - M)} = 10^{0,4(4,83 - (-0,5))} = 10^{0,4(5,33)} \approx 135,52 $$
Fiind stele de secvență principală (A0V), putem estima masa folosind relația masă-luminozitate empirică (exponent standard 3,5):
$$ \frac{L}{L_S} = \left(\frac{m}{m_S}\right)^{3,5} $$
$$ \frac{m}{m_S} = \sqrt[3,5]{135,52} \approx 4,06 \implies m \approx 4,06 m_S $$

**d)** Fie $r$ raza fizică a roiului stelar. Se obține din diametrul unghiular ($\theta = 6' \implies$ unghiul semideschiderii $\theta/2 = 3'$):
$$ r = d \sin\left(\frac{\theta}{2}\right) \approx 316228 \text{ pc} \cdot \sin(3') \approx 276 \text{ pc} $$
Pentru o distribuție omogenă, considerăm că volumul total este suma unor sfere de partiție (rază $\delta$) asociate fiecărei stele. Suma acestora dă volumul roiului (densitate de ambalare idealizată). 
Deoarece $V \propto r^3$, raza volumului alocat fiecărei stele este:
$$ \delta = \frac{r}{\sqrt[3]{N_{stele}}} = \frac{276\text{ pc}}{\sqrt[3]{100\ 000}} \approx 5,95 \text{ pc} $$
Distanța medie dintre două stele alăturate este considerată a fi de un diametru complet al acestor celule elementare, adică $2\delta \approx 11,9 \text{ pc}$.
