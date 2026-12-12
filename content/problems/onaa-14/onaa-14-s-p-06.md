---
id: onaa-14-s-p-06
title: Stea neutronică
contest: ONAA
year: 2014
round: Seniori
topics: [Binaries and Variables, Celestial mechanics]
difficulty: 4
answer: a) $r = \dfrac{2\tau c}{\pi T(\Delta\theta+\Delta\phi)}\sqrt{\dfrac{2\Delta\lambda}{(\lambda_0+\Delta\lambda)\Delta\phi}\sqrt{\dfrac{P}{\sigma}}}$; b) $r_{min} = r_0\dfrac{v_0\sqrt{KMr_0}-KM}{v_0^2r_0-KM}$; c) $r_{max} = r_0\dfrac{v_0\sqrt{KMr_0}+KM}{KM-v_0^2r_0}$
---

## Problem

(10 puncte) Subiectul II – Probleme lungi

**Stea neutronică.** Se știe foarte bine că multe stele formează sisteme binare. Un tip de stele binare este alcătuit dintr-o stea obișnuită, cu masa $m_0$ și raza $R$ și o stea neutronică, compactă și cu masa mult mai mare, $M$, care se rotesc în jurul centrului lor de masă. În tot ceea ce urmează se neglijează mișcarea Pământului.

Observații terestre efectuate asupra unui astfel de sistem binar furnizează următoarele informații:

– deplasarea unghiulară maximă a stelei obișnuite este $\Delta\theta$, iar deplasarea unghiulară maximă a stelei neutronice este $\Delta\phi$, așa cum indică figura 1;

– timpul necesar pentru aceste deplasări maxime este $\tau$;

– caracteristicile radiației stelei obișnuite arată că la suprafața ei temperatura este $T$, iar energia radiantă incidentă pe unitatea de arie la suprafața Pământului, în unitatea de timp, este $P$;

– linia spectrală a calciului în această radiație are o lungime de undă care diferă de aceea normală, $\lambda_0$, cu $\Delta\lambda$, numai datorită câmpului gravitațional al stelei obișnuite.

![Fig. 1: deplasările unghiulare ale celor două stele](/problems/onaa-14-s-p-06-fig1.png)

a) Să se determine distanța $r$ de la Pământ la sistemul stelar binar considerat, numai în funcție de valorile mărimilor observate și de constantele fizice universale care intervin.

b) Presupunem acum că $M \gg m_0$, astfel încât steaua obișnuită se rotește în jurul stelei neutronice pe o orbită circulară cu raza $r_0$. Steaua obișnuită începe să emită gaz spre steaua neutronică cu viteza relativă $\vec v_0$, față de steaua obișnuită, așa cum indică figura 2.

![Fig. 2: emisia de gaz de către steaua obișnuită](/problems/onaa-14-s-p-06-fig2.png)

Admițând că steaua neutronică este sursa dominantă de acțiune gravitațională și neglijând schimbările de orbită ale stelei obișnuite, să se determine distanța minimă, $r_{min}$, la care se apropie gazul de steaua neutronică. Se cunoaște constanta atracției universale, $K$.

c) Să se determine distanța maximă, $r_{max}$, la care ajunge gazul față de steaua neutronică.

## Solution

**a)** Între cele două poziții extreme (la intervalul $\tau$) fiecare stea parcurge jumătate de orbită, deci $T_{orb} = 2\tau$ și $\omega = \pi/\tau$. Dacă $D$ este distanța dintre stele, deplasările unghiulare maxime dau $D = r(\Delta\theta+\Delta\phi)/2$, iar raportul maselor este $m_0/M = \Delta\phi/\Delta\theta$, deci $K(m_0+M) = Km_0\,\dfrac{\Delta\theta+\Delta\phi}{\Delta\phi}$.

Legea a treia a lui Kepler: $\omega^2D^3 = K(m_0+M)$. Deplasarea gravitațională spre roșu a liniei calciului dă $\dfrac{\Delta\lambda}{\lambda_0+\Delta\lambda} = \dfrac{Km_0}{Rc^2}$. Din $P = \sigma T^4R^2/r^2$ se obține $R = \dfrac{r}{T^2}\sqrt{P/\sigma}$. Eliminând $m_0$, $M$ și $R$:

$$r = \frac{2\tau c}{\pi T(\Delta\theta+\Delta\phi)}\sqrt{\frac{2\Delta\lambda}{(\lambda_0+\Delta\lambda)\Delta\phi}\sqrt{\frac{P}{\sigma}}}.$$

**b), c)** Gazul pornește din poziția stelei obișnuite cu viteza orbitală $v_c = \sqrt{KM/r_0}$ (tangențială) la care se adaugă $v_0$ (dirijată spre steaua neutronică, ca în figura 2). Se conservă momentul cinetic și energia. În punctele de întoarcere viteza este pur tangențială; cu $x = r/r_0$ și $u = v_0^2r_0/(KM)$ se obține ecuația

$$(u-1)x^2 + 2x - 1 = 0 \;\Rightarrow\; x_{min} = \frac{1}{1+\sqrt u},\quad x_{max} = \frac{1}{1-\sqrt u}\ \ (u<1).$$

Adică

$$r_{min} = r_0\frac{v_0\sqrt{KMr_0}-KM}{v_0^2r_0-KM} = \frac{r_0}{1+\sqrt u} < r_0,\qquad r_{max} = r_0\frac{v_0\sqrt{KMr_0}+KM}{KM-v_0^2r_0} = \frac{r_0}{1-\sqrt u} > r_0.$$

$r_{max}$ există doar pentru $v_0 < \sqrt{KM/r_0}$; altfel gazul nu mai are un punct de întoarcere exterior.

*Notă a redactorilor:* baremul oficial dă doar rezultatele finale; demonstrațiile de mai sus sunt refăcute de redactori și conduc exact la formulele din barem.
