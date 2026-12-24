---
id: onaa-23-s2-p-03
title: Lărgimea naturală a liniilor spectrale
contest: ONAA
year: 2023
round: Seniori 2
topics: [Spectroscopy, Radiation]
difficulty: 5
answer: a) $r_n = \dfrac{4\pi\varepsilon_0n^2\hbar^2}{Ze^2m_e}$; b) $E_n = -\dfrac{Z^2e^4m_e}{32\pi^2\varepsilon_0^2n^2\hbar^2}$, $R = 1{,}096\cdot 10^7\ \text{m}^{-1}$; c) $\alpha = \beta = 2$, $\gamma = -3$, $\delta = -1$; d) $\tau_{Ly-\alpha} \approx 9{,}0\cdot 10^{-9}$ s; e) $\Delta E \approx \hbar/\tau$, $\Delta\lambda \approx \lambda_0^2/(2\pi c\tau)$
numericParts: [{"label": {"en": "b) Rydberg constant $R$", "ro": "b) Constanta Rydberg $R$"}, "value": 1.096e7, "unit": "\\text{m}^{-1}", "tolerance": 0.01}, {"label": "c) $\\alpha$", "value": 2, "toleranceAbs": 0.01}, {"label": "c) $\\beta$", "value": 2, "toleranceAbs": 0.01}, {"label": "c) $\\gamma$", "value": -3, "toleranceAbs": 0.01}, {"label": "c) $\\delta$", "value": -1, "toleranceAbs": 0.01}, {"label": {"en": "d) Lifetime $\\tau$ for Ly–$\\alpha$", "ro": "d) Durata de viață $\\tau$ pentru Ly–$\\alpha$"}, "value": 9e-9, "unit": "s", "tolerance": 0.03}]
---

## Problem

(8 puncte)

Deși tranzițiile atomice au energii cuantificate, liniile observate în spectrele de emisie sau de absorbție nu au grosime nulă. Printre altele, acest efect se datorează Principiului Incertitudinii al lui Heisenberg. Din cauză că durata de viață a stărilor excitate are o anumită incertitudine, energia fotonilor emiși va avea de asemenea o incertitudine. Obiectivele problemei sunt estimarea importanței acestui efect și utilizarea modelului propus, pentru a identifica tipul de astru de la care provine un anumit spectru de emisie.

Problema se va baza pe modelul atomic Bohr, la baza căruia stau următoarele principii:

- Electronii orbitează nucleul pe traiectorii circulare.
- Electronii nu emit energie sub formă de radiație electromagnetică și razele orbitelor permise fac parte dintr-un set discret.
- Electronii pierd sau câștigă energie doar prin emiterea sau absorbția unor fotoni. Energia fotonilor trebuie să fie egală cu diferența dintre energiile corespunzătoare celor două straturi între care se realizează tranziția.
- Momentul cinetic este cuantificat prin relația $L_n = n\hbar$, unde $n \in \mathbb{N}^*$.

Consideră un atom hidrogenoid (cu un singur electron de valență) cu numărul atomic $Z$.

a) (1,5 puncte) Determină raza $r_n$, viteza $v_n$ și accelerația $a_n$ corespunzătoare orbitei circulare a electronului cu momentul cinetic $L_n = n\hbar$.

b) (2 puncte) Determină energia $E_n$ a electronului pe stratul $n$. Află expresia matematică a constantei Rydberg $R$ și calculează-i valoarea numerică. În subpunctele următoare, rezultatele se pot exprima, dacă este necesar, și în funcție de constanta Rydberg $R$.

c) (0,5 puncte) Sarcinile aflate în mișcare accelerată emit radiație Larmor, a cărei putere se poate exprima prin relația $P = \kappa a^\alpha q^\beta c^\gamma\varepsilon_0^\delta$, unde $a$ este modulul accelerației sarcinii, $q$ este sarcina electrică, $c$ este viteza luminii în vid, iar $\varepsilon_0$ este permitivitatea electrică a vidului. Folosind analiza dimensională, determină valorile constantelor $\alpha, \beta, \gamma$ și $\delta$. În expresia dată, $\kappa$ este o constantă adimensională. În continuarea problemei, se cunoaște că valoarea sa este $\dfrac{1}{6\pi}$.

d) (1,5 puncte) Pentru a estima cât timp va rămâne electronul pe stratul $n_2$, până când pierde energie prin emisia unui foton și coboară pe stratul $n_1 < n_2$, presupune că pierderea de energie ar fi datorată radiației Larmor. Determină expresia acestei durate de viață $\tau$. Calculează valoarea numerică în cazul tranziției Ly–$\alpha$ a hidrogenului.

e) (1 punct) Estimează incertitudinea energiei fotonului emis $\Delta E$ și a lungimii de undă $\Delta\lambda$, presupunând că lungimea de undă centrală a liniei spectrale este $\lambda_0$.

f) (1,5 puncte) Explică efectul presiunii gazului asupra lărgimii liniei spectrale. Comparând spectrele de emisie provenite de la o stea pitică albă și de la o stea gigantă roșie, care dintre ele ar prezenta linii mai largi? Justifică răspunsul cu atenție.

Se consideră cunoscute următoarele mărimi: $c = 2{,}998\cdot 10^8$ m/s (viteza luminii în vid), $e = 1{,}602\cdot 10^{-19}$ C (sarcina electrică elementară), $m_e = 9{,}109\cdot 10^{-31}$ kg (masa electronului), $\varepsilon_0 = 8{,}854\cdot 10^{-12}$ F/m (permitivitatea electrică a vidului), $\hbar = \dfrac{h}{2\pi} = 1{,}055\cdot 10^{-34}$ J·s (constanta redusă a lui Planck).

## Solution

