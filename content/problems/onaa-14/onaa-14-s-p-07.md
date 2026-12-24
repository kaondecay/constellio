---
id: onaa-14-s-p-07
title: Răsăritul Soarelui, a treia viteză cosmică, căderea pe Soare
contest: ONAA
year: 2014
round: Seniori
topics: [Spherical astronomy, Celestial mechanics]
difficulty: 4
answer: A) $\tau_{echinox} = \dfrac{\theta T_P}{2\pi\cos\varphi} \approx \dfrac{2\,\text{m}\,8\,\text{s}}{\cos\varphi}$, $\tau_{min} = 2\,\text{m}\,8\,\text{s}$; solstițiu: $\tau = \dfrac{\theta T_P}{2\pi\sqrt{\cos^2\varphi-\sin^2\varepsilon}}$, $\tau_{min} \approx 2\,\text{m}\,19{,}5\,\text{s}$ la ecuator (baremul: $2\,\text{m}\,32{,}4\,\text{s}$); B) $v \approx 16{,}7$ km/s; C) $v \approx 32$ km/s, $t \approx 5{,}6\cdot10^6$ s
numericParts: [{"label": {"en": "A. b) Minimum duration at the equinoxes", "ro": "A. b) Durata minimă la echinocții"}, "value": 128, "unit": "s", "toleranceAbs": 1}, {"label": {"en": "A. d) Minimum duration at the solstices", "ro": "A. d) Durata minimă la solstiții"}, "value": 139.5, "unit": "s", "toleranceAbs": 1}, {"label": {"en": "B. Third cosmic speed", "ro": "B. A treia viteză cosmică"}, "value": 16.7, "unit": "km/s", "tolerance": 0.02}, {"label": {"en": "C. Minimum speed relative to the Earth", "ro": "C. Viteza minimă față de Pământ"}, "value": 32, "unit": "km/s", "range": [29.5, 32.5]}]
---

## Problem

(10 puncte) Subiectul II – Probleme lungi

**A. Răsăritul Soarelui.** Răsăritul și apusul Soarelui sunt evenimente ale căror durate depind atât de locul cât și de momentul observației.

a) Să se determine durata apusului/răsăritului Soarelui pentru un observator aflat într-un loc cu latitudinea $\varphi$, în zilele echinocțiilor.

b) Să se localizeze observatorul, astfel încât, în zilele echinocțiilor, durata apusului/răsăritului Soarelui să fie maximă/minimă.

c) Să se determine durata apusului/răsăritului Soarelui, pentru un observator aflat într-un loc cu latitudinea $\varphi$, în zilele solstițiilor.

d) Să se localizeze observatorul, astfel încât, în zilele solstițiilor, durata apusului/răsăritului Soarelui, să fie maximă/minimă.

Se cunosc: diametrul unghiular aparent al Soarelui, $\theta = 31'59{,}3''$; perioada rotației proprii a Pământului, $T_P = 24$ h; unghiul dintre planul ecuatorului și planul eclipticii, $\varepsilon = 23^\circ27'$. Se neglijează efectele refracției atmosferice.

**B. A treia viteză cosmică.** Să se determine valoarea minimă aproximativă a vitezei de evadare care trebuie să i-o fie imprimată unui corp, în raport cu Pământul, lansat de pe Pământ, astfel încât el să părăsească Sistemul Solar pentru totdeauna (a treia viteză cosmică).

Se cunosc: $V_0 \approx 30$ km/s, viteza Pământului pe orbita sa circulară în jurul Soarelui; $v_0 \approx 7{,}9$ km/s, viteza unui satelit terestru care evoluează în jurul Pământului pe o orbită circulară foarte joasă (prima viteză cosmică). Se știe că: $\dfrac{M_T}{R_T} \ll \dfrac{M_S}{R_{TS}}$. Se neglijează variația energiei cinetice a corpului, în raport cu Soarele, pe durata evoluției corpului de la suprafața Pământului și până la limita zonei de atracție gravitațională a Pământului.

