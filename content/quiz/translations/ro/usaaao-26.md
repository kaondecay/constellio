=== usaaao-26-r1-g-01
O planetă se mișcă pe o orbită circulară, într-un plan fix, cu viteza unghiulară $\omega$, iar $\hat n$ este un versor perpendicular pe planul orbitei. Vectorul viteză al planetei în funcție de timp este

$$
\vec v(t) = v_0\left(\cos(\omega t)\,\hat i + \sin(\omega t)\,\hat j\right)
$$

Definim $\vec a(t) = \dfrac{d\vec v}{dt}$. Care dintre următoarele afirmații este **corectă**? (Aici $\hat i$ și $\hat j$ sunt versori ortogonali din planul orbitei.)

## Choices
- $\vec a$ este mereu paralel cu $\vec v$
- $\vec a$ are modulul $v_0\omega$ și este perpendicular pe $\vec v$
- $\vec a$ este nul, deoarece modulul lui $\vec v$ este constant
- $\vec v\cdot\vec a = v_0^2\omega$
- $\vec a$ este paralel cu $\hat n$

## Solution
Derivând,

$$
\vec a = v_0\omega\left(-\sin(\omega t)\,\hat i + \cos(\omega t)\,\hat j\right)
$$

deci $|\vec a| = v_0\omega$ și $\vec v\cdot\vec a = 0$: accelerația este perpendiculară pe viteză și se află în planul orbitei.

=== usaaao-26-r1-g-02
O planetă de masă $m$ orbitează o stea de masă $M$ pe o orbită eliptică cu semiaxa mare $a$ și excentricitatea $e$, unde $M\gg m$. Care dintre următoarele afirmații este **adevărată**?

## Choices
- Viteza orbitală este maximă la afeliu, datorită conservării energiei
- Planeta se mișcă pe un cerc perfect în jurul stelei, indiferent de excentricitate
- Perioada orbitală depinde de excentricitate prin legea a treia a lui Kepler
- Limita Roche crește dacă densitatea planetei scade
- Toate cele cinci puncte Lagrange corespund unor echilibre stabile

## Solution
Viteza este maximă la periheliu, orbita este o elipsă, iar $T^2\propto a^3$ nu depinde de excentricitate. Dintre punctele Lagrange, L1, L2 și L3 sunt instabile; doar L4 și L5 pot fi stabile.

Limita Roche variază ca

$$
r_R\propto\left(\frac{\rho_\star}{\rho_p}\right)^{1/3}
$$

deci crește când densitatea planetei scade.

=== usaaao-26-r1-g-03
Astronomi din Statele Unite observă o galaxie spirală și îi măsoară curba de rotație. Ei constată că, dincolo de raza $r_0$, viteza orbitală a stelelor rămâne aproximativ constantă, egală cu $v_0$. Care dintre următoarele concluzii este **cea mai corectă**?

## Choices
- Densitatea de masă a galaxiei trebuie să scadă mai repede decât $1/r^2$
- Masa totală cuprinsă devine constantă pentru $r > r_0$
- Profilul de luminozitate urmează direct distribuția masei
- Masa cuprinsă în interiorul razei $r$ crește aproximativ liniar cu $r$
- Galaxia nu poate conține o gaură neagră supermasivă centrală

## Solution
Pentru mișcarea circulară,

$$
\frac{GM(r)}{r^2} = \frac{v_0^2}{r} \implies M(r) = \frac{v_0^2}{G}r
$$

Masa cuprinsă crește liniar cu raza (densitatea $\rho\propto r^{-2}$), chiar acolo unde materia vizibilă este rară, ceea ce indică existența unui halou de materie întunecată. Acest lucru nu spune nimic despre existența unei găuri negre centrale.

=== usaaao-26-r1-g-04
![Imagine a întregului cer nocturn, cu o semilună](/problems/usaaao-26-r1-g-04-sky.png)

Ați naufragiat pe o insulă îndepărtată, undeva pe Pământ, la o dată și o oră necunoscute (în secolul XXI). Priviți în sus și vedeți cerul nocturn din imaginea de mai sus. (Pentru claritate: partea luminată a Lunii este cea din stânga.)

Care este cea mai bună estimare a latitudinii voastre?

## Choices
- $40^\circ$ N
- $20^\circ$ N
- $0^\circ$
- $20^\circ$ S
- $40^\circ$ S

## Solution
Orientarea lui Orion și a Câinelui Mare arată că nordul este sus. Steaua Polară nu se vede, iar Orion, care se află pe ecuatorul ceresc, este în jumătatea nordică a cerului, deci ne aflăm în emisfera sudică.

