---
id: onaa-24-s1-p-05
title: Analema Soarelui
contest: ONAA
year: 2024
round: Seniori 1
topics: [Spherical astronomy, Time, Coordinates]
difficulty: 5
answer: $\delta_A = \arcsin(\sin\omega_0 t\,\sin\varepsilon)$; $\alpha(\delta_A) = \arccos\dfrac{1 - \frac{\sin^2\delta_A}{\sin^2\varepsilon}(1-\cos\varepsilon)}{\cos\delta_A}$ (unde $\sin\omega_0 t = \sin\delta_A/\sin\varepsilon$)
---

## Problem

(9 puncte)

Dacă un observator marchează pe o diagramă, poziția Soarelui în fiecare zi, pe parcursul unui an, la aceeași oră (neglijând ora de vară), din aceeași locație de pe pământ, acesta va obține o figură interesantă sub forma aproximativă a cifrei opt.

Această problemă are ca scop înțelegerea acestui fenomen.

1) (3 puncte) Pentru acest lucru avem nevoie de o anumită modelare care simplifică ce se întâmplă cu adevărat, iar pentru a o realiza trebuie ca anumite concepte să fie înțelese.

*Nota: Pentru punctaj total oferă și definițiile conceptelor în răspunsul tău.*

a) (1 punct) Care este diferența dintre conceptul de soare adevărat și soarele aparent? Dar dintre soarele adevărat și cel mediu?

b) (1 punct) Care este diferența dintre conceptul de timp solar și timp solar mediu? Exprimă diferența acestora în funcție de $\eta$ – ecuația timpului.

c) (1 punct) Care este diferența dintre ziua siderală și ziua solară adevărată? Dar dintre ziua solară adevărată și cea solară medie?

Datorită faptului că excentricitatea orbitei Pământului este aproximativ $e = 0{,}017$, de acum, în modelul nostru vom considera că $e = 0$, considerând deci că pământul va avea o mișcare uniformă pe orbita sa circulară în jurul Soarelui.

2) (6 puncte) Definim două sisteme carteziene de axe $OXYZ$ și $OX'Y'Z'$, ale căror origine $O$ este Pământul. Vom spune că planul $XOY$ este cel în care se află soarele mediu, iar $X'O'Y'$ cel în care se află soarele adevărat.

![Sistemele de axe OXYZ (planul soarelui mediu) și OX'Y'Z' (planul soarelui adevărat), cu axa comună X = X', vectorii de poziție r_m și r_a și versorii i, j, k](/problems/onaa-24-s1-p-05-sisteme-axe.png)

a) (1 punct) Presupunând că traiectoria rezultantă a fiecărui soare, în planul său, pe parcursul unui an, este un cerc în jurul lui $O$, găsește raza acestuia.

b) (1 punct) Vom presupune că alegem sistemul de axe astfel încât $1\ \text{UA} = 1$ unit și că axa comună a celor două sisteme este $(OX) = (OX')$. Ce reprezintă această axă? Ce reprezintă $\varepsilon$ (unghiul dintre $XOY$ și $X'OY'$)?

c) (1 punct) Folosind acest model, obține o formulă pentru declinația soarelui adevărat $\delta_A$ și cea a soarelui mediu $\delta_M$, la timpul $t$ după ce au trecut prin nodul ascendent. (Se cunoaște $\omega_0$ – viteza unghiulară a soarelui adevărat și $\varepsilon$ – unghiul dintre $XOY$ și $X'OY'$).

d) (1 punct) Scrie formula lui $\vec r_m$ vectorul ce urmărește poziția soarelui mediu și $\vec r_{a_{xy}}$ vectorul ce urmărește proiecția poziției soarelui adevărat în planul $XOY$ în funcție de versorii sistemului $OXYZ$ ($\vec i, \vec j, \vec k$), timpul $t$, $\varepsilon$ (unghiul dintre $XOY$ și $X'OY'$) și $\omega_0$ viteza unghiulară a soarelui adevărat.

e) (1 punct) Obține expresia unghiului $\alpha$ dintre $\vec r_m$ și $\vec r_{a_{xy}}$.

f) (1 punct) Pentru a obține o diagramă a analemmei, ceea ce căutăm de fapt este o funcție a unghiului $\alpha$ în funcție de $\delta_A$. Pentru a termina problema, găsește funcția $\alpha(\delta_A)$.

## Solution

### 1)

**a)** Soarele aparent și soarele adevărat desemnează același lucru: Soarele real (fizic), a cărui poziție este poziția actuală a astrului. Soarele mediu este un concept care idealizează soarele adevărat/aparent: un corp imaginar care se mișcă cu viteză unghiulară constantă în planul ecuatorului, pe când soarele adevărat își efectuează mișcarea în planul eclipticii.