**a)** Cuantificarea momentului cinetic: $L = n\hbar = m_ev_nr_n$. Legea a II-a a lui Newton pe direcția radială: $\dfrac{m_ev_n^2}{r_n} = \dfrac{Ze^2}{4\pi\varepsilon_0r_n^2}$. Rezultă
$$v_n = \frac{Ze^2}{4\pi\varepsilon_0n\hbar},\qquad r_n = \frac{4\pi\varepsilon_0n^2\hbar^2}{Ze^2m_e},\qquad a_n = \frac{v_n^2}{r_n} = \frac{Z^3e^6m_e}{64\pi^3\varepsilon_0^3n^4\hbar^4}.$$

**b)** Energia cinetică $E_{c,n} = \dfrac{m_ev_n^2}{2} = \dfrac{Z^2e^4m_e}{32\pi^2\varepsilon_0^2n^2\hbar^2}$, energia potențială $E_{p,n} = -\dfrac{Ze^2}{4\pi\varepsilon_0r_n} = -\dfrac{Z^2e^4m_e}{16\pi^2\varepsilon_0^2n^2\hbar^2}$, energia totală
$$E_n = E_{p,n} + E_{c,n} = -\frac{Z^2e^4m_e}{32\pi^2\varepsilon_0^2n^2\hbar^2}.$$
Constanta Rydberg apare în lungimea de undă a fotonului emis la tranziția $n_2 \to n_1$: $\dfrac1\lambda = Z^2R\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$. Energia fotonului este diferența energiilor, $\dfrac{2\pi\hbar c}{\lambda} = \dfrac{Z^2e^4m_e}{32\pi^2\varepsilon_0^2\hbar^2}\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$. Prin identificare
$$R = \frac{e^4m_e}{64\pi^3\varepsilon_0^2c\hbar^3} = 1{,}096\cdot 10^7\ \text{m}^{-1}.$$

**c)** Dimensiuni (în SI): $[P] = \text{kg m}^2\text{s}^{-3}$, $[a] = \text{m s}^{-2}$, $[q] = \text{C}$, $[\varepsilon_0] = \text{C}^2\text{s}^2\text{kg}^{-1}\text{m}^{-3}$, $[c] = \text{m s}^{-1}$. Sistemul de ecuații:
$$\delta = -1,\quad \alpha + \gamma - 3\delta = 2,\quad -2\alpha - \gamma + 2\delta = -3,\quad \beta + 2\delta = 0,$$
cu unica soluție $\alpha = \beta = 2$, $\gamma = -3$, $\delta = -1$. Deci
$$P = \frac{q^2a^2}{6\pi c^3\varepsilon_0}.$$

**d)** Dacă pierderea de energie s-ar datora radiației Larmor, timpul de viață al stării excitate ar fi $\tau = (E_{n_2} - E_{n_1})/P$. Înlocuind mărimile de mai sus (cu $P = \dfrac{e^2a_{n_2}^2}{6\pi c^3\varepsilon_0}$):
$$\tau = \frac{768\pi^5\varepsilon_0^5c^3\hbar^6}{m_eZ^4e^{10}}\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)n_2^8 = \frac{3\varepsilon_0cm_e}{16\pi e^2Z^4R^2}\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)n_2^8.$$
Pentru tranziția Ly–$\alpha$ a hidrogenului ($n_2 = 2$, $n_1 = 1$):
$$\tau_{Ly-\alpha} = \frac{36\varepsilon_0cm_e}{\pi e^2R^2} \approx 9{,}0\cdot 10^{-9}\ \text{s}.$$
Timpul mediu de tranziție este de ordinul nanosecundelor, estimare care nu este departe de rezultatul precis dedus prin calcule bazate pe mecanica cuantică.

**e)** Principiul incertitudinii: $\Delta E\,\Delta t \ge \hbar/2$; incertitudinea timpului de viață este de ordinul timpului de viață însuși, $\Delta t \sim \tau$, deci
$$\Delta E \approx \frac{\hbar}{\tau} = \frac{m_eZ^4e^{10}}{768\pi^5\varepsilon_0^5c^3\hbar^5n_2^8}\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)^{-1}$$
(sau, alternativ, $\Delta E \approx \dfrac{16\pi e^2Z^4R^2\hbar}{3\varepsilon_0cm_en_2^8}\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)^{-1}$). Pentru lungimea de undă: $\Delta E = \dfrac{hc}{\lambda_0} - \dfrac{hc}{\lambda_0 + \Delta\lambda} \approx \dfrac\hbar\tau$ și, cu $\Delta\lambda \ll \lambda_0$,
$$\Delta\lambda \approx \frac{\lambda_0^2}{2\pi c\tau}.$$
(Numeric, pentru Ly–$\alpha$, $\lambda_0 = 121{,}6$ nm: $\Delta E \approx 1{,}2\cdot 10^{-26}$ J, $\Delta\lambda \approx 9\cdot 10^{-16}$ m.)

**f)** Când presiunea gazului este ridicată, concentrația particulelor este ridicată, iar drumul liber mediu scade. Se produc mai multe ciocniri între particule pe unitatea de timp, ceea ce scade timpul mediu de viață al stărilor excitate. Deci cu cât presiunea gazului este mai mare, liniile spectrale se lărgesc.

Accelerația gravitațională la suprafața unei pitice albe este mai mare decât la suprafața unei gigante roșii, întrucât $g \propto M/R^2$, iar piticele sunt mult mai dense și au o rază mult mai mică. Gradientul de presiune este proporțional cu $\rho g$, ambii factori fiind mai mari în cazul piticei albe. Așadar, **o stea pitică albă** va produce un spectru cu linii semnificativ mai largi decât o gigantă roșie, datorită presiunii mult mai ridicate a gazelor de la suprafața piticei albe.