Crucea Sudului indică polul sud ceresc, care trebuie să se afle acolo unde axa ei întâlnește meridianul. Acest punct este aproape de orizont, deci $20^\circ$ S este o estimare mai bună decât $40^\circ$ S. Faptul că Câinele Mare este aproape de zenit duce la același rezultat.

=== usaaao-26-r1-g-05
![Imagine a întregului cer nocturn, cu o semilună](/problems/usaaao-26-r1-g-04-sky.png)

Ați naufragiat pe o insulă îndepărtată, undeva pe Pământ, la o dată și o oră necunoscute (în secolul XXI). Priviți în sus și vedeți cerul nocturn din imaginea de mai sus. (Pentru claritate: partea luminată a Lunii este cea din stânga.)

Care este cea mai bună estimare a lunii anului?

## Choices
- Ianuarie
- Aprilie
- Iulie
- Septembrie
- Noiembrie

## Solution
Luna este luminată în proporție de aproximativ o treime, cu partea luminată spre est, deci este o Lună în descreștere, iar Soarele se află la aproximativ $60^\circ$ est de ea, de-a lungul eclipticii. Luna se află în Leu, unde Soarele este în septembrie, deci Soarele este cu aproximativ două luni mai departe: noiembrie.

=== usaaao-26-r1-g-06
![Imagine a întregului cer nocturn, cu o semilună](/problems/usaaao-26-r1-g-04-sky.png)

Ați naufragiat pe o insulă îndepărtată, undeva pe Pământ, la o dată și o oră necunoscute (în secolul XXI). Priviți în sus și vedeți cerul nocturn din imaginea de mai sus. (Pentru claritate: partea luminată a Lunii este cea din stânga.)

Care este cea mai bună estimare a orei (față de amiaza solară locală)?

## Choices
- 20:00
- 22:00
- 00:00
- 02:00
- 04:00

## Solution
O Lună în descreștere se vede pe cerul estic, deci trebuie să fie dimineața devreme, cu puțin înainte de răsărit. Cea mai bună estimare este ora 04:00; la ora 02:00, Luna ar fi încă aproape de orizont.

=== usaaao-26-r1-g-07
Una dintre cele mai cunoscute predicții ale lui Stephen Hawking este existența radiației Hawking: găurile negre se comportă ca niște corpuri negre termice și, prin urmare, trebuie să emită radiație de corp negru. Conform lui Hawking, o gaură neagră radiază un spectru de corp negru cu lungimea de undă a maximului $\lambda_{max}$ proporțională cu raza ei Schwarzschild $R_s$. Considerați că suprafața corpului negru se află la orizontul evenimentelor.

Conform legilor termodinamicii și ale radiației de corp negru, în acest model, cum depinde puterea $P$ radiată de o gaură neagră de masa ei $M$?

## Choices
- $P\propto M^{-5}$
- $P\propto M^{-4}$
- $P\propto M^{-3}$
- $P\propto M^{-2}$
- $P\propto M^{-1}$

## Solution
Conform legii lui Wien, $T\propto\lambda_{max}^{-1}\propto R_s^{-1}\propto M^{-1}$, deoarece $R_s = 2GM/c^2$. Conform legii Stefan-Boltzmann,

$$
P\propto T^4R_s^2\propto M^{-4}M^2 = M^{-2}
$$

=== usaaao-26-r1-g-08
O gaură neagră emite radiație Hawking ca un corp negru a cărui lungime de undă a maximului este proporțională cu raza Schwarzschild, cu suprafața la orizontul evenimentelor. Interpretați puterea radiată $P$ ca o pierdere treptată a energiei proprii a găurii negre, $E = Mc^2$. Considerați graficul masei găurii negre în funcție de timp. Care dintre următoarele descrie cel mai bine forma graficului?

## Choices
- Crescător și convex
- Constant
- Descrescător și concav
- Descrescător liniar
- Descrescător și convex

## Solution
În acest model $P\propto M^{-2}$, iar $P = -dE/dt$, deci $dM/dt\propto -M^{-2}$. Masa scade și, pe măsură ce scade, panta devine tot mai negativă, deci graficul este concav (curbat în jos).

=== usaaao-26-r1-g-09
Asteroidul Pallas orbitează Soarele cu semiaxa mare de 2,77 UA. Care este perioada lui orbitală în jurul Soarelui, în ani?

## Choices
- $(2{,}77)^{1/2}$
- $(2{,}77)^{3/2}$
- $(2{,}77)^{5/2}$
- $(2{,}77)^{2/3}$
- $(2{,}77)^{2/5}$