**b)** Fie $H$ unghiul orar. Timpul solar este timpul local calculat cu ajutorul soarelui adevărat: $T_{solar} = 12^h + H_{soare\ adevărat}$. Timpul solar mediu este timpul local calculat cu ajutorul soarelui mediu: $T_{solar\ mediu} = 12^h + H_{soare\ mediu}$. Diferența lor este chiar ecuația timpului:
$$T_{solar\ mediu} - T_{solar} = \eta.$$

**c)** Ziua siderală este timpul dintre două culminații succesive ale unei stele, pentru același observator considerat staționar. Ziua solară adevărată este timpul dintre două culminații succesive ale soarelui adevărat; ziua solară medie, timpul dintre două culminații succesive ale soarelui mediu. Diferența dintre ziua solară adevărată și cea medie este cauzată de mișcările diferite ale celor două „sori"; deoarece mișcarea aparentă a soarelui adevărat nu este idealizată, durata zilei solare adevărate nu este constantă.

### 2)

**a)** Cu $e = 0$, raza orbitei Pământului este aproximativ $1$ UA; raza cercurilor pe care se rotesc cei doi sori este deci $1$ UA, distanța dintre cele două corpuri nedepinzând de transformările (nerelativiste) dintre sistemele de coordonate.

**b)** Axa $(OX) = (OX')$ este intersecția dintre planul ecuatorului și cel al eclipticii, aflate la unghiul $\varepsilon = 23{,}5^\circ$ (oblicitatea eclipticii). Ea reprezintă „linia nodurilor" pentru soarele adevărat față de planul de referință al soarelui mediu, adică dreapta care unește cele două echinocții, de primăvară și de toamnă.

**c)** În sistemul primat, $\vec r_a(t) = \cos(\omega_0 t)\,\vec i' + \sin(\omega_0 t)\,\vec j'$. Versorii se scriu
$$\vec i' = \vec i, \quad \vec j' = \cos\varepsilon\,\vec j + \sin\varepsilon\,\vec k, \quad \vec k' = -\sin\varepsilon\,\vec j + \cos\varepsilon\,\vec k,$$
deci
$$\vec r_a(t) = \cos(\omega_0 t)\,\vec i + \sin(\omega_0 t)\cos\varepsilon\,\vec j + \sin(\omega_0 t)\sin\varepsilon\,\vec k,$$
iar $\sin\delta_A = \vec r_a\cdot\vec k$, adică
$$\delta_A(t) = \arcsin\left(\sin(\omega_0 t)\sin\varepsilon\right).$$
Soarele mediu rămâne în planul ecuatorului: $\delta_M = 0$. (Rezultatul se poate obține și prin considerente geometrice.)

**d)**
$$\vec r_m(t) = \cos(\omega_0 t)\,\vec i + \sin(\omega_0 t)\,\vec j + 0\,\vec k,$$
$$\vec r_{a_{xy}}(t) = \cos(\omega_0 t)\,\vec i + \sin(\omega_0 t)\cos\varepsilon\,\vec j.$$

**e)**
$$\alpha(t) = \arccos\left(\frac{\vec r_m\cdot\vec r_{a_{xy}}}{|\vec r_m|\,|\vec r_{a_{xy}}|}\right) = \arccos\left(\frac{\cos^2(\omega_0 t) + \sin^2(\omega_0 t)\cos\varepsilon}{\sqrt{\cos^2(\omega_0 t) + \sin^2(\omega_0 t)\cos^2\varepsilon}}\right).$$

**f)** Din $\sin\delta_A = \sin(\omega_0 t)\sin\varepsilon$ rezultă $\sin(\omega_0 t) = \dfrac{\sin\delta_A}{\sin\varepsilon}$ și $\cos\delta_A = \sqrt{1 - \sin^2(\omega_0 t)\sin^2\varepsilon}$. Numitorul din e) este $\sqrt{1 - \sin^2(\omega_0 t)\sin^2\varepsilon} = \cos\delta_A$, iar numărătorul $1 - \sin^2(\omega_0 t)(1 - \cos\varepsilon)$. Deci
$$\alpha(\delta_A) = \arccos\left(\frac{1 - \dfrac{\sin^2\delta_A}{\sin^2\varepsilon}\,(1-\cos\varepsilon)}{\cos\delta_A}\right).$$
(Baremul scrie rezultatul cu $\dfrac{\sin\delta_A}{\sin\varepsilon}$ în loc de pătratul său; forma de mai sus rezultă direct din expresia din e).)
