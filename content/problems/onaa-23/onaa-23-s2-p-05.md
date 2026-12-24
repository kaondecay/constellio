---
id: onaa-23-s2-p-05
title: Cometa Shoemaker-Levy 9
contest: ONAA
year: 2023
round: Seniori 2
topics: [Planetary science, Celestial mechanics, Spectroscopy]
difficulty: 5
answer: a) $r_H = a_J(1-e_J)\sqrt[3]{M_J/3M_\odot} \approx 5{,}05\cdot 10^{10}$ m, $r_{max} \approx 4{,}67\cdot 10^{10}$ m $< r_H$; b) $d_R \approx 2{,}44\cdot 10^8$ m $> r_{min}$; c) i) $2\Delta\lambda \approx 5{,}12\cdot 10^{-2}$ nm; ii) $v_T/v_{II} \approx 0{,}0084 < 0{,}1$
numericParts: [{"label": {"en": "a) Radius of Jupiter's Hill sphere (Jupiter at perihelion)", "ro": "a) Raza sferei Hill a lui Jupiter (Jupiter la periheliu)"}, "value": 5.05e10, "unit": "m", "tolerance": 0.02}, {"label": {"en": "c) i) Shift between the two opposite points", "ro": "c) i) Deplasarea dintre cele două puncte opuse"}, "value": 0.0513, "unit": "nm", "tolerance": 0.03}, {"label": {"en": "c) ii) Ratio $v_T/v_{II}$, with the root-mean-square speed", "ro": "c) ii) Raportul $v_T/v_{II}$, cu viteza pătratică medie"}, "value": 0.00837, "tolerance": 0.03}]
---

## Problem

(9 puncte)

Cometa Shoemaker-Levy 9, descoperită în anul 1993, a fost prima cometă care orbita în jurul unei planete, nu în jurul Soarelui. Probabil că înainte cu 20-30 de ani de descoperire ea, a fost capturată de planeta Jupiter, atunci când a intrat în sfera ei de influență gravitațională.

a) (4 puncte) Determinați raza sferei Hill (sfera de influență gravitațională) a lui Jupiter și arătați că Shoemaker-Levy 9 se afla sub influența gravitațională dominantă a lui Jupiter.

b) (3 puncte) Demonstrați că dezintegrarea cometei era inevitabilă.

c) i) (1 punct) Studiile spectroscopice efectuate asupra atmosferei planetei Jupiter au pus în evidență existența metanului ($\text{CH}_4$), care are o lungime de undă caracteristică în vizibil $\lambda_0 = 620$ nm, măsurată poziționând spectrofotometrul pe direcția centrului planetei. Cunoscând perioada de rotație a lui Jupiter, $T_J = 9^h50^m$, determinați deplasarea liniei spectrale prin efect Doppler între două puncte de emisie, situate diametral opus în planul ecuatorial al planetei.

ii) (1 punct) Un gaz este reținut de o planetă pentru o perioadă nedefinită, dacă raportul între viteza termică ($v_T$) și viteza de evadare ($v_{II}$) îndeplinește condiția: $(v_T/v_{II}) \le 0{,}1$. Verificați această situație pentru metanul din atmosfera planetei Jupiter.

Se cunosc: masa Soarelui $M_\odot = 1{,}989\cdot 10^{30}$ kg, masa lui Jupiter $M_J = 1{,}898\cdot 10^{27}$ kg, semiaxa mare a traiectoriei lui Jupiter $a_J = 778{,}479\cdot 10^6$ km, excentricitatea numerică a lui Jupiter $e_J = 0{,}0489$, densitatea medie a lui Jupiter $\rho_J = 1326\ \text{kg/m}^3$, raza medie a lui Jupiter $R_J = 69911$ km, perioada cometei Shoemaker-Levy 9, $T_{SL} = 2$ ani, excentricitatea numerică a cometei Shoemaker-Levy 9, $e_{SL} = 0{,}9986$, densitatea medie a cometei Shoemaker-Levy 9, $\rho_{SL} = 500\ \text{kg/m}^3$, constanta atracției universale $k = 6{,}67\cdot 10^{-11}\ \text{N m}^2\text{kg}^{-2}$, $1\ \text{u.a.} = 15\cdot 10^7$ km, masa moleculară relativă a metanului $m_{rCH_4} = 16$, temperatura medie a straturilor superioare ale atmosferei lui Jupiter $t_J = -110\ ^\circ\text{C}$, constanta generală a gazelor $R = 8{,}31$ J/(mol·K), viteza luminii în vid $c = 3\cdot 10^8$ m/s.

Se poate utiliza aproximația binomială: $(1+x)^\alpha \cong 1 + \alpha x$, dacă $x \ll 1$.

## Solution