## Solution
Cu $a$ în UA și $P$ în ani, legea a treia a lui Kepler este $P^2 = a^3$, deci $P = a^{3/2}$.

=== usaaao-26-r1-g-10
Un satelit mic orbitează Pământul astfel încât rămâne mereu deasupra unui punct fix de pe ecuator. Folosind $5{,}97\times10^{24}$ kg pentru masa Pământului și $6{,}37\times10^6$ m pentru raza lui, la ce distanță de suprafața Pământului se află satelitul? Masa satelitului este de 300 kg, iar perioada orbitală de 86164 s. (Se cere înălțimea deasupra suprafeței Pământului, nu raza orbitei.)

## Choices
- $3{,}58\times10^6$ m
- 1,56 m
- $4{,}22\times10^7$ m
- $3{,}58\times10^7$ m
- Niciuna dintre variantele de mai sus

## Solution
Forța gravitațională asigură forța centripetă, $GMm/r^2 = m\omega^2r$, cu $\omega = 2\pi/T$, deci

$$
r^3 = \frac{GMT^2}{4\pi^2} \implies r\approx 4{,}216\times10^7\ \mathrm{m}
$$

iar înălțimea este $h = r - R = 3{,}58\times10^7$ m.

=== usaaao-26-r1-g-11
Patru stele strălucitoare au fost șterse de pe harta cerului de mai jos. Toate au magnitudini mai mici de 3,0. Alegeți varianta cu cele patru stele șterse de pe hartă.

![Hartă a cerului din care lipsesc patru stele strălucitoare](/problems/usaaao-26-r1-g-11-skymap.png)

## Choices
- α And, α CrB, β Her și α PsA
- α And, α Aql, β Cet și α Lyr
- α Aql, α CrB, β Her și α Peg
- β Cet, β Her, α Peg și α Oph
- α Aqr, α CrB, α Cyg și α Her

## Solution
Cele patru stele șterse de pe hartă sunt α And, α CrB, β Her și α PsA.

=== usaaao-26-r1-g-12
O formă de viață extraterestră dintr-un sistem planetar îndepărtat a observat un tranzit al lui Jupiter prin fața Soarelui. Tranzitul a fost central, adică centrul discului lui Jupiter a trecut prin centrul discului solar. Neglijând întunecarea spre margine, care dintre curbele de lumină de mai jos ar putea corespunde tranzitului lui Jupiter văzut de extraterestru?

Pe axa $x$ a graficelor este diferența de timp, în ore, față de mijlocul tranzitului, iar pe axa $y$ magnitudinea bolometrică aparentă a stelei.

**Curba de lumină A**

![Curba de lumină A](/problems/usaaao-26-r1-g-12-curve-a.png)

**Curba de lumină B**

![Curba de lumină B](/problems/usaaao-26-r1-g-12-curve-b.png)

**Curba de lumină C**

![Curba de lumină C](/problems/usaaao-26-r1-g-12-curve-c.png)

**Curba de lumină D**

![Curba de lumină D](/problems/usaaao-26-r1-g-12-curve-d.png)

**Curba de lumină E**

![Curba de lumină E](/problems/usaaao-26-r1-g-12-curve-e.png)

## Choices
- Curba de lumină A
- Curba de lumină B
- Curba de lumină C
- Curba de lumină D
- Curba de lumină E

## Solution
Adâncimea tranzitului este

$$
\Delta m = -2{,}5\log\frac{R_\odot^2-R_J^2}{R_\odot^2} = 1{,}15\times10^{-2}
$$

(Magnitudinile absolute depind de distanța observatorului; contează doar variația.)

Viteza orbitală a lui Jupiter este $v = \sqrt{GM_\odot/a}\approx 1{,}3\times10^4$ m/s, deci timpul dintre primul și al patrulea contact este

$$
\Delta t_{14} = \frac{2(R_\odot+R_J)}{v}\approx 1{,}2\times10^5\ \mathrm{s}\approx 33\ \mathrm{h}
$$

iar cel dintre primul și al doilea contact $\Delta t_{12} = 2R_J/v\approx 3$ h. Doar curba de lumină A are adâncimea, durata și intervalele dintre contacte corecte.

=== usaaao-26-r1-g-13
Care este cea mai mică distanță unghiulară dintre Algol (β Per) și Soare de-a lungul anului? Declinația lui Algol este $+40^\circ57'$, iar ascensia dreaptă 3h08min.

## Choices
- $11^\circ49'$
- $15^\circ45'$
- $22^\circ26'$
- $26^\circ56'$
- $29^\circ03'$

