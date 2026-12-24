---
id: ojaa-11-j-s-p-01
title: Evoluția stelară către gigantă și telescoape
contest: OJAA
year: 2011
round: Juniori, Seniori
topics: [Instruments, Stellar physics, Photometry]
difficulty: 4
answer: a) -1,26; b) 3,158 \cdot 10^4 L_{\odot}; c) 8,90; d) \approx 4,3 M_{\odot} \text{ (baremul dă greșit }15,27 M_{\odot}\text{)}
numericParts: [{"label": {"en": "a) Absolute magnitude of the initial star", "ro": "a) Magnitudinea absolută a stelei inițiale"}, "value": -1.26, "unit": "mag", "toleranceAbs": 0.05}, {"label": {"en": "b) Luminosity of the giant", "ro": "b) Luminozitatea gigantei"}, "value": 31600, "unit": "L_\\odot"}, {"label": {"en": "c) Apparent magnitude of the giant", "ro": "c) Magnitudinea aparentă a gigantei"}, "value": 8.9, "unit": "mag", "toleranceAbs": 0.05}, {"label": {"en": "d) Mass of the giant (relation $L \\propto M^{3.8}$ or $L \\propto M^{3.5}$)", "ro": "d) Masa gigantei (relația $L \\propto M^{3{,}8}$ sau $L \\propto M^{3{,}5}$)"}, "value": 4.3, "unit": "M_\\odot", "range": [4.1, 5.1]}]
---

## Problem

O stea din secvența principală aflată la distanța $d=12\text{ Kpc}$ are magnitudinea aparentă egală cu magnitudinea limită a unui telescop newtonian cu diametrul $D=254\text{ mm}$.
Steaua se transformă într-o gigantă, timp în care temperatura ei va scădea de 3 ori și raza ei crește de 100 de ori.
a.) Să se calculeze magnitudinea absolută a stelei inițiale.
b.) Să se calculeze luminozitatea stelei aflată în starea de gigantă.
c.) Să se determine magnitudinea aparentă a stelei aflată în starea de gigantă.
d.) Să se exprime masa stelei gigante exprimată în mase solare.
Se consideră luminozitatea soarelui $L_\odot=3,86\cdot 10^{26}\text{ W}$, $M_\odot=4,76$ și diametrul pupilei observatorului $d=6\text{ mm}$.

## Solution

**Notă:** La d), rezultatul oficial $15,27 M_\odot$ este greșit: relația masă-luminozitate este valabilă pe secvența principală, deci trebuie folosită luminozitatea inițială $L_i \approx 255,9 L_\odot$, nu cea a gigantei. Rezultă $M' \approx 4,3 M_\odot$ (cu exponentul 3,8 din barem; cu exponentul 3,5, $\approx 4,9 M_\odot$). Căsuța de răspuns acceptă ambele valori.

**a)**
Magnitudinea limită a unui instrument vizual este dată de ecuația referitoare la ochiul liber, plus câștigul dat de diametrul obiectivului:
$m_e = 6 + 5 \log_{10} \frac{D}{d_{ochi}}$.
$m_e = 6 + 5 \log_{10} \frac{254\text{ mm}}{6\text{ mm}} = 14,13$.
Deci magnitudinea aparentă a stelei este $m = 14,13$.
Magnitudinea absolută a stelei ($M$) se calculează din modulul distanței:
$M = m + 5 - 5 \log_{10}(d_{pc})$
Cu $d = 12\text{ kpc} = 12000\text{ pc}$:
$M = 14,13 + 5 - 5 \log_{10}(12000) = 19,13 - 20,396 \approx -1,26$.

**b)**
Raportul luminozităților stelei inițiale și a Soarelui este:
$\frac{L_i}{L_\odot} = 10^{0,4(M_\odot - M)}$.
$L_i = L_\odot \cdot 10^{0,4(4,76 - (-1,26))} = L_\odot \cdot 10^{0,4(6,02)} = L_\odot \cdot 10^{2,408} \approx 255,85 L_\odot$.
Luminozitatea depinde de rază și temperatură:
$L_i = 4\pi R_i^2 \sigma T_i^4$
Pentru starea de gigantă (f), avem raza $R_f = 100 R_i$ și temperatura $T_f = T_i / 3$.
$\frac{L_f}{L_i} = \frac{R_f^2 T_f^4}{R_i^2 T_i^4} = \frac{(100 R_i)^2 (T_i/3)^4}{R_i^2 T_i^4} = \frac{100^2}{3^4} = \frac{10000}{81}$.
Deci, luminozitatea gigantei:
$L_f = \frac{10000}{81} L_i \approx \frac{10000}{81} \cdot 255,85 L_\odot \approx 3,158 \cdot 10^4 L_\odot$.

**c)**
Pentru gigantă, $L_f / L_\odot = 10^{0,4(M_\odot - M_f)}$.
$\log_{10}(3,158 \cdot 10^4) = 0,4(4,76 - M_f)$.
$4,4994 \approx 0,4(4,76 - M_f) \implies 4,76 - M_f \approx 11,248 \implies M_f = 4,76 - 11,248 \approx -6,48$.
Magnitudinea aparentă a gigantei va fi:
$m_f = M_f - 5 + 5 \log_{10}(d_{pc})$.
$m_f = -6,48 + 5 \log_{10}(12000) - 5 = -6,48 + 20,396 - 5 = 8,916 \approx 8,90$ (conform valorii intermediare exacte din barem).

**d)**
Baremul aplică relația masă-luminozitate cu exponentul 3,8, dar folosește în ea luminozitatea gigantei, $L_f$:
$$ \frac{L_f}{L_\odot} = \left(\frac{M'}{M_\odot}\right)^{3,8} \implies M' \approx 15,27 M_\odot $$

