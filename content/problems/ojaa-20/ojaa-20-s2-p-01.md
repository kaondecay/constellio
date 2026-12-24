---
id: ojaa-20-s2-p-01
title: Călătorie interplanetară în sistemul PSR B1257+12 (adaptare teoretică)
contest: OJAA
year: 2020
round: Seniori 2
topics: [Celestial mechanics, Planetary science, Radiation]
difficulty: 4
answer: a) a = \sqrt{1-\alpha} \frac{R_{stea} T_{stea}^2}{2(273,15+t)^2}, b) a_1 = 12,5 UA, a_2 = 23,5 UA, c) y = 32,1^\circ \text{ (baremul dă greșit }28^\circ\text{)}, d) a_{nava} = 18 UA, e_{nava} = 0,31, T_{nava} = 31,2 ani, e) (formule în rezolvare), f) 132^\circ, g) \lambda_{Stea} = 213 nm (ultraviolet)
numericParts: [{"label": "b) $a_1$ (Alfetus)", "value": 12.59, "unit": "UA", "tolerance": 0.03}, {"label": "b) $a_2$ (Betadana)", "value": 23.49, "unit": "UA", "tolerance": 0.03}, {"label": {"en": "c) Greatest elongation of Alfetus", "ro": "c) Elongația maximă a planetei Alfetus"}, "value": 32.2, "unit": "°", "toleranceAbs": 0.6}, {"label": {"en": "d) Semi-major axis of the ellipse", "ro": "d) Semiaxa mare a elipsei"}, "value": 18.04, "unit": "UA", "tolerance": 0.03}, {"label": {"en": "d) Eccentricity of the ellipse", "ro": "d) Excentricitatea elipsei"}, "value": 0.302, "range": [0.29, 0.32]}, {"label": {"en": "d) Period of the ellipse", "ro": "d) Perioada elipsei"}, "value": 31.27, "unit": "ani", "tolerance": 0.03}, {"label": {"en": "f) Angle between Betadana and Alfetus at launch", "ro": "f) Unghiul dintre Betadana și Alfetus la lansare"}, "value": 131, "unit": "°", "range": [127, 134]}, {"label": {"en": "g) Wavelength of maximum sensitivity", "ro": "g) Lungimea de undă de sensibilitate maximă"}, "value": 213, "unit": "nm", "tolerance": 0.02}]
---

## Problem

Existența planetelor în jurul altor stele și a vieții extraterestre a fascinat umanitatea un timp foarte îndelungat. În problema de față vom analiza un sistem planetar teoretic format din două planete telurice cu raze $R_1$ (planeta Alfetus) și respectiv $R_2$ (planeta Betadana) care se rotesc în jurul unei stele de tip B cu temperatura suprafeței de 15000 K, masa de $6M_{Soare}$ și raza de $4R_{Soare}$, unde $R_{Soare}=696340$ km.
Zona de habitabilitate este definită ca fiind regiunea în jurul unei stele unde o planetă asemănătoare Pământului poate menține apă lichidă pe suprafața ei. Pentru scopul problemei noastre, temperatura minimă este $t_{min}=0^\circ C$ iar temperatura maximă este $t_{max}=100^\circ C$.

a) Consideră o planetă cu albedoul $\alpha$ care emite radiație ca un corp negru. Rotația planetei în jurul axei proprii este suficient de rapidă pentru a considera că încălzirea planetei se realizează uniform. Calculează rază orbitei circulare a planetei în jurul stelei pentru care pe planetă se menține temperatura $t$ constantă (exprimată aici în $^\circ C$).
b) Planetele din sistemul de mai sus au albedourile $\alpha_1=\alpha_2=0,3$. Calculează razele orbitelor circulare $a_1$ respectiv $a_2$ ale celor două planete în jurul stelei centrale, astfel încât temperatura de pe planeta Alfetus să aibă valoarea $t_{max}$, iar temperatura de pe planeta Betadana să aibă valoarea $t_{min}$.
c) Calculează elongația maximă estică / vestică a planetei Alfetus văzută de pe Betadana.
d) Pe planetă se încearcă dezvoltarea unui turism interplanetar tropical: nave de "croazieră" care călătoresc pe o elipsă de pe Betadana pe Alfetus. Calculează semiaxa mare, excentricitatea și perioada unei astfel de elipse.
e) Care este variația de viteză necesară intrării navei pe orbita eliptică de pe orbita circulară a planetei Betadana? Care este variația de viteză necesară pentru a ateriza pe Alfetus? (Se consideră că aterizarea se realizează când viteza navei este egală cu viteza planetei pe orbită și se neglijează rotația proprie a planetelor, lăsați răspunsurile sub formă de formulă.)
f) Care este unghiul dintre Betadana și Alfetus la momentul lansării navei de croazieră?
g) Știind că ochii pământenilor s-au dezvoltat să aibă sensibilitatea maximă la o lungime de undă de 553 nm, calculează la ce lungime de undă au sensibilitatea maximă ochii Alfetienilor și Betadenierilor și menționează în ce parte a spectrului electromagnetic se găsește. (Se dă $T_{Soare}=5778K$.)

## Solution

**Notă:** La c), rezultatul oficial $28^\circ$ este greșit: baremul folosește $\tan y = a_1/a_2$ în loc de $\sin y = a_1/a_2$. Corect, $y = \arcsin(12,5/23,5) \approx 32,1^\circ$, valoarea verificată de căsuța de răspuns.

