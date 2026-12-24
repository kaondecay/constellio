---
id: onaa-23-s1-p-03
title: Eclipse și apusuri de Soare
contest: ONAA
year: 2023
round: Seniori 1
topics: [Spherical astronomy, Coordinates, Time]
difficulty: 4
answer: a) Săgetător; b) $\varphi = 66^\circ 33'$ (pe Cercul Polar de Nord); c) la amiază, $A = 0$, $h = 0$; d) o dată pe zi, la timpul sideral $s = 18^h$; f) $A = 66^\circ 33'$, $\Delta t \approx 2$ min
numericParts: [{"label": {"en": "b) Latitude $\\varphi$", "ro": "b) Latitudinea $\\varphi$"}, "value": 66.55, "unit": "°", "toleranceAbs": 0.15}, {"label": {"en": "c) Azimuth of the Sun, measured from the south", "ro": "c) Azimutul Soarelui, măsurat de la sud"}, "value": 0, "unit": "°", "toleranceAbs": 0.5}, {"label": {"en": "d) Number of times per year", "ro": "d) De câte ori într-un an"}, "value": 366, "toleranceAbs": 0.3}, {"label": {"en": "f) Azimuth of sunset, measured from the south", "ro": "f) Azimutul apusului, măsurat de la sud"}, "value": 66.55, "unit": "°", "toleranceAbs": 0.3}, {"label": {"en": "f) Duration of the sunset", "ro": "f) Durata apusului"}, "value": 2, "unit": "min", "range": [1.95, 2.25]}]
---

## Problem

(7 puncte)

Un observator din emisfera nordică a fost, la un moment dat, frumos surprins în ziua solstițiului de iarnă de o eclipsă de Soare, eclipsă care se producea la orizont. La maximul eclipsei observatorul nostru a fost și mai surprins atunci când, întuneric fiind, a observat toate constelațiile ecliptice la orizont. Răspundeți argumentat la următoarele întrebări.

a) (1 punct) În ce constelație era Soarele la momentul eclipsei?

b) (1 punct) În ce punct sau puncte de pe suprafața Pământului se putea afla observatorul?

c) (1 punct) În ce moment al zilei se putea produce eclipsa? Care sunt coordonatele orizontale ale Soarelui în acel moment?

d) (1 punct) De câte ori are loc, într-un an, în locația observatorului, ecliptica se suprapune cu orizontul? La ce momente (siderale sau solare) din zi are loc fenomenul?

La aproximativ șase luni de la eclipsa de Soare, același observator află că va avea loc o eclipsă totală de Lună, vizibilă din locația sa dar nu știe exact momentul la care se va produce. Spre seară, constată că Luna care răsărea la Est este în eclipsă totală, puțin deasupra orizontului. Tot atunci el vede Soarele dar la Vest, deasemenea puțin deasupra orizontului.

e) (1 punct) Cum este posibil așa ceva din moment ce Luna este în eclipsă totală? Faceți un desen prin care să explicați fenomenul observat.

Observatorul nostru face o excursie la ecuator unde urmărește un frumos apus de Soare, de pe malul oceanului, la următorul solstițiu de iarnă.

f) (2 puncte) Care este azimutul astronomic al locului în care apune Soarele? Care este intervalul de timp din momentul în care discul Solar atinge orizontul până în momentul în care discul solar este coborât complet sub orizont? Raza unghiulară a Soarelui este de $\rho_\odot = 15'$.

## Solution

**a)** Eclipsa are loc la solstițiul de iarnă, deci Soarele este în constelația Săgetător (Sagittarius).

**b)** Pentru ca ecliptica să se suprapună cu orizontul (planul $HH'$ coincide cu planul eclipticii), trebuie ca $\varepsilon + \varphi = 90^\circ$, adică
$$\varphi = 90^\circ - \varepsilon = 90^\circ - 23^\circ 27' = 66^\circ 33'.$$
Observatorul din emisfera nordică se poate afla în orice punct de pe Cercul Polar de Nord.

**c)** La solstițiul de iarnă declinația Soarelui este $-23^\circ 27'$. Paralelul diurn al Soarelui atinge orizontul observatorului într-un singur punct, exact în punctul cardinal Sud. Punctul de pe ecliptică corespunzător solstițiului de iarnă este la culminația superioară (la Sud), deci unghiul orar este $H = 0$: eclipsa are loc la **amiază**, iar coordonatele orizontale ale Soarelui sunt $A = 0$ (Sud) și $h = 0$.

**d)** Ecliptica se suprapune cu orizontul o dată pe zi, mereu când punctul corespunzător solstițiului de iarnă trece la meridian și culminează superior. Deoarece $\alpha_{solstițiu\ de\ iarnă} = 18^h$ și $H = 0$, ecliptica se suprapune cu orizontul la momentul sideral $s = 18^h$ în fiecare zi; timpul solar sau legal al fenomenului variază de la o zi la alta. Fenomenul are loc de 366 de ori într-un an, deoarece ziua siderală este mai scurtă decât ziua solară medie.

**e)** Fenomenul se numește selenelion și este posibil deoarece refracția astronomică la orizont este de aproximativ $35'$ de arc, mai mare decât diametrele unghiulare ale Lunii și ale Soarelui. În realitate, observatorul poate vedea un arc de $181^\circ 10'$, ceea ce îi permite să vadă parțial Luna și Soarele, deși ele sunt diametral opuse față de Pământ. (În desen: $S$ – Soarele, $S'$ – imaginea Soarelui văzută de observator și ridicată de refracție, $L$ – Luna, $L'$ – imaginea Lunii văzută de observator și ridicată de refracție, de o parte și de alta a observatorului, la Vest și la Est, deasupra orizontului.)

**f)** Din triunghiul de poziție al Soarelui la apus: $\sin\delta = -\cos\varphi\sin z\cos A$, cu $\delta = -23^\circ 27'$, $\varphi = 0$, $z = 90^\circ$, de unde $A = 66^\circ 33'$ (baremul adaugă „$= 4^h26^m12^s$", exprimare în ore a aceleiași valori). Durata apusului discului solar:
$$\Delta t = \frac{2\rho_\odot}{\omega_\odot} \approx 2\ \text{minute},$$
cu $\omega_\odot = 15'/\text{min}$ (viteza unghiulară diurnă a Soarelui).
