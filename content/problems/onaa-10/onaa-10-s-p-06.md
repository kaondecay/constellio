---
id: onaa-10-s-p-06
title: Joncțiuni cosmice
contest: ONAA
year: 2010
round: Seniori
topics: [Celestial mechanics]
difficulty: 5
answer: a) $\Delta v = \sqrt{KM\left(\frac{2}{R}-\frac{1}{a}\right)} - \sqrt{\frac{KM}{R}}$; b) $\Delta R = \frac{2L}{3t_1}\sqrt{\frac{R_P}{g_0}}$; c) $\Delta R = \frac{2(2\pi R_P - L)}{3t_2}\sqrt{\frac{R_P}{g_0}}$
---

## Problem

(10 puncte) Aflată într-o misiune cosmică specială, naveta spațială Columbia a fost dirijată să evolueze în jurul Pământului pe aceeași orbită circulară foarte joasă, pe care evoluează și stația cosmică Saliut, în scopul realizării joncțiunii celor două vehicule cosmice. La un anumit moment, când stația Saliut se află pe orbita circulară comună, în fața navetei Columbia, la distanța $L$ (măsurată pe arcul de cerc delimitat de pozițiile instantanee ale celor două vehicule), cosmonauții de pe Columbia, printr-o manevră specială rapidă, au obligat naveta spațială Columbia să treacă pe o orbită circulară temporară, puțin mai joasă. După timpul $t_1$, evoluând pe orbita circulară temporară, naveta Columbia a ajuns din urmă stația Saliut (Columbia și Saliut se află pe aceeași direcție spre centrul Pământului), pentru ca apoi, printr-o altă manevră specială de scurtă durată, să se realizeze revenirea navetei Columbia pe orbita circulară de bază și să se facă joncțiunea celor două vehicule cosmice. Joncțiunea a două vehicule cosmice însemnează alăturarea acestora într-un moment când viteza relativă a unuia în raport cu celălalt este nulă. Cele două vehicule cosmice se consideră puncte materiale.

a) Să se stabilească expresia vitezei unghiulare a unui satelit, care evoluează în jurul Pământului pe o orbită circulară cu raza $R$, cunoscând accelerația gravitațională terestră la sol, $g_0$, și raza planetei Pământ, $R_P$. Să se compare vitezele a doi sateliți în evoluția lor pe aceeași orbită circulară cu raza $R$, când distanța unghiulară dintre sateliți este $\alpha$. Să se analizeze posibilitatea alăturării sateliților, în perspectiva joncțiunii lor, fără ca ei să fie scoși de pe orbita circulară sau scoțând unul dintre ei de pe orbita circulară, prin manevre reactive speciale executate de cosmonauți, care pot determina numai creșteri sau scăderi ale modulelor vitezelor celor două vehicule cosmice. Să se determine variațiile modulului vectorului viteză care trebuie să fie provocate unuia dintre sateliți pentru a realiza joncțiunea celor doi sateliți. Se cunosc: $M$ – masa planetei Pământ și $K$ – constanta atracției gravitaționale.

b) Să se determine diferența dintre raza orbitei circulare de bază a stației Saliut și raza orbitei circulare temporare a navetei spațiale Columbia, $\Delta R$, datorată manevrelor reactive speciale pentru realizarea joncțiunii celor două vehicule cosmice, în condițiile precizate anterior.

c) Să se analizeze, cu același scop, și varianta în care, prin manevra specială executată de cosmonauții de pe Columbia, orbita temporară a navetei spațiale Columbia a fost puțin mai înaltă decât orbita stației cosmice Saliut, știind că joncțiunea celor două vehicule s-a realizat și în acest caz, dar după un timp $t_2$. Să se determine diferența dintre raza orbitei circulare temporare a navetei spațiale Columbia și raza orbitei circulare de bază a stației Saliut, $\Delta R$.

Manevrele speciale, rapide, executate de cosmonauții de pe Columbia, implică activarea unor motoare reactive. Duratele acestor manevre speciale sunt neglijabile. În rest, mișcarea navetei spațiale Columbia se face numai sub acțiunea atracției gravitaționale a Pământului. Mișcarea stației cosmice Saliut se face permanent numai sub acțiunea atracției gravitaționale terestre. Se va admite că $(1 \pm x)^n \approx 1 \pm nx$, dacă $x \ll 1$.

## Solution

**a)** Din $\omega^2 R = g_0 R_P^2 / R^2$ rezultă

