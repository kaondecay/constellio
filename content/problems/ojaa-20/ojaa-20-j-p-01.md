---
id: ojaa-20-j-p-01
title: Măsurători la Burj Khalifa
contest: OJAA
year: 2020
round: Juniori
topics: [Spherical astronomy]
difficulty: 2
answer: a) 316 m, b) 44^\circ 24'
numericParts: [{"label": {"en": "a) Length of the building's shadow", "ro": "a) Lungimea umbrei clădirii"}, "value": 316.3, "unit": "m", "tolerance": 0.02}]
---

## Problem

Ca să scape de frigul iernii, Rita Veverița a plecat în vacanță la Dubai. Vizitând cea mai înaltă clădire din lume, Burj Khalifa (828 m), a observat că umbra unui băț de 1 m are o lungime de 38,2 cm.
a) Determinați lungimea umbrei clădirii. (10p)
b) Dacă măsurătorile sunt făcute în data de 21 decembrie, la amiază, care este latitudinea locului? (10p)

## Solution

**a)** Folosim asemănarea triunghiurilor formate de unghiul de incidență al razelor solare. Considerăm înălțimea bățului $h_{bat} = 100\text{ cm}$ și umbra sa $u_{bat} = 38,2\text{ cm}$. Înălțimea clădirii este $H = 828\text{ m} = 82800\text{ cm}$. Din asemănare avem:
$$ \frac{h_{bat}}{H} = \frac{u_{bat}}{U_{cladire}} $$
$$ U_{cladire} = H \cdot \frac{u_{bat}}{h_{bat}} = 828 \cdot \frac{38,2}{100} = 316,296\text{ m} \approx 316\text{ m} $$

**b)** La amiază, Soarele este la culminația superioară, iar înălțimea sa deasupra orizontului, $h$, poate fi aflată din unghiul format de umbră:
$$ \tan \theta = \frac{u_{bat}}{h_{bat}} = \frac{38,2}{100} = 0,382 $$
Unghiul $\theta$ (unghiul zenital) rezultă: $\theta \approx 20^\circ 54' 7''$.
Înălțimea Soarelui este $h = 90^\circ - \theta \approx 69^\circ 5' 53''$.
Data de 21 decembrie corespunde solstițiului de iarnă, când declinația Soarelui este $\delta = -23,5^\circ$.
Formula înălțimii la culminația superioară pentru observatorii situați la latitudini mai mari decât declinația este:
$$ h = 90^\circ - \varphi + \delta \implies \varphi = 90^\circ - h + \delta $$
Înlocuim unghiurile (folosind $\theta$ direct în locul lui $90^\circ - h$):
$$ \varphi = \theta - \delta = \theta - (-23,5^\circ) = 20^\circ 54' 7'' + 23^\circ 30' = 44^\circ 24' 7'' \approx 44^\circ 24' $$
