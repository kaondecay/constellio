---
id: ojaa-26-s-p-01
title: Ziua Astronomică
contest: OJAA
year: 2026
round: Seniori
topics: [Spherical astronomy, Time]
difficulty: 4
answer: (a) \sin h = \sin \varphi \sin \delta + \cos \varphi \cos \delta \cos H, (b) \Delta t_{ras} = \frac{H_1 - H_2}{15^\circ}, (c) \tau(\varphi, \delta) = \frac{2}{15^\circ} \arccos(-\tan \varphi \tan \delta), (d) \varphi \approx 47.6^\circ
numericParts: [{"label": {"en": "d) Latitude $\\varphi$", "ro": "d) Latitudinea $\\varphi$"}, "value": 47.6, "unit": "°", "toleranceAbs": 0.5}]
---

## Problem

Radu observă Soarele din emisfera nordică la o latitudine geografică necunoscută. Acesta dorește să analizeze fenomene legate de răsăritul/apusul Soarelui și durata unei zile. Se neglijează refracția atmosferică. Diametrul unghiular al Soarelui este $\theta_\odot = 32'$, iar înclinarea axei Pământului este $\epsilon = 23.44^\circ$. Notăm cu $h$ înălțimea Soarelui deasupra orizontului, cu $H$ unghiul orar, iar cu $\delta$ declinația. Se consideră viteza unghiulară a rotației Pământului $15^\circ/h$.

(a) (1p) Determinați o relație trigonometrică între $h$, $\delta$, $H$, $\varphi$.
(b) (3p) Considerăm că răsăritul începe la primul contact al discului solar cu orizontul și se termină când ultimul punct al discului trece deasupra orizontului. Determinați durata răsăritului în funcție de $\varphi$, $\delta$ și $\theta_\odot$.
(c) (2p) Considerând Soarele punct material pe cer ($\theta_\odot = 0$), determinați durata zilei astronomice (intervalul de timp în care centrul Soarelui se află deasupra orizontului).
(d) (4p) Radu măsoară diferența dintre durata zilei astronomice la solstițiul de vară și cea la solstițiul de iarnă:
$\Delta T = T_{vara} - T_{iarna} = 7\text{h } 34\text{ min}$.
Ajutați-l pe Radu să determine latitudinea $\varphi$ a locului unde se află.
În cazul în care este nevoie se va folosi identitatea $\arccos(-u) = 180^\circ - \arccos(u)$.

## Solution

**(a)** Relația fundamentală se obține aplicând teorema cosinusului în triunghiul sferic Polul Nord Ceresc - Zenit - Soare:
$$ \sin h = \sin \varphi \sin \delta + \cos \varphi \cos \delta \cos H $$

**(b)** Rezolvând relația anterioară după $\cos H$:
$$ \cos H = \frac{\sin h - \sin \varphi \sin \delta}{\cos \varphi \cos \delta} $$
Raza unghiulară a Soarelui este $\theta_\odot/2$. La răsărit, centrul Soarelui nu este la $h=0$:
- Începutul răsăritului (marginea superioară pe orizont): $h = -\theta_\odot/2$.
- Sfârșitul răsăritului (marginea inferioară pe orizont): $h = +\theta_\odot/2$.
Definim unghiurile orare (ca mărimi pozitive) corespunzătoare:
$$ H_1 = \arccos\left(\frac{\sin(-\theta_\odot/2) - \sin \varphi \sin \delta}{\cos \varphi \cos \delta}\right) $$
$$ H_2 = \arccos\left(\frac{\sin(+\theta_\odot/2) - \sin \varphi \sin \delta}{\cos \varphi \cos \delta}\right) $$
Variația unghiului orar este $\Delta H = H_1 - H_2$. Durata în timp este:
$$ \Delta t_{ras} = \frac{H_1 - H_2}{15^\circ/\text{h}} $$

**(c)** Dacă $\theta_\odot = 0$, Soarele este pe orizont la $h=0$. Din relație rezultă:
$$ 0 = \sin \varphi \sin \delta + \cos \varphi \cos \delta \cos H_0 \implies \cos H_0 = -\tan \varphi \tan \delta $$
Variația totală este $2H_0$, deci durata zilei astronomice este:
$$ \tau(\varphi, \delta) = \frac{2}{15^\circ/\text{h}} \arccos(-\tan \varphi \tan \delta) $$

**(d)** La solstiții avem $\delta = \pm\epsilon$. Unghiurile orare la apus sunt:
$$ H_{vara} = \arccos(-\tan \varphi \tan \epsilon) $$
$$ H_{iarna} = \arccos(-\tan \varphi \tan(-\epsilon)) = \arccos(\tan \varphi \tan \epsilon) $$
Folosind identitatea dată: $H_{vara} = 180^\circ - H_{iarna}$.
Diferența duratelor zilei este:
$$ \Delta\tau = \tau_{vara} - \tau_{iarna} = \frac{2(H_{vara} - H_{iarna})}{15^\circ/\text{h}} = \frac{2(180^\circ - 2H_{iarna})}{15^\circ/\text{h}} $$
$$ 15^\circ \cdot \Delta\tau = 360^\circ - 4H_{iarna} \implies H_{iarna} = \frac{360^\circ - 15^\circ \Delta\tau}{4} $$
Numeric, $\Delta\tau = 7\text{h } 34\text{ min} = 7 + 34/60 \text{ h} \approx 7.5667\text{ h}$.
$$ H_{iarna} = \frac{360^\circ - 15^\circ \times 7.5667}{4} = \frac{360^\circ - 113.5^\circ}{4} = 61.625^\circ $$
Din expresia unghiului orar: $\tan \varphi \tan \epsilon = \cos H_{iarna} \implies \tan \varphi = \frac{\cos H_{iarna}}{\tan \epsilon}$.
$$ \tan \varphi \approx \frac{0.476}{0.4335} \approx 1.10 \implies \varphi \approx 47.6^\circ $$