## Solution
Soarele se mișcă pe ecliptică, deci distanța minimă este latitudinea ecliptică $\beta$ a lui Algol. Din triunghiul format de polul eclipticii, polul ceresc și stea,

$$
\sin\beta = \sin\delta\cos\varepsilon - \cos\delta\sin\varepsilon\sin\alpha
$$

Cu $\delta = 40^\circ57'$, $\varepsilon = 23{,}44^\circ$ și $\alpha = 3\mathrm{h}08\mathrm{m} = 47^\circ$, obținem $\sin\beta = 0{,}3816$, deci $\beta = 22{,}43^\circ = 22^\circ26'$.

=== usaaao-26-r1-g-14
Considerați un nor de gaz fierbinte cu raza $R$ și puterea totală emisă (electromagnetic) $P$. Păstrând constante temperatura medie a particulelor și emisivitatea medie pe particulă, norul se extinde până la raza $2R$. Cum se schimbă puterea totală netă $P$ radiată, observată de la mare distanță, în cazul în care norul este optic subțire (adâncime optică $\tau\ll 1$) și, respectiv, optic gros (adâncime optică $\tau\gg 1$)? Presupuneți că numărul total de particule rămâne constant.

## Choices
- Rămâne aproximativ constantă, rămâne aproximativ constantă
- Rămâne aproximativ constantă, crește semnificativ
- Crește semnificativ, scade semnificativ
- Crește semnificativ, rămâne aproximativ constantă
- Crește semnificativ, crește semnificativ

## Solution
Într-un gaz optic subțire, lumina emisă de o particulă are o probabilitate foarte mică de a fi absorbită sau împrăștiată de alta, deci puterea emisă este suma contribuțiilor tuturor particulelor și rămâne aproximativ aceeași.

Un nor optic gros emite ca suprafața unui corp negru, $P = \sigma(4\pi r^2)\epsilon T^4$. Dublarea razei crește puterea de 4 ori.

=== usaaao-26-r1-g-15
Experimentele de telemetrie laser a Lunii arată că, din cauza efectelor de maree, semiaxa mare a orbitei lunare crește cu aproximativ 38 mm pe an. Presupunând că viteza de îndepărtare este constantă, cu cât crește, aproximativ, perioada siderală a Lunii în fiecare an din cauza acestei îndepărtări? Masa Lunii este $7{,}3\times10^{22}$ kg. Indiciu: $(1+x)^\beta\approx 1+\beta x$ pentru $|x|\ll 1$.

## Choices
- 230 $\mu$s
- 350 $\mu$s
- 380 $\mu$s
- 690 $\mu$s
- 230 ms

## Solution
Conform legii a treia a lui Kepler, $T = \sqrt{4\pi^2a^3/(G(M_\oplus+M_L))}$. Înlocuind $a\to a+\delta a$,

$$
\delta T\approx\frac32\frac{\delta a}{a}T
$$

Cu $\delta a = 38$ mm, $a = 3{,}844\times10^8$ m și $T\approx 2{,}36\times10^6$ s, $\delta T\approx 350\ \mu$s.

=== usaaao-26-r1-g-16
Kepler-22b este o exoplanetă descoperită prin metoda tranzitului, cu perioada orbitală de 290 de zile. Să presupunem că are masa $4{,}84\times10^{25}$ kg și un satelit asemănător Lunii, cu orbită progradă aproape de planul eclipticii sistemului Kepler-22 și semiaxa mare $7{,}70\times10^8$ m. Cât durează luna sinodică, adică intervalul dintre două luni pline succesive, pentru un observator de pe Kepler-22b? Puteți neglija masa satelitului.

## Choices
- 25,0 zile
- 27,3 zile
- 29,5 zile
- 30,2 zile
- 33,6 zile

## Solution
Perioada siderală a satelitului este

$$
T_{sid} = \sqrt{\frac{4\pi^2a^3}{GM}} = 27{,}34\ \text{zile}
$$

iar perioada sinodică rezultă din

$$
\frac{1}{T_{sin}} = \frac{1}{T_{sid}} - \frac{1}{290\ \text{zile}} \implies T_{sin} = 30{,}2\ \text{zile}
$$

=== usaaao-26-r1-g-17
O gaură neagră foarte rapidă trece prin centrul unui roi stelar mare. Deși nu se ciocnește direct cu nicio stea din roi și nu perturbă semnificativ atmosferele stelare, gaura neagră transferă o parte din impulsul ei mai multor stele aflate aproape de traiectoria sa. (Fenomenul se numește frecare dinamică gravitațională și poate fi explicat numai cu mecanica newtoniană.) Trece un timp și, din cauza interacțiunilor complexe dintre multe corpuri, energia și impulsul suplimentar se distribuie în tot roiul.

