---
id: onaa-26-s-p-05
title: Observarea exoplanetelor de pe Vârful Înalt
contest: ONAA
year: 2026
round: Seniori
topics: [Exoplanets, Spherical astronomy, Photometry]
difficulty: 5
answer: a) $\Delta h_{alt} = 2{,}86^\circ$, $h \approx -2{,}86^\circ$; b) $a \approx 0{,}029$ UA, steaua se mișcă mai repede ($18^\circ$/h față de $9^\circ$/h); c) $\Delta m \approx 3{,}6\cdot 10^{-5}$ mag, mai mică decât pentru Pământ; d) $\approx 20{,}63$ h; e) $F_p/F_* \approx 5{,}25\cdot 10^{-8}$ (planeta este vizibilă direct)
numericParts: [{"label": {"en": "a) Dip of the horizon", "ro": "a) Coborârea orizontului"}, "value": 2.86, "unit": "°", "toleranceAbs": 0.05}, {"label": {"en": "a) Astronomical altitude $h$ of the star", "ro": "a) Înălțimea astronomică $h$ a stelei"}, "value": -2.86, "unit": "°", "toleranceAbs": 0.05}, {"label": {"en": "b) Orbital radius of Supra-Tyche", "ro": "b) Raza orbitei planetei Supra-Tyche"}, "value": 0.0292, "unit": "UA", "tolerance": 0.02}, {"label": {"en": "b) Apparent angular speed of Supra-Tyche", "ro": "b) Viteza unghiulară aparentă a planetei Supra-Tyche"}, "value": 9, "unit": "°/h", "toleranceAbs": 0.1}, {"label": {"en": "c) Transit depth $\\Delta m$", "ro": "c) Adâncimea tranzitului $\\Delta m$"}, "value": 3.59e-5, "unit": "mag", "tolerance": 0.03}, {"label": {"en": "d) Time above the visible horizon", "ro": "d) Timpul cât planeta este vizibilă"}, "value": 20.64, "unit": "h", "toleranceAbs": 0.1}]
---

## Problem

Un astronom amator se află pe vârful unui munte situat exact pe ecuatorul unei exoplanete (latitudine $\varphi = 0^\circ$). Exoplaneta are o rază $R_p = 8000$ km și o perioadă de rotație proprie $P_{rot} = 20$ ore. Muntele are o altitudine $H = 10$ km. Masa stelei centrale a sistemului este $M_* = 1{,}2\,M_\odot$.

În acest sistem planetar mai există două planete notabile, ambele situate pe orbite circulare în planul ecuatorial al planetei observatorului. Se neglijează mișcarea orbitală a planetei pe care se află observatorul în jurul stelei centrale:

- **O planetă interioară**, numită *Sub-Tyche*, care are o rază $R_{sub} = 0{,}5\,R_p$ și produce tranzituri periodice vizibile de pe exoplaneta observatorului.
- **O planetă exterioară**, numită *Supra-Tyche*, care are o rază $R_{sup} = 0{,}5\,R_p$ și o perioadă siderală $T = 40$ ore.

a) [2 p] Calculați valoarea coborârii orizontului ($\Delta h_{alt}$) pentru astronomul de pe vârf. În momentul în care acesta vede centrul stelei exact pe orizontul său vizibil, la ce înălțime astronomică $h$ se află centrul stelei față de orizontul matematic?

b) [4 p] Determinați raza orbitei planetei *Supra-Tyche* în UA și viteza sa unghiulară relativă (aparentă) față de observatorul de pe munte. Cine se mișcă mai repede pe cerul local: steaua centrală sau planeta exterioară?

c) [5 p] În timpul unui tranzit al planetei interioare *Sub-Tyche* peste discul stelei (considerând raza stelei $R_* = 1\,R_\odot$), calculați creșterea numerică a magnitudinii aparente a stelei, adică adâncimea tranzitului exprimată în magnitudini ($\Delta m$). Este această adâncime mai mare sau mai mică decât cea produsă de tranzitul Pământului peste Soare (așa cum ar fi văzut de un observator îndepărtat)?

d) [4 p] Dacă planeta exterioară *Supra-Tyche* se află la opoziție și culminează la miezul nopții, determinați cât timp este ea vizibilă pe cer pentru astronomul de pe vârf. Se va lua în calcul coborârea orizontului și se va neglija refracția atmosferică, precum și mișcarea orbitală a planetei observatorului.