$$\omega = \frac{R_P}{R}\sqrt{\frac{g_0}{R}} = \sqrt{\frac{g_0 R_P^2}{R^3}}, \qquad v = \omega R = \sqrt{\frac{KM}{R}} .$$

Doi sateliți pe aceeași orbită circulară au aceeași viteză, deci distanța unghiulară dintre ei $\alpha$ nu se modifică și ei nu se pot alătura fără o manevră.

Fie A satelitul din față și B cel urmăritor, la distanța unghiulară $\alpha$. Dacă B își mărește viteza până la $v_{max}$, el trece pe o elipsă cu Pământul în focarul apropiat, iar perioada lui crește.

![Satelitul urmăritor trece pe o elipsă](/problems/onaa-10-s-p-06-fig1.png)

Condiția ca cei doi sateliți să ajungă simultan în poziția inițială a lui B este ca, în timpul $t$ în care A parcurge unghiul $\beta = 2\pi - \alpha = \omega t$, B să parcurgă o elipsă completă, adică $t = T$ cu $T = 2\pi\sqrt{a^3/(KM)}$. Rezultă

$$\frac{2\pi - \alpha}{\omega} = 2\pi\sqrt{\frac{a^3}{KM}} \quad\Rightarrow\quad a = \left[\frac{(2\pi-\alpha)^2\,KM}{4\pi^2\omega^2}\right]^{1/3}.$$

Din conservarea energiei în punctul de lansare ($r = R$):

$$\frac{v_{max}^2}{2} - \frac{KM}{R} = -\frac{KM}{2a} \quad\Rightarrow\quad v_{max} = \sqrt{KM\left(\frac{2}{R} - \frac{1}{a}\right)} .$$

Variația necesară a modulului vitezei este

$$\Delta v = v_{max} - v = \sqrt{KM\left(\frac{2}{R} - \frac{1}{a}\right)} - \sqrt{\frac{KM}{R}} .$$

La revenirea în punctul B, viteza este readusă la valoarea inițială $v$.

**b)** Fie $R$ raza orbitei de bază (a stației Saliut, cu viteza unghiulară $\omega_S$) și $R - \Delta R$ raza orbitei temporare (a navetei Columbia, cu viteza unghiulară $\omega_C > \omega_S$). Naveta parcurge, în timpul $t_1$, un unghi mai mare decât stația, cu $L/R$:

$$\omega_C t_1 = \omega_S t_1 + \frac{L}{R} \quad\Rightarrow\quad \omega_C - \omega_S = \frac{L}{R\,t_1}.$$

![Joncțiunea, cu orbita temporară mai joasă](/problems/onaa-10-s-p-06-fig2.png)

Pe de altă parte, cu $R \approx R_P$ și $\Delta R \ll R_P$,

$$\omega_C - \omega_S = \sqrt{\frac{g_0}{R_P}}\left[\left(1 - \frac{\Delta R}{R_P}\right)^{-3/2} - 1\right] \approx \sqrt{\frac{g_0}{R_P}}\;\frac{3}{2}\frac{\Delta R}{R_P}.$$

Egalând cele două expresii se obține

$$\Delta R = \frac{2L}{3t_1}\sqrt{\frac{R_P}{g_0}} .$$

**c)** Dacă orbita temporară este mai înaltă, naveta se mișcă mai lent ($\omega_C < \omega_S$), iar joncțiunea are loc când stația, cu viteza unghiulară mai mare, ajunge din urmă naveta din spate, după un timp $t_2$ în care stația parcurge cu $2\pi - L/R$ mai mult decât naveta.

![Joncțiunea, cu orbita temporară mai înaltă](/problems/onaa-10-s-p-06-fig3.png)

$$\omega_S - \omega_C = \frac{2\pi R - L}{R\,t_2} \approx \frac{2\pi R_P - L}{R_P\,t_2}.$$

Cu aceeași dezvoltare, $\omega_S - \omega_C \approx \sqrt{g_0/R_P}\;\dfrac{3}{2}\dfrac{\Delta R}{R_P}$, deci

$$\Delta R = \frac{2\,(2\pi R_P - L)}{3\,t_2}\sqrt{\frac{R_P}{g_0}} .$$

*Notă:* în barem, în dreptul vitezei $v$ din finalul punctului a) apare scris $\sqrt{g_0R_P^2/R^3}$, care este o viteză unghiulară; viteza liniară pe orbita circulară este $\sqrt{KM/R} = R_P\sqrt{g_0/R}$.