După un timp suficient de lung, care dintre următoarele afirmații despre sistem (comparativ cu situația dinaintea trecerii găurii negre) sunt probabil ADEVĂRATE, presupunând că nu mai apar alte perturbații?

(I) Lungimea de undă medie a maximului emisiei de corp negru a stelelor din roi scade semnificativ.

(II) În medie, stelele sunt mai depărtate unele de altele decât înainte.

(III) Stelele au viteze relative mai mici unele față de altele decât înainte.

## Choices
- Doar I
- Doar II
- Doar III
- II și III
- I și II

## Solution
Gaura neagră crește energia totală a roiului. După redistribuire, când roiul ajunge din nou la echilibru virial, energia potențială medie este mai mare, deci stelele sunt mai depărtate (II este adevărată), iar energia cinetică medie este **mai mică**, deci vitezele relative scad (III este adevărată).

I este falsă: energia adăugată se regăsește în mișcarea stelelor ca întreg, nu în căldura lor internă, deci spectrele lor rămân practic neschimbate.

=== usaaao-26-r1-g-18
Cea mai îndepărtată galaxie cunoscută, MoM-z14, a fost observată recent de Telescopul Spațial James Webb și are deplasarea spre roșu $z = 14{,}44$. Dacă temperatura actuală a radiației cosmice de fond este de 2,725 K, care era temperatura radiației cosmice de fond la MoM-z14?

## Choices
- 0,1887 K
- 39,35 K
- 42,07 K
- 568,2 K
- 3208 K

## Solution
Lungimile de undă erau mai mici de $1+z$ ori, iar conform legii lui Wien produsul $\lambda T$ este constant, deci

$$
T = (1+z)T_{acum} = 15{,}44\times 2{,}725 = 42{,}07\ \mathrm{K}
$$

=== usaaao-26-r1-g-19
O stea sferică are profilul de densitate descris de ecuația de mai jos:

$$
\rho(r) = \left(1-\frac{r^3}{R^3}\right)\rho_c, \qquad 0\le r\le R
$$

Exprimați $\rho_c$ în funcție de masa totală $M$ și raza stelei $R$.

## Choices
- $\frac{3M}{\pi R^3}$
- $\frac{15M}{8\pi R^3}$
- $\frac{3M}{2\pi R^3}$
- $\frac{21M}{16\pi R^3}$
- $\frac{6M}{5\pi R^3}$

## Solution
Integrând masa straturilor sferice,

$$
M = \int_0^R 4\pi r^2\rho_c\left(1-\frac{r^3}{R^3}\right)dr = 4\pi\rho_c\left(\frac{R^3}{3}-\frac{R^3}{6}\right) = \frac{2\pi}{3}R^3\rho_c
$$

deci $\rho_c = \dfrac{3M}{2\pi R^3}$.

=== usaaao-26-r1-g-20
Unele stele formate în Universul timpuriu se pot observa și astăzi. Dacă un observator vede una dintre ele și aceasta se află încă pe secvența principală, care este cel mai probabil masa ei?

## Choices
- $< 2\ M_\odot$
- $2-8\ M_\odot$
- $8-12\ M_\odot$
- $12-20\ M_\odot$
- $> 20\ M_\odot$

## Solution
O astfel de stea are nevoie de o durată de viață foarte lungă pe secvența principală. Durata de viață scade abrupt cu masa: stelele de peste câteva mase solare trăiesc doar milioane până la sute de milioane de ani, în timp ce stelele de aproximativ o masă solară sau mai puțin trăiesc zeci de miliarde de ani. Deci trebuie să fie o stea de masă mică.

=== usaaao-26-r1-g-21
Graficul următor arată viteza orbitală medie a stelelor în jurul centrului unei galaxii, în funcție de distanța față de centru. Graficul arată și vitezele orbitale așteptate (linia întreruptă) pe baza observațiilor materiei vizibile. Diferența dintre valorile observate și cele așteptate este atribuită materiei întunecate, invizibile.

![Curbele de rotație observată și așteptată ale unei galaxii](/problems/usaaao-26-r1-g-21-rotation.png)

Considerați razele orbitale din partea cea mai luminoasă a discului, la aproximativ $r\le 5000$ ani-lumină. Fie $M(r)$ masa totală (de toate tipurile) cuprinsă în interiorul distanței $r$ față de centrul galactic. Aproximând curba de rotație cu dreapta de ajustare pentru raze mici (linie-punct), putem deduce că $M(r)$ este aproximativ proporțională cu $r^n$, pentru o anumită valoare a lui $n$ (la $r$ mic).

