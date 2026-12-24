---
id: onaa-23-s2-p-01
title: Steaua β Gem (Pollux)
contest: ONAA
year: 2023
round: Seniori 2
topics: [Spherical astronomy, Coordinates]
difficulty: 4
answer: a) $\cos A = -\sin\delta/\cos\varphi \approx -0{,}696$, adică $A \approx 225^\circ 52'$ (de la Sud spre Vest; $\approx 45^\circ 52'$ de la Nord spre Est); b) $\Delta t \approx 5881$ ani, anul $\approx 7904$ (baremul dă pentru a) $228^\circ 28' 36''$)
numericParts: [{"label": {"en": "b) Year", "ro": "b) Anul"}, "value": 7904, "toleranceAbs": 10}]
---

## Problem

(7 puncte)

Steaua $\beta$ Gem (Pollux) este cea mai strălucitoare stea din constelația Gemini. Se cunosc coordonatele actuale ecuatoriale ale stelei: $\alpha_{2023} = 7^h46^m45^s$, $\delta_{2022} = 27^\circ58'9''$ iar cele ecliptice: $\lambda_{2023} = 113^\circ32'11''$ respectiv $\beta_{2023} = 6^\circ41'12''$. Steaua este observată de pe Pământ, dintr-un loc de latitudine $\varphi = 47^\circ39'26''$. Perioada de precesie a echinocțiilor este $T_P = 25.771{,}5$ ani, iar înclinarea eclipticii față de ecuatorul ceresc este $\varepsilon = 23^\circ26'10''$. Să se afle:

a) (4 puncte) Azimutul stelei Pollux la momentul răsăritului.

b) (3 puncte) În ce an de acum înainte, răsăritul stelei Pollux se va produce în dreptul punctului cardinal Vest? Veți presupune că înclinarea eclipticii față de ecuator nu se modifică.

## Solution

**a)** Din triunghiul de poziție al astrului:
$$\cos(90^\circ - \delta) = \cos(90^\circ - h)\cos(90^\circ - \varphi) + \sin(90^\circ - h)\sin(90^\circ - \varphi)\cos(180^\circ - A)$$
$$\Rightarrow \sin\delta = \sin h\sin\varphi - \cos h\cos\varphi\cos A \Rightarrow \cos A = \frac{\sin h\sin\varphi - \sin\delta}{\cos h\cos\varphi}.$$
La răsărit $h = 0$, deci $\cos A = -\dfrac{\sin\delta}{\cos\varphi}$.

*Notă:* baremul scrie numitorul $\sin\varphi$ și obține $\cos A = -0{,}663$, $A = 228^\circ 28' 36''$ (față de Sud) sau $48^\circ 28' 36''$ (față de Nord); acea valoare nu rezultă din datele problemei. Cu formula de mai sus: $\cos A = -\dfrac{\sin 27^\circ 58' 9''}{\cos 47^\circ 39' 26''} \approx -0{,}696$, adică $A \approx 134^\circ 8'$ în convenția triunghiului (unghi măsurat de la Sud spre Vest), deci la răsărit (steaua se ridică în partea de Nord-Est) $A \approx 225^\circ 52'$ de la Sud spre Vest, adică $\approx 45^\circ 52'$ de la Nord spre Est.

**b)** Latitudinea ecliptică $\beta$ a stelei nu se modifică prin precesie. Între noile coordonate ecliptice și cele ecuatoriale:
$$\sin\delta' = \cos\varepsilon\sin\beta + \sin\varepsilon\cos\beta\sin\lambda'.$$
Pentru ca răsăritul să aibă loc la punctul cardinal Vest, declinația stelei trebuie să fie nulă, $\delta' = 0$:
$$\sin\lambda' = -\frac{\tan\beta}{\tan\varepsilon} = -0{,}270.$$
Prima soluție (cea mai apropiată în timp) este $\lambda' = 195^\circ 41' 30''$, deci $\Delta\lambda = 82^\circ 9' 19''$ și
$$\Delta t = \frac{\Delta\lambda}{360^\circ}T_P \approx 5881\ \text{ani}.$$
Fenomenul va fi observat în anul **7904**.