**a)** Sfera Hill a lui Jupiter este regiunea din vecinătatea acestuia în care domină atracția gravitațională exercitată de acesta. Fie un corp de masă $m \ll M_J$ care se rotește în jurul lui Jupiter la o distanță egală cu raza sferei Hill, $r_H$, aliniat cu Soarele și Jupiter. Diferența dintre forța cu care Soarele atrage corpul și cea cu care Jupiter îl atrage este forța centripetă ce determină mișcarea acestuia în jurul Soarelui (inițial orbita lui Jupiter se consideră circulară, distanța Soare–Jupiter fiind $a$):
$$k\frac{M_\odot m}{(a - r_H)^2} - k\frac{M_Jm}{r_H^2} = m\omega^2(a - r_H),\qquad \omega = \frac{2\pi}{T},\ \frac{T^2}{a^3} = \frac{4\pi^2}{kM_\odot}.$$
Rezultă $\dfrac{M_\odot m}{a^2\left(1 - \frac{r_H}{a}\right)^2} - \dfrac{M_Jm}{r_H^2} = \dfrac{mM_\odot}{a^3}(a - r_H)$. Cu aproximația binomială $\left(1 - \dfrac{r_H}{a}\right)^{-2} \cong 1 + 2\dfrac{r_H}{a}$, se obține
$$r_H = a\sqrt[3]{\frac{M_J}{3M_\odot}}.$$
Pentru orbita eliptică a lui Jupiter:
$$r_H = a_J(1 - e_J)\sqrt[3]{\frac{M_J}{3M_\odot}} = 5{,}054\cdot 10^{10}\ \text{m}.$$
Legea a III-a a lui Kepler pentru sistemul Jupiter–cometă: $\dfrac{T_{SL}^2}{a_{SL}^3} = \dfrac{4\pi^2}{k(M_J + m_{SL})} \cong \dfrac{4\pi^2}{kM_J}$, deci
$$a_{SL} = \sqrt[3]{\frac{kM_JT_{SL}^2}{4\pi^2}} = 2{,}337\cdot 10^{10}\ \text{m},\qquad r_{max} = (1 + e_{SL})a_{SL} = 4{,}67\cdot 10^{10}\ \text{m}.$$
Deoarece $r_{max} < r_H$, cometa Shoemaker-Levy 9 se află sub influența gravitațională a lui Jupiter.

**b)** Cometa se dezintegrează inevitabil dacă periastrul său se află în interiorul limitei Roche a lui Jupiter. Considerăm două corpuri solide identice de masă $m$ și rază $r$, alipite, la distanța $d$ față de Jupiter. Forțele de atracție:
$$F_{J1} = k\frac{M_Jm}{(d-r)^2},\quad F_{J2} = k\frac{M_Jm}{(d+r)^2},\quad F_{12} = k\frac{m^2}{(2r)^2}.$$
Cu aproximația binomială, diferența $\Delta F = F_{J1} - F_{J2} = 4k\dfrac{M_Jm}{d^2}\dfrac{r}{d}$. Corpul „1" se desprinde dacă $\Delta F > F_{12}$; limita Roche rezultă din $\Delta F = F_{12}$:
$$d_R = r\sqrt[3]{16}\left(\frac{M_J}{m}\right)^{1/3},$$
iar cu densitățile $\rho_J = \dfrac{3M_J}{4\pi R_J^3}$ și $\bar\rho = \dfrac{3m}{4\pi r^3}$:
$$d_R = 2{,}52\,R_J\left(\frac{\rho_J}{\bar\rho}\right)^{1/3} = 24{,}39\cdot 10^7\ \text{m}.$$
Distanța la periastru: $r_{min} = (1 - e_{SL})a_{SL} \approx 3\cdot 10^7$ m (baremul scrie $2\cdot 10^7$ m; $0{,}0014\cdot 2{,}337\cdot 10^{10} = 3{,}3\cdot 10^7$ m). Deoarece $r_{min} < d_R$, o parte din traiectoria cometei se află în interiorul limitei Roche și, sub acțiunea forțelor mareice foarte puternice ale lui Jupiter, fragmentarea acesteia este inevitabilă.

**c) i)** Lumina emisă de punctul $A$ (se apropie de observator) este deplasată spre albastru, cea din $B$ spre roșu. Viteza liniară de rotație la ecuator:
$$v_A = v_B = v = 2\pi\frac{R_J}{T_J} = 12\,408\ \text{m/s}.$$
În limita nerelativistă: $\dfrac{\Delta\lambda}{\lambda_0} = \dfrac vc$, deci $\Delta\lambda = \lambda_0\dfrac vc = 2{,}56\cdot 10^{-2}$ nm, iar deplasarea totală între cele două puncte este $2\Delta\lambda = 5{,}12\cdot 10^{-2}$ nm.

**ii)** Temperatura medie a straturilor superioare: $\theta_J = 163$ K. Viteza termică a unei molecule de metan:
$$v_T = \sqrt{\frac{3R\theta_J}{\mu}} = 503{,}9\ \text{m/s} \cong 504\ \text{m/s},\quad \mu = 16\ \text{g/mol}.$$
Viteza de evadare: $v_{II} = \sqrt{\dfrac{2kM_J}{R_J}} = 6\cdot 10^4$ m/s. Deoarece $\dfrac{v_T}{v_{II}} = 0{,}0084 < 0{,}1$, metanul va fi reținut în atmosfera lui Jupiter pentru o perioadă nedefinită.