Ținând cont de valoarea lui $n$, pentru $r\le 5000$ ani-lumină, care dintre următoarele ipoteze este **CEA MAI** compatibilă cu datele?

## Choices
- Aproape de centrul galactic, masa este concentrată în planul galactic (2D) și este aproape uniform distribuită în acesta
- Contribuția principală la $M(r)$ provine dintr-o gaură neagră supermasivă aflată în centrul galactic
- Respingerea față de centrul galactic datorată energiei întunecate produce o distribuție a masei de forma $\rho(r)\propto r^2$
- Interacțiunile gravitaționale complexe cu haloul de materie întunecată fac imposibile astfel de legi de putere, nicio valoare a lui $n$ nefiind compatibilă cu dreapta de ajustare
- Gazul, praful și stelele sunt distribuite aproximativ uniform în spațiul tridimensional aproape de centrul galactic, fără o dependență semnificativă a densității de rază

## Solution
Din $GM(r)m/r^2 = mv^2/r$ obținem $M(r)\propto v^2r$. Graficul arată $v\propto r$ la raze mici, deci $M\propto r^3$ și $n = 3$, ceea ce corespunde unei densități uniforme în trei dimensiuni. (Celelalte variante ar da $n = 2$, $0$, $5$ sau nicio valoare unică.)

=== usaaao-26-r1-g-22
Graficul următor arată viteza orbitală medie a stelelor în jurul centrului unei galaxii, în funcție de distanța față de centru, împreună cu vitezele așteptate pe baza materiei vizibile (linia întreruptă).

![Curbele de rotație observată și așteptată ale unei galaxii](/problems/usaaao-26-r1-g-21-rotation.png)

Pentru valori mai mari ale lui $r$, diferența dintre curba de rotație observată și cea așteptată devine mai semnificativă. Presupuneți că curba așteptată (gri, întreruptă) este calculată din distribuția întregii materii barionice („obișnuite”), iar curba observată (albă, continuă) se datorează materiei barionice împreună cu materia întunecată. În interiorul razei $r = 40000$ de ani-lumină față de centrul galactic, conform graficului, care dintre următoarele valori este cea mai apropiată de raportul dintre masa de materie întunecată și masa de materie barionică?

## Choices
- 2
- 5
- 10
- 25
- 50

## Solution
La rază fixă, $M(r)\propto v^2$. La 40000 de ani-lumină, viteza observată este de aproximativ 3 până la 3,5 ori mai mare decât cea așteptată, deci raportul dintre masa întunecată și cea barionică este $(v_{obs}/v_{aștept})^2 - 1$, adică aproximativ 9 până la 11. Cea mai apropiată variantă este 10.

=== usaaao-26-r1-g-23
Graficul următor arată viteza orbitală medie a stelelor în jurul centrului unei galaxii, în funcție de distanța față de centru, măsurată din lumina stelelor la raze mici și din emisia hidrogenului la 21 cm la raze mari.

![Curbele de rotație observată și așteptată ale unei galaxii](/problems/usaaao-26-r1-g-21-rotation.png)

Considerați următoarele trei afirmații legate de tehnicile folosite pentru măsurarea curbei de rotație, în contextul figurii.

(I) Praful interstelar este mai rece la valori mai mici ale lui $r$, așa că blochează mai puțin lumina stelelor.

(II) Stelele de tip O/B din brațele spirale ale galaxiilor emit cantități importante de radiație UV, ionizând norii de H-I din apropiere și împiedicând astfel emisia radiației de 21 cm în vecinătatea lor.

(III) Densitatea numerică mai mică a stelelor la valori mai mari ale lui $r$ face ca stelele existente să se miște de obicei cu viteze relativiste, ceea ce complică măsurarea vitezelor stelare prin efect Doppler.

Care dintre afirmațiile de mai sus sunt **ADEVĂRATE**?

## Choices
- Doar I
- Doar II
- Doar III
- Doar I și II
- Niciuna dintre ele

## Solution
I este falsă: praful este mai fierbinte la $r$ mic, unde se află mai aproape de mai multe stele.

II este adevărată: hidrogenul ionizat nu are un electron legat, deci nu poate suferi tranziția hiperfină care produce linia de 21 cm.

III este falsă: vitezele sunt de ordinul a 100 km/s peste tot, departe de valori relativiste.

