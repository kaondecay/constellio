---
id: ojaa-26-s-p-02
title: Fuziune în Soare
contest: OJAA
year: 2026
round: Seniori
topics: [Stellar physics]
difficulty: 3
answer: a) 1.26 \times 10^{44} \text{ J}, b) \approx 10.5 \times 10^9 \text{ ani}, c) X \approx 56.4\%, Y \approx 43.6\%
numericParts: [{"label": {"en": "a) Total energy $E_{tot}$", "ro": "a) Energia totală $E_{tot}$"}, "value": 1.26e44, "unit": "J", "tolerance": 0.03}, {"label": {"en": "b) Lifetime $\\tau$", "ro": "b) Timpul de viață $\\tau$"}, "value": 1.05e10, "unit": "ani", "tolerance": 0.03}, {"label": {"en": "c) Mass fraction of hydrogen", "ro": "c) Fracțiunea masică de hidrogen"}, "value": 56.4, "unit": "%", "toleranceAbs": 0.6}, {"label": {"en": "c) Mass fraction of helium", "ro": "c) Fracțiunea masică de heliu"}, "value": 43.6, "unit": "%", "toleranceAbs": 0.6}]
---

## Problem

Soarele își petrece cea mai mare parte a vieții în secvența principală, menținând o luminozitate constantă $L_\odot = 3.8 \times 10^{26}\text{ W}$. În această etapă, stabilitatea stelei este asigurată de fuziunea hidrogenului în heliu,
$$ 4~^1_1\text{H} \longrightarrow ^4_2\text{He} + 2\text{e}^+ + 2\nu_e + 2\gamma + Q $$
proces care are loc exclusiv în nucleul central și transformă masa în energie cu un randament $\epsilon = 0.70\%$. Se cunosc masa totală a Soarelui, $M_\odot = 2.0 \times 10^{30}\text{ kg}$, și vârsta Soarelui, $\tau_\odot = 4.6$ miliarde de ani. Se presupune că la începutul vieții Soarelui, nucleul era format integral din hidrogen conținând $f_n = 10\%$ din masa totală a Soarelui.

a) (3p) Calculați energia totală, $E_{tot}$, disponibilă în nucleu prin conversia hidrogenului.
b) (3p) Determinați timpul de viață, $\tau$, al Soarelui pe secvența principală. Exprimați rezultatul în ani.
c) (4p) Considerând poziția actuală a Soarelui pe secvența principală, determinați fracțiunile masice de hidrogen și heliu din nucleul Soarelui în acest moment.

## Solution

**a)** Masa de hidrogen disponibilă efectiv pentru fuziune în nucleu este:
$$ M_H = f_n M_\odot $$
Energia totală eliberată, ținând cont de randamentul fuziunii, este:
$$ E_{tot} = M_H \cdot \epsilon \cdot c^2 = f_n M_\odot \epsilon c^2 $$
$$ E_{tot} = 0.1 \times (2.0 \times 10^{30}\text{ kg}) \times 0.007 \times (3 \times 10^8\text{ m/s})^2 \approx 1.26 \times 10^{44}\text{ J} $$

**b)** Timpul total de viață este raportul dintre energia totală eliberată și rata de consum (luminozitatea):
$$ \tau = \frac{E_{tot}}{L_\odot} = \frac{1.26 \times 10^{44}\text{ J}}{3.8 \times 10^{26}\text{ W}} \approx 3.31 \times 10^{17}\text{ s} $$
Transformând în ani:
$$ \tau = \frac{3.31 \times 10^{17}}{365.25 \times 24 \times 3600} \approx 10.5 \times 10^9\text{ ani} $$

**c)** Energia totală radiată de Soare până în prezent ($E_{rad}$) este:
$$ E_{rad} = L_\odot \tau_\odot $$
Defectul de masă corespunzător acestei energii este $\Delta m = \frac{L_\odot \tau_\odot}{c^2}$.
Masa de hidrogen care a trebuit să fuzioneze este:
$$ M_{H,cons} = \frac{\Delta m}{\epsilon} = \frac{L_\odot \tau_\odot}{\epsilon c^2} $$
Masa de hidrogen rămasă acum în nucleu este:
$$ M_H = f_n M_\odot - \frac{L_\odot \tau_\odot}{\epsilon c^2} \approx 1.1244 \times 10^{29}\text{ kg} $$
Masa de heliu produsă (luând în calcul pierderea de masă) este:
$$ M_{He} = M_{H,cons}(1 - \epsilon) = \frac{L_\odot \tau_\odot (1 - \epsilon)}{\epsilon c^2} \approx 0.8695 \times 10^{29}\text{ kg} $$
Masa actuală a nucleului este:
$$ M_{nucl} = M_H + M_{He} = f_n M_\odot - \frac{L_\odot \tau_\odot}{c^2} \approx 1.9939 \times 10^{29}\text{ kg} $$
Fracțiunile masice sunt:
$$ X = \frac{M_H}{M_{nucl}} \approx \frac{1.1244}{1.9939} \approx 56.4\% $$
$$ Y = \frac{M_{He}}{M_{nucl}} \approx \frac{0.8695}{1.9939} \approx 43.6\% $$