**C. Cădere de pe Pământ pe Soare!** Să se determine viteza minimă cu care o navă cosmică trebuie să părăsească Pământul pentru ca ea să cadă pe suprafața Soarelui. Se cunosc: distanța Pământ – Soare, $r_{PS} = 1{,}5\cdot10^{11}$ m; perioada rotației Pământului în jurul Soarelui, $T_P = 3{,}15\cdot10^7$ s.

## Solution

**Notă:** Baremul oficial dă la solstiții $\tau = \theta T_P/(2\pi\cos\varphi\cos\delta)$ și valoarea $2\,\text{m}\,32{,}4\,\text{s}$ pentru $\varphi = \delta = \varepsilon$. Ambele sunt greșite: formula este valabilă doar pentru $\delta = 0$ sau $\varphi = 0$, iar $2\,\text{m}\,32{,}4\,\text{s}$ nu este nici minimul, nici maximul duratei (la $\varphi = \varepsilon$ valoarea corectă este $\approx 2\,\text{m}\,34{,}8\,\text{s}$). Minimul corect, atins la ecuator, este $\approx 2\,\text{m}\,19{,}5\,\text{s}$.

**A.** Soarele își parcurge diametrul unghiular $\theta$ cu viteza unghiulară diurnă $2\pi/T_P$, proiectată pe direcția perpendiculară pe orizont.

a) La echinocții ($\delta = 0$) drumul diurn face cu orizontul unghiul $90^\circ - \varphi$:

$$\tau = \frac{\theta\,T_P}{2\pi\cos\varphi},\qquad \theta = 31{,}98',\qquad \tau \approx \frac{2\,\text{m}\,8\,\text{s}}{\cos\varphi}.$$

b) Minimul se obține la ecuator ($\varphi = 0$): $\tau_{min} = 2\,\text{m}\,8\,\text{s}$. Durata crește spre poli și tinde la infinit pentru $\varphi \to 90^\circ$.

c) La solstiții declinația Soarelui este $\delta = \pm\varepsilon$. Din $\sin h = \sin\varphi\sin\delta + \cos\varphi\cos\delta\cos H$ rezultă că, la orizont, înălțimea Soarelui variază cu viteza $\dfrac{2\pi}{T_P}\sqrt{\cos^2\varphi-\sin^2\delta}$, deci

$$\tau = \frac{\theta\,T_P}{2\pi\sqrt{\cos^2\varphi-\sin^2\delta}}.$$

d) Minimul este tot la ecuator: $\tau_{min} = \dfrac{2\,\text{m}\,8\,\text{s}}{\cos\varepsilon} \approx 2\,\text{m}\,19{,}5\,\text{s}$. Durata crește cu $|\varphi|$. Formula aproximativă de mai sus crește nelimitat când $|\varphi| \to 90^\circ - \varepsilon$; ținând cont de dimensiunea discului, durata maximă rămâne finită (circa 52 de minute, la $|\varphi| \approx 66{,}3^\circ$), iar la latitudini mai mari discul nu mai apune complet.

**B.** În raport cu Soarele, corpul trebuie să aibă la distanța Pământului viteza de evadare $\sqrt2V_0$, în sensul mișcării Pământului. În raport cu Pământul, la ieșirea din câmpul acestuia, viteza necesară este deci $u = (\sqrt2-1)V_0$. Conservarea energiei față de Pământ, cu viteza de evadare terestră $\sqrt2\,v_0$:

$$v = \sqrt{(\sqrt2-1)^2V_0^2 + 2v_0^2} \approx 16{,}7\ \frac{\text{km}}{\text{s}}.$$

**C.** Pentru a cădea pe Soare, nava trebuie să anuleze viteza orbitală a Pământului: față de Pământ, la ieșirea din câmpul acestuia, $u = V_0 = 2\pi r_{PS}/T_P \approx 30$ km/s în sens opus mișcării Pământului. Ca la B,

$$v = \sqrt{V_0^2 + 2v_0^2} \approx 32\ \frac{\text{km}}{\text{s}}.$$

Căderea radială din repaus (față de Soare) durează $t = \dfrac{T_P}{4\sqrt2} \approx 5{,}6\cdot10^6$ s (valoarea din barem).

*Notă a redactorilor:* baremul oficial dă pentru punctul C doar timpul de cădere; viteza de $\approx 32$ km/s este dedusă de redactori din aceleași principii.