**a)** Energia în unitatea de timp (luminozitatea incidentă) care ajunge de la stea pe suprafața planetei este:
$$ L_{inc} = \frac{L_{stea}}{4\pi a^2} \pi R^2 $$
unde $L_{stea} = 4\pi R_{stea}^2 \sigma T_{stea}^4$.
Cantitatea absorbită este:
$$ L_{abs} = (1-\alpha)L_{inc} = (1-\alpha) 4\pi R_{stea}^2 \sigma T_{stea}^4 \frac{1}{4\pi a^2} \pi R^2 = (1-\alpha) R_{stea}^2 \sigma T_{stea}^4 \frac{\pi R^2}{a^2} $$
Planeta emite radiație ca și un corp negru pe întreaga suprafață:
$$ L_{emis} = 4\pi R^2 \sigma T^4 $$
La echilibru termic ($L_{abs} = L_{emis}$):
$$ (1-\alpha) R_{stea}^2 \sigma T_{stea}^4 \frac{\pi R^2}{a^2} = 4\pi R^2 \sigma T^4 $$
$$ T^4 = \frac{(1-\alpha) R_{stea}^2 T_{stea}^4}{4 a^2} \implies a = \sqrt{1-\alpha} \frac{R_{stea} T_{stea}^2}{2T^2} $$
Înlocuind $T = 273,15 + t$, obținem:
$$ a = \sqrt{1-\alpha} \frac{R_{stea} T_{stea}^2}{2(273,15 + t)^2} $$

**b)** Aplicând formula de la punctul a) cu $\alpha = 0,3$:
Pentru Alfetus ($t_{max} = 100^\circ C$):
$$ a_1 = \sqrt{1-0,3} \frac{R_{stea} T_{stea}^2}{2(273,15 + 100)^2} \implies a_1 = 12,5\text{ UA} $$
Pentru Betadana ($t_{min} = 0^\circ C$):
$$ a_2 = \sqrt{1-0,3} \frac{R_{stea} T_{stea}^2}{2(273,15 + 0)^2} \implies a_2 = 23,5\text{ UA} $$

**c)** Elongația maximă $y$ a unei planete inferioare dintr-o orbită circulară superioară:
$$ \sin(y) = \frac{a_1}{a_2} = \frac{12,5}{23,5} \approx 0,53 \implies y \approx 32,1^\circ $$

**d)** Orbita de transfer Hohmann are periastrul la $a_1$ și apoastrul la $a_2$.
Semiaxa mare a navei:
$$ a_{nava} = \frac{a_1 + a_2}{2} = 18\text{ UA} $$
Excentricitatea:
$$ r_{min} = a_{nava}(1 - e_{nava}) = a_1 \implies e_{nava} = 1 - \frac{a_1}{a_{nava}} \approx 0,31 $$
Perioada (din Legea a III-a a lui Kepler, comparată cu Sistemul Solar):
$$ \frac{T_p^2}{T_{nava}^2} = \frac{a_p^3 M_{stea}}{a_{nava}^3 M_{Soare}} \implies T_{nava} = 31,2\text{ ani} $$

**e)** Notăm vitezele (conform conservării energiei):
$v_0 = \sqrt{\frac{GM_{stea}}{a_2}}$ (orbita inițială)
$v_3 = \sqrt{\frac{GM_{stea}}{a_1}}$ (orbita finală)
$v_1 = \sqrt{GM_{stea}\left(\frac{2}{a_2} - \frac{1}{a_{nava}}\right)}$ (nava la apoastru)
$v_2 = \sqrt{GM_{stea}\left(\frac{2}{a_1} - \frac{1}{a_{nava}}\right)}$ (nava la periastru)
Variația la plecare de pe Betadana:
$$ \Delta v_{plecare} = v_1 - v_0 = \sqrt{\frac{GM_{stea}}{a_2}} \left( \sqrt{2 - \frac{a_2}{a_{nava}}} - 1 \right) $$
Variația la sosire pe Alfetus:
$$ \Delta v_{sosire} = v_3 - v_2 = \sqrt{\frac{GM_{stea}}{a_1}} \left( 1 - \sqrt{2 - \frac{a_1}{a_{nava}}} \right) $$

**f)** Timpul de zbor este $\Delta t = \frac{T_{nava}}{2} = 15,6\text{ ani}$.
Perioada planetei Alfetus este $T_1 = 18\text{ ani}$.
În timpul de zbor, Alfetus parcurge un unghi $\Phi = \frac{2\pi}{T_1} \Delta t \implies \Phi = 312^\circ$.
La momentul lansării, nava (și Betadana) se aflau în apoastru (la $180^\circ$ față de periastru), deci unghiul cerut între planete este:
$$ 312^\circ - 180^\circ = 132^\circ $$

**g)** Legea lui Wien ne indică faptul că $\lambda_{max} T = \text{const}$:
$$ \lambda_{Stea} T_{Stea} = \lambda_{Soare} T_{Soare} $$
$$ \lambda_{Stea} = 553\text{ nm} \frac{5778\text{ K}}{15000\text{ K}} \approx 213\text{ nm} $$
Ochii lor sunt adaptați la spectrul **ultraviolet**.