e) [5 p] Știind că planeta exterioară *Supra-Tyche* are un albedo $A = 0{,}5$, calculați raportul fluxurilor $F_p/F_*$ în momentul opoziției, știind că distanța la opoziție este aproximativ egală cu raza orbitală $d \simeq a$. Telescopul astronomului poate detecta planeta dacă raportul fluxurilor satisface condiția $F_p/F_* \geq 1{,}0\cdot 10^{-8}$. Va fi planeta vizibilă direct?

## Solution

**a)** Unghiul de coborâre al orizontului: $\cos\theta = \dfrac{R_p}{R_p + H} = \dfrac{8000}{8010} \approx 0{,}99875$, deci $\theta \approx 2{,}86^\circ$. Când astronomul vede centrul stelei exact pe orizontul său vizibil, steaua se află la înălțimea $h \approx -2{,}86^\circ$ față de orizontul matematic.

**b)** Legea a III-a a lui Kepler: $a^3 = \dfrac{GM_* T^2}{4\pi^2}$, cu $M_* = 2{,}38\cdot 10^{30}$ kg și $T = 40\text{ h} = 1{,}44\cdot 10^5$ s:
$$a \approx 4{,}36\cdot 10^9\ \text{m} = 4{,}36\cdot 10^6\ \text{km} \approx 0{,}029\ \text{UA}.$$
Rotația proprie mută aparent bolta (și steaua) spre vest cu $\omega_{rot} = \dfrac{360^\circ}{20\text{ h}} = 18^\circ/\text{oră}$. Planeta *Supra-Tyche* are mișcarea orbitală $\omega_{orb} = \dfrac{360^\circ}{40\text{ h}} = 9^\circ/\text{oră}$, deci viteza sa aparentă este $\omega_{app} = 18 - 9 = 9^\circ/\text{oră}$. **Steaua** se mișcă de două ori mai repede pe cerul local decât planeta exterioară.

**c)** Fracțiunea de flux blocată de *Sub-Tyche*: $f = \left(\dfrac{R_{sub}}{R_*}\right)^2 = \left(\dfrac{4000}{696000}\right)^2 \approx 3{,}3\cdot 10^{-5}$. Adâncimea în magnitudini:
$$\Delta m = -2{,}5\lg(1 - f) \approx \frac{2{,}5 f}{\ln 10} \approx 3{,}6\cdot 10^{-5}\ \text{mag}.$$
Pentru Pământ: $f_\oplus = \left(\dfrac{6371}{696000}\right)^2 \approx 8{,}4\cdot 10^{-5}$, deci adâncimea tranzitului este **mai mică** pentru exoplaneta interioară.

**d)** La ecuator, o planetă din planul ecuatorial descrie deasupra orizontului matematic un arc de $180^\circ$; datorită coborârii orizontului cu $\theta$ la ambele capete, arcul vizibil este $180^\circ + 2\theta = 185{,}72^\circ$. Timpul de vizibilitate:
$$t_{viz} = \frac{185{,}72^\circ}{9^\circ/\text{oră}} \approx 20{,}63\ \text{ore}.$$

**e)** Raportul fluxurilor este $\dfrac{F_p}{F_*} = \dfrac{A\Phi}{8}\left(\dfrac{R_{sup}}{d}\right)^2$. La opoziție $\Phi = 1$ și $d \simeq a$:
$$\frac{F_p}{F_*} = \frac{A}{8}\left(\frac{R_{sup}}{a}\right)^2 = \frac{0{,}5}{8}\cdot\left(\frac{4000}{4{,}36\cdot 10^6}\right)^2 \approx 5{,}25\cdot 10^{-8} > 10^{-8},$$
deci planeta poate fi detectată direct.

**Notă:** punctul e) nu are căsuță de răspuns, deoarece raportul depinde de convenția pentru lumina reflectată, pe care enunțul nu o precizează. Baremul folosește factorul $A/8$, fără justificare. Cu factorul uzual $A$ (albedo geometric) rezultă $4{,}2\cdot 10^{-7}$, iar cu $A/4$ (reflexie uniformă în toate direcțiile) $1{,}05\cdot 10^{-7}$. Concluzia (planeta este detectabilă) este aceeași.