=== usaaao-26-r1-g-24
Să presupunem că galaxia Honeyhive și galaxia Gold Leaf se află în direcții diametral opuse, văzute de pe Pământ, și că are loc următoarea succesiune de evenimente. Mai întâi, în galaxia Honeyhive explodează o supernovă de tip Ia. Apoi, astronomii de pe Pământ măsoară deplasarea spre roșu a liniilor spectrale ale supernovei din Honeyhive: $z = 0{,}5$. În același moment, o altă supernovă explodează în Calea Lactee. În final, extratereștri din galaxia Gold Leaf măsoară deplasările spre roșu ale supernovelor din Honeyhive și din Calea Lactee.

Dacă astronomii extratereștri măsoară pentru supernova din Calea Lactee deplasarea spre roșu $z = 0{,}8$, ce deplasare spre roșu vor măsura pentru supernova din Honeyhive?

Puteți presupune că vitezele proprii ale galaxiilor sunt neglijabile, că Universul este simplu, omogen și în expansiune izotropă, iar deplasarea spre roșu depinde doar de factorul de scală și este aceeași funcție de distanță pentru toți observatorii.

## Choices
- 0,2
- 0,4
- 1,3
- 1,7
- 2,7

## Solution
O linie emisă cu lungimea de undă $\lambda$ de supernova din Honeyhive ajunge la Pământ cu lungimea de undă $1{,}5\lambda$. De acolo, ea călătorește spre Gold Leaf împreună cu lumina supernovei din Calea Lactee, așa că ambele sunt întinse încă de 1,8 ori. În total, factorul este $1{,}8\times1{,}5 = 2{,}7$, deci $z = 1{,}7$.

=== usaaao-26-r1-g-25
Liniile Balmer-α, H-I și Lyman-α sunt linii spectrale importante în astronomie, toate ale hidrogenului. Linia Balmer-α apare când un electron dintr-un atom de hidrogen trece din starea $n = 3$ în $n = 2$. Linia H-I provine de la un electron din stratul 1s al unui atom de hidrogen care suferă o tranziție de inversare a spinului între două niveluri hiperfine. Linia Lyman-α este linia de emisie care apare când un electron dintr-un atom de hidrogen trece din $n = 2$ în $n = 1$.

Ordonați aceste linii de la cea cu lungimea de undă **cea mai mică** la cea cu lungimea de undă **cea mai mare**.

## Choices
- Balmer-α, H-I, Lyman-α
- H-I, Balmer-α, Lyman-α
- Lyman-α, H-I, Balmer-α
- Lyman-α, Balmer-α, H-I
- Balmer-α, Lyman-α, H-I

## Solution
Conform formulei lui Rydberg,

$$
\frac1\lambda = R_H\left(\frac{1}{n_1^2}-\frac{1}{n_2^2}\right)
$$

tranziția $2\to1$ are o lungime de undă mai mică decât $3\to2$. Despicarea hiperfină este mult mai mică decât ambele, deci linia H-I are lungimea de undă cea mai mare. (Lyman-α este în ultraviolet, Balmer-α în vizibil, iar H-I în domeniul radio.)

=== usaaao-26-r1-g-26
Steaua X și steaua Y formează un sistem binar cu eclipse, în care steaua X este mai mare și o acoperă complet pe Y în timpul eclipsei. În timpul eclipsei principale, magnitudinea aparentă a sistemului crește cu 0,200, iar în timpul eclipsei secundare crește doar cu 0,100. Dacă $T_X$ și $T_Y$ sunt temperaturile superficiale ale stelelor X și Y, care dintre următoarele este o valoare posibilă a raportului $T_X/T_Y$? Neglijați întunecarea spre margine.

## Choices
- 0,679
- 1,000
- 1,176
- 1,414
- 2,000

## Solution
În ambele eclipse este ascunsă aceeași arie. Fracțiunile de lumină pierdute sunt $1-10^{-0{,}4\times0{,}200} = 0{,}168$ și $1-10^{-0{,}4\times0{,}100} = 0{,}0880$, deci raportul strălucirilor superficiale este $0{,}168/0{,}0880$, iar raportul temperaturilor este rădăcina de ordinul patru a acestuia. În funcție de care stea este mai fierbinte, $T_X/T_Y$ este

$$
\left(\frac{0{,}168}{0{,}0880}\right)^{1/4} = 1{,}176 \quad\text{sau}\quad 0{,}850
$$

Doar 1,176 se află printre variante.

=== usaaao-26-r1-g-27
Reprezentând distribuția asteroizilor din centura de asteroizi după semiaxa mare, observăm mai multe regiuni, numite „goluri Kirkwood”, în care orbitele asteroizilor sunt instabile din cauza unei rezonanțe orbitale cu Jupiter $(a = 5{,}20$ UA$)$. Ce rezonanță orbitală produce golul marcat cu săgeata?

