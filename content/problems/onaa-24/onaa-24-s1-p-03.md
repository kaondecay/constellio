---
id: onaa-24-s1-p-03
title: Răsăritul și apusul Soarelui la Suceava
contest: ONAA
year: 2024
round: Seniori 1
topics: [Spherical astronomy, Coordinates, Time]
difficulty: 4
answer: a) $\delta \approx -6^\circ 24'$, 4 martie; b) $H = \mp 5^h 35^m 15^s$, $A = \mp 81{,}11^\circ$; c) răsărit $6^h 49^m 45^s$, apus $18^h 0^m 15^s$
numericParts: [{"label": {"en": "a) Declination $\\delta$ of the Sun", "ro": "a) Declinația $\\delta$ a Soarelui"}, "value": -6.4, "unit": "°", "toleranceAbs": 0.1}, {"label": {"en": "b) Hour angle at rising or setting (degrees)", "ro": "b) Unghiul orar la răsărit sau apus (în grade)"}, "value": 83.81, "unit": "°", "toleranceAbs": 0.3, "acceptAbs": true}, {"label": {"en": "b) Azimuth at rising or setting, measured from the south", "ro": "b) Azimutul la răsărit sau apus, măsurat de la sud"}, "value": 81.12, "unit": "°", "toleranceAbs": 0.3, "acceptAbs": true}]
---

## Problem

(8 puncte)

Un observator aflat la Suceava (latitudinea este $\varphi = 47^\circ 38'$, longitudinea este $\lambda = 26^\circ 15'$ E) observă Soarele la orizont. În ziua observației, ascensia dreaptă a Soarelui era $\alpha = 23^h$, iar ecuația timpului avea valoarea $\eta = 10^m$. Momentul răsăritului/apusului se consideră atunci când centrul discului solar intersectează linia orizontului. Se va ține cont de refracția atmosferică la orizont, de $35'$.

a) (3 puncte) Calculați declinația Soarelui și estimați data la care are loc observația.

b) (3 puncte) Determinați unghiurile orare și azimutele de răsărit, respectiv apus ale Soarelui.

c) (2 puncte) Să se calculeze ora la care răsare, respectiv, apune Soarele.

## Solution

**a)** Ascensia dreaptă nu variază liniar în timp, în timp ce longitudinea ecliptică variază liniar (mișcare uniformă a Pământului), deci avem nevoie de coordonate ecliptice. În triunghiul sferic ($\gamma$ punctul vernal, $S$ poziția Soarelui, $S'$ proiecția sa pe ecuator, $\varepsilon = 23^\circ 26'$, $\widehat{SS'\gamma} = 90^\circ$) rezultă
$$\sin\alpha = \frac{\tan\delta}{\tan\varepsilon}, \qquad \tan\alpha = \tan\lambda\cos\varepsilon, \qquad \tan\delta = \sin\alpha\tan\varepsilon \ \text{(echivalent: } \sin\delta = \sin\lambda\sin\varepsilon).$$
Cu $\alpha = 23^h = 345^\circ$:
$$\tan\lambda = \frac{\tan 345^\circ}{\cos 23^\circ 26'} = -0{,}292 \Rightarrow \lambda = 343{,}72^\circ$$
(se ține cont că $\alpha$ și $\lambda$ sunt în același cadran), iar
$$\tan\delta = \sin 345^\circ\tan 23^\circ 26' = -0{,}112 \Rightarrow \delta = -6^\circ 24'.$$
Regula de trei simplă pentru data calendaristică:
$$\frac{360^\circ - \lambda}{360^\circ} = \frac{N_r}{365{,}25} \Rightarrow N_r = 365{,}25\cdot\frac{16{,}28^\circ}{360^\circ} \approx 16{,}5,$$
unde $N_r$ este numărul de zile rămase până la echinocțiul de primăvară din 21 martie (când $\alpha = \delta = \lambda = 0^\circ$). Observația a avut loc pe **4 martie**.

**b)** Din cauza refracției atmosferice, înălțimea adevărată a Soarelui la răsărit/apus este $h = -35'$. Din triunghiul sferic de poziție:
$$\sin h = \sin\varphi\sin\delta + \cos\varphi\cos\delta\cos H \Rightarrow \cos H = \frac{\sin h - \sin\varphi\sin\delta}{\cos\varphi\cos\delta},$$
$$\cos H = \frac{\sin(-35') - \sin 47^\circ 38'\sin(-6^\circ 24')}{\cos 47^\circ 38'\cos(-6^\circ 24')} = 0{,}107 \Rightarrow H = \pm 83{,}81^\circ = \pm 5^h 35^m 15^s.$$
Deci $H_{răsărit} = -5^h 35^m 15^s$, $H_{apus} = +5^h 35^m 15^s$.

Azimutul din teorema sinusurilor:
$$\sin A = \frac{\sin H\cos\delta}{\cos h} = \pm 0{,}988 \Rightarrow A = \pm 81{,}11^\circ,$$
adică $A_{răsărit} = -81{,}11^\circ$, $A_{apus} = +81{,}11^\circ$.

**c)** Timpul local (oficial): $t = H + 12^h - \lambda + \eta + n_f$, cu $n_f = 2^h$ numărul de fuse orare (data de 4 martie arată că se folosește ora de iarnă). Cu $\lambda = 26^\circ 15' = 1^h 45^m$:
$$t = H + 12^h - 1^h 45^m + 10^m + 2^h = H + 12^h 25^m.$$
Astfel
$$t_{răsărit} = -5^h 35^m 15^s + 12^h 25^m = 6^h 49^m 45^s, \qquad t_{apus} = 5^h 35^m 15^s + 12^h 25^m = 18^h 0^m 15^s.$$
(În barem expresia intermediară este scrisă „$12^h 5^m$", dar valorile finale corespund constantei $12^h 25^m$.)