![Histograma semiaxelor mari ale asteroizilor, cu un gol marcat](/problems/usaaao-26-r1-g-27-kirkwood.png)

## Choices
- 8:5
- 11:6
- 9:4
- 5:2
- 3:1

## Solution
Săgeata se află la aproximativ 2,82 UA. Conform legii a treia a lui Kepler, raportul dintre perioada lui Jupiter și cea a asteroidului este

$$
\left(\frac{5{,}20}{2{,}82}\right)^{3/2} = 2{,}50
$$

adică o rezonanță 5:2.

=== usaaao-26-r1-g-28
Mai jos este o diagramă HR a unui roi globular, realizată cu date Gaia DR3.

![Diagrama HR a unui roi globular, cu regiunile A, B, C și D](/problems/usaaao-26-r1-g-28-hr.png)

Figura are regiunile marcate „A”, „B”, „C” și „D”. 1) Identificați regiunea în care stelele ard hidrogen în nucleu. 2) Identificați regiunea în care stelele trec prin flash-ul heliului.

## Choices
- 1. Regiunea A; 2. Regiunea B
- 1. Regiunea A; 2. Regiunea C
- 1. Regiunea B; 2. Regiunea C
- 1. Regiunea B; 2. Regiunea D
- 1. Regiunea C; 2. Regiunea D

## Solution
A este secvența principală, unde hidrogenul fuzionează în nucleu. B este ramura gigantelor roșii, cu ardere a hidrogenului într-un strat. C este vârful ramurii gigantelor roșii, unde stelele de masă mică trec prin flash-ul heliului, începutul arderii heliului în nucleu. D este ramura orizontală, cu fuziunea heliului în nucleu și arderea hidrogenului într-un strat.

=== usaaao-26-r1-g-29
Care dintre următoarele valori este cea mai apropiată de raportul dintre numărul de fotoni de la Soare care lovesc Pământul în fiecare secundă și numărul de fotoni ai radiației cosmice de fond care lovesc Pământul în fiecare secundă? (Considerați radiația cosmică de fond un semnal de corp negru uniform și izotrop, cu $T_c\approx 2{,}725$ K. Ca indiciu, puteți considera că toți fotonii unei surse au energia corespunzătoare maximului emisiei.)

## Choices
- $5\times10^4$
- $2\times10^5$
- $3\times10^7$
- $1\times10^8$
- $4\times10^8$

## Solution
Puterea solară care lovește Pământul este $P_\odot' = \dfrac{\pi R_\oplus^2}{4\pi D^2}L_\odot$, unde $D$ este distanța Soare-Pământ. Puterea radiației cosmice de fond care îl lovește este egală cu cea pe care Pământul ar radia-o la temperatura $T_c$, în echilibru cu ea: $P_c' = 4\pi R_\oplus^2\sigma T_c^4$. Deoarece energia tipică a unui foton este proporțională cu $T$, numărul de fotoni pe secundă variază ca $P/T$:

$$
\frac{N_\odot}{N_c} = \frac{P_\odot'}{P_c'}\cdot\frac{T_c}{T_\odot} = \frac{L_\odot}{16\pi D^2\sigma T_c^3T_\odot}\approx 5{,}1\times10^4
$$

=== usaaao-26-r1-g-30
Considerați două galaxii. Galaxia S este o galaxie spirală cu brațe spirale albastre. Galaxia E este o galaxie eliptică fără stele albastre, doar cu stele roșii. Care dintre următoarele afirmații sunt probabil ADEVĂRATE?

(I) Putem găsi nebuloase planetare în ambele galaxii.

(II) În galaxia S are loc probabil formare stelară.

(III) În galaxia E are loc probabil formare stelară.

(IV) Supernovele de tip II sunt mai probabil de găsit în galaxia S.

(V) Supernovele de tip Ia sunt probabil de găsit doar în galaxia E.

## Choices
- (I), (II), (III)
- (I), (II), (IV)
- (I), (III), (IV)
- (I), (IV), (V)
- (II), (IV), (V)

## Solution
I este adevărată: nebuloasele planetare provin din stele de masă mică și intermediară, prezente atât în populațiile tinere, cât și în cele vechi. II este adevărată: brațele albastre indică stele masive cu viață scurtă și deci formare stelară recentă. III este falsă: E este veche și, în general, nu are gaz rece. IV este adevărată: supernovele de tip II provin din stele masive. V este falsă: supernovele de tip Ia provin din pitice albe în sisteme binare și apar atât în populațiile tinere, cât și în cele vechi.
