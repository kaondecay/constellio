=== usaaao-22-r1-g-01
Clasificați galaxiile următoare după clasificarea Hubble, în ordine, de la galaxia 1 la galaxia 5:

![Galaxia 1](/problems/usaaao-22-r1-g-01-galaxy1.png)

![Galaxia 2](/problems/usaaao-22-r1-g-01-galaxy2.png)

![Galaxia 3](/problems/usaaao-22-r1-g-01-galaxy3.png)

![Galaxia 4](/problems/usaaao-22-r1-g-01-galaxy4.png)

![Galaxia 5](/problems/usaaao-22-r1-g-01-galaxy5.png)

## Choices
- Sb, Sc, particulară, E2, neregulată
- Sbc, E4, neregulată, Sb, particulară
- E3, Sbc, Sa, particulară, neregulată
- Sc, SBa, Sbc, E2, particulară
- Sa, SBb, E3, neregulată, particulară

## Solution
Galaxia 1 este o spirală fără bară, cu brațe strâns înfășurate, galaxia 2 o spirală barată, galaxia 3 o eliptică, galaxia 4 o galaxie neregulată, iar galaxia 5 o galaxie particulară (rest al unei fuziuni). Singura variantă compatibilă este Sa, SBb, E3, neregulată, particulară.

=== usaaao-22-r1-g-02
Orbita unei comete are următoarele caracteristici: excentricitatea $e = 0{,}995$ și distanța la afeliu $r_a = 5\cdot10^4$ UA. Se cunosc masa Soarelui $M_S = 1{,}98\cdot10^{30}$ kg și constanta gravitațională $G = 6{,}67\cdot10^{-11}\ \text{N m}^2/\text{kg}^2$. Determinați viteza cometei la afeliu.

## Choices
- 34,76 m/s
- 20,57 m/s
- 187,91 m/s
- 63,38 m/s
- 9,19 m/s

## Solution
Deoarece $r_a = a(1+e)$, $a = r_a/(1+e) \approx 2{,}51\times10^4$ UA. Ecuația vis-viva dă

$$v_a = \sqrt{GM_S\left(\frac{2}{r_a} - \frac{1}{a}\right)} = \sqrt{\frac{GM_S(1-e)}{r_a}} \approx 9{,}4\ \text{m/s}$$

Soluția oficială dă $9{,}19$ m/s, cu aproximativ 2% mai puțin, din cauza calculelor. Varianta e rămâne clar cea vizată: următoarea cea mai apropiată variantă este $20{,}57$ m/s.

=== usaaao-22-r1-g-03
Considerați următoarea orbită eliptică a unei comete în jurul unei stele:

![Orbită eliptică cu steaua într-un focar și capetele axei mici A (jos) și B (sus)](/problems/usaaao-22-r1-g-03-orbit.png)

Care dintre următoarele expresii dă timpul în care cometa ajunge din punctul A în punctul B, în funcție de perioada cometei ($T$) și excentricitatea orbitei ($e$)?

Presupuneți că sensul de mișcare pe orbită este **trigonometric** (invers acelor de ceasornic).

## Choices
- $\frac{T}{2}$
- $\left(\frac{e}{\pi}+\frac{1}{2}\right) T$
- $\left(\frac{1}{2}-\frac{e}{\pi}\right) T$
- $(1+e)\,\frac{T}{2}$
- $\frac{T e}{2}$

## Solution
Mergând în sens trigonometric de la A la B, cometa trece prin capătul îndepărtat al orbitei. Conform legii a doua a lui Kepler, timpul este proporțional cu aria măturată de raza vectoare dusă din stea. Această arie este jumătate din elipsă plus triunghiul cu baza $2b$ și înălțimea $ae$:

$$\frac{\Delta t}{T} = \frac{\frac{\pi ab}{2} + aeb}{\pi ab} = \frac{1}{2} + \frac{e}{\pi}$$

=== usaaao-22-r1-g-04
Care este cea mai scurtă distanță (pe suprafața Pământului) dintre două puncte de pe ecuator separate de $30^\circ$ în longitudine? Dar cea mai scurtă distanță (pe suprafața Pământului) dintre ele dacă ambele se află la latitudinea de $60^\circ$, separate în continuare de $30^\circ$ în longitudine? (Pentru simplitate, considerați Pământul o sferă.)

## Choices
- 3336 km, 1668 km
- 3336 km, 1654 km
- 6672 km, 3336 km
- 3298 km, 1649 km
- 3298 km, 1668 km

## Solution
Pe ecuator, care este un cerc mare, $d = R_\oplus\,\pi/6 \approx 3336$ km.

La latitudinea de $60^\circ$, paralelul nu este un cerc mare, deci drumul cel mai scurt nu este de-a lungul lui. În triunghiul sferic format de cele două puncte și pol, cele două laturi sunt de $30^\circ$, iar unghiul dintre ele este de $30^\circ$:

$$\cos c = \cos^2 30^\circ + \sin^2 30^\circ\cos 30^\circ = \frac{6+\sqrt3}{8} \quad\Rightarrow\quad c \approx 0{,}2595\ \text{rad}$$

deci $d = R_\oplus c \approx 1654$ km.

=== usaaao-22-r1-g-05
Doi asteroizi (sferici), Ek și Do, orbitează în spațiul liber în jurul centrului lor de masă, aflat în repaus. Ek are masa $7M_{Lună}$, iar Do are masa $1{,}4M_{Lună}$, unde $M_{Lună}$ este masa Lunii. Care este raportul dintre momentul cinetic al întregului sistem și momentul cinetic al lui Do față de centrul de masă al sistemului?

## Choices
- 26
- 6
- 1,2
- 1,04
- 0,1667

## Solution
Distanțele până la centrul de masă sunt invers proporționale cu masele, deci dacă Ek se află la distanța $d$, Do se află la $5d$. Ambii au aceeași viteză unghiulară, deci dacă Ek are viteza $v$, Do are viteza $5v$. Cu $M = M_{Lună}$:

$$L_{tot} = 7M\,v\,d + 1{,}4M\,(5v)(5d) = 42Mvd, \qquad L_{Do} = 35Mvd$$

Raportul este $42/35 = 1{,}2$.

=== usaaao-22-r1-g-06
Considerați un telescop f/9 cu distanța focală $f = 1{,}0$ m, care lucrează la lungimea de undă vizibilă $\lambda = 5000$ Å. Care este distanța maximă la care un roi deschis cu raza $R_C = 4{,}1$ pc mai poate fi rezolvat de acest telescop?

## Choices
- $1{,}2\times10^6$ pc
- $1{,}5\times10^6$ pc
- $3{,}0\times10^6$ pc
- $4{,}2\times10^6$ pc
- $5{,}8\times10^6$ pc

## Solution
Deschiderea este $D = f/9$. Egalând diametrul unghiular al roiului cu limita de difracție,

$$\frac{2R_C}{d} = 1{,}22\frac{\lambda}{D} \quad\Rightarrow\quad d = \frac{2R_C f}{9 \times 1{,}22\lambda} \approx 1{,}5\times10^6\ \text{pc}$$

=== usaaao-22-r1-g-07
Imaginați-vă că observați tranzitele Pământului prin fața Soarelui de pe o exoplanetă foarte îndepărtată. Presupunând că orbita Pământului are excentricitatea 0 și că tranzitul are loc exact de-a lungul diametrului Soarelui (parametrul de impact este 0), cât durează tranzitul Pământului?

## Choices
- 3,24 h
- 25,93 h
- 6,48 h
- 1,62 h
- 12,97 h

## Solution
Pământul se mișcă cu $v = 2\pi(1\ \text{UA})/(1\ \text{an}) \approx 29{,}8$ km/s. Pentru un observator foarte îndepărtat, el trebuie să parcurgă distanța $2R_\odot$, deci

$$t = \frac{2R_\odot}{v} \approx 4{,}67\times10^4\ \text{s} \approx 12{,}97\ \text{h}$$

=== usaaao-22-r1-g-08
O exoplanetă a fost observată în timpul tranzitului prin fața unei stele strălucitoare. Estimați variația magnitudinii aparente ($\Delta m$) a stelei produsă de tranzit. Presupuneți că, în timpul tranzitului, un astronom de pe Pământ constată că aria acoperită de exoplanetă pe discul proiectat al stelei reprezintă $\eta = 2\%$ din aria acestuia.

## Choices
- -4,247
- 0,003
- 0,022
- 0,679
- -0,003

## Solution
Fluxul scade la $F = (1-\eta)F_0$, deci, din formula lui Pogson,

$$\Delta m = -2{,}5\log(1-\eta) = -2{,}5\log 0{,}98 \approx 0{,}022$$

=== usaaao-22-r1-g-09
Estimați masa unui roi globular cu dispersia vitezelor radiale $\sigma_r = 16{,}2$ km/s. Roiul are diametrul unghiular $\theta = 3{,}56\prime$ și se află la distanța $d = 9630$ pc de noi.

## Choices
- $6{,}05\times10^{35}$ kg
- $9{,}71\times10^{35}$ kg
- $1{,}01\times10^{36}$ kg
- $3{,}03\times10^{36}$ kg
- $5{,}96\times10^{36}$ kg

## Solution
Folosim teorema virialului $\langle T\rangle = -\frac12\langle U\rangle$, cu $U = -\frac35\frac{GM^2}{R}$ (sferă omogenă). Pentru viteze izotrope $\sigma^2 = 3\sigma_r^2$, deci

$$\frac12 M(3\sigma_r^2) = \frac{3}{10}\frac{GM^2}{R} \quad\Rightarrow\quad M = \frac{5\sigma_r^2 R}{G}$$

Cu $R = d\theta/2$ ($\theta$ în radiani),

$$M = \frac{5\sigma_r^2 d\theta}{2G} \approx 3{,}03\times10^{36}\ \text{kg}$$

=== usaaao-22-r1-g-10
Atmosfera adâncă a lui Jupiter este foarte caldă din cauza convecției, care produce un profil adiabatic de temperatură ce crește odată cu presiunea. Presupunând (pentru simplitate) că acest strat exterior al lui Jupiter are temperatura de 500 K, faceți o estimare rapidă a grosimii caracteristice (scara de înălțime, pe care presiunea scade de e ori) a învelișului lui Jupiter (veți constata că aceasta nu depinde de nivelul de presiune). Puteți folosi faptul că constanta specifică a gazului din atmosfera lui Jupiter este $3600\ \text{J kg}^{-1}\,\text{K}^{-1}$.

## Choices
- 20 km
- 73 km
- 568 km
- 3120 km
- 10233 km

## Solution
Din echilibrul hidrostatic, $p \approx \rho g H$, iar din legea gazelor ideale, $\rho = p/(RT)$. Prin urmare

$$H = \frac{RT}{g}, \qquad g = \frac{GM_J}{R_J^2} \approx 24{,}8\ \text{m/s}^2$$

ceea ce dă $H \approx 73$ km.

=== usaaao-22-r1-g-11
Un astronom a făcut următoarea fotografie a cerului nocturn:

![Cerul nocturn deasupra unei linii curbe a orizontului](/problems/usaaao-22-r1-g-11-sky.png)

Care este latitudinea locului în care a fost făcută fotografia?

## Choices
- $70^\circ$ S
- $20^\circ$ S
- $2^\circ$ N
- $20^\circ$ N
- $70^\circ$ N

## Solution
Fotografia arată cerul circumpolar nordic: W-ul Cassiopeii, „indicatoarele” Carului Mare și **Polaris**, aproape de mijloc.

Latitudinea observatorului este egală cu înălțimea polului ceresc deasupra orizontului. Luând ca reper indicatoarele (de la Dubhe la Polaris sunt aproximativ $29^\circ$), Polaris se află la circa $20^\circ$ deasupra orizontului desenat, deci latitudinea este $20^\circ$ N.

=== usaaao-22-r1-g-12
Ordonați cronologic următoarele faze ale evoluției Soarelui, de la prima la ultima.

**1.** Flash-ul heliului

**2.** Pitica albă

**3.** Ramura giganților roșii

**4.** Ramura asimptotică a giganților

**5.** Sfârșitul fuziunii hidrogenului în nucleu

## Choices
- 5, 4, 1, 3, 2
- 5, 3, 1, 4, 2
- 1, 5, 3, 4, 2
- 5, 2, 4, 1, 3
- 3, 5, 1, 4, 2

## Solution
Mai întâi se epuizează hidrogenul din nucleu (5), iar Soarele se dilată urcând pe ramura giganților roșii (3). Nucleul degenerat de heliu se aprinde apoi în flash-ul heliului (1). După o fază pe ramura orizontală, Soarele urcă pe ramura asimptotică a giganților (4), își pierde straturile exterioare sub forma unei nebuloase planetare și lasă în urmă o pitică albă (2).

=== usaaao-22-r1-g-13
Orbita unei planete în jurul stelei sale are excentricitatea 0,086. Care este raportul dintre distanța minimă și distanța maximă a planetei față de stea?

## Choices
- 0,842
- 0,188
- 1,188
- 0,158
- Niciuna dintre variantele de mai sus

## Solution
$$\frac{r_{min}}{r_{max}} = \frac{1-e}{1+e} = \frac{0{,}914}{1{,}086} \approx 0{,}842$$

=== usaaao-22-r1-g-14
Figura 6 prezintă curba preciziei fotometrice diferențiale combinate (CDPP), valoare pătratică medie pe 6 ore, pentru 150000 de stele observate de telescopul spațial Kepler. CDPP măsoară zgomotul alb dintr-o curbă de lumină: pentru o țintă cu CDPP pe 6 ore de 100 de părți pe milion (ppm), un tranzit de 6 ore cu adâncimea de 100 ppm ar fi considerat o detecție la nivelul de 1$\sigma$.

![Distribuția CDPP pe 6 ore în funcție de magnitudinea Kepler](/problems/usaaao-22-r1-g-14-cdpp.png)

Figura 6 (după Christiansen et al.). Distribuția valorilor CDPP pe 6 ore în funcție de magnitudinea Kp, pentru toate țintele planetare din trimestrul 3.

Considerați o țintă de $1R_\odot$ cu magnitudinea Kepler $K_p = 13{,}5$, aflată printre cele mai bune ținte de această magnitudine din punctul de vedere al zgomotului din figura 6. Considerați și trei scenarii independente, cu exoplanete de raze: I. $0{,}5R_\oplus$, II. $1R_\oplus$, III. $10R_\oplus$.

Folosind un prag de detecție de 1$\sigma$ (și tranzite de 6 ore), tranzitul cărei planete (sau căror planete) probabil **nu** l-am putea observa din cauza zgomotului?

## Choices
- I
- III
- I și II
- II și III
- I, II și III

## Solution
Cele mai bune ținte cu $K_p = 13{,}5$ au un CDPP pe 6 ore de aproximativ 40 ppm. Adâncimile tranzitelor, $(R_p/R_\odot)^2$, sunt de aproximativ 21 ppm (I), 84 ppm (II) și 8400 ppm (III). Doar planeta I se află sub nivelul zgomotului, deci pe ea probabil nu am putea-o detecta.

=== usaaao-22-r1-g-16
În 2025, sonda Parker Solar Probe va trece la doar $6{,}9\times10^6$ km de Soare, devenind cel mai apropiat obiect construit de om care a ajuns vreodată lângă Soare. Ea va parcurge cinci orbite, trecând pe lângă Soare o dată la 89 de zile, înainte de încheierea planificată a misiunii, în 2026. Cu ce viteză se va deplasa Parker Solar Probe în punctul de maximă apropiere de Soare?

## Choices
- 38 km/s
- 48 km/s
- 139 km/s
- 190 km/s
- 196 km/s

## Solution
Legea a treia a lui Kepler dă semiaxa mare:

$$a = \left(\frac{GM_\odot T^2}{4\pi^2}\right)^{1/3} \approx 5{,}8\times10^7\ \text{km}$$

Ecuația vis-viva la $r = 6{,}9\times10^6$ km dă apoi

$$v = \sqrt{GM_\odot\left(\frac2r - \frac1a\right)} \approx 190\ \text{km/s}$$

=== usaaao-22-r1-g-17
Un astronom observă de pe Pământ un sistem binar cu eclipse și trasează următoarea curbă de lumină.

![Curba de lumină a unei stele binare cu eclipse: magnitudinea aparentă în funcție de an](/problems/usaaao-22-r1-g-17-lightcurve.png)

Presupuneți că ambele stele au orbite circulare și că distanța dintre ele este de 14,8 UA. Care este masa totală a sistemului, în mase solare?

## Choices
- $2{,}3M_\odot$
- $5{,}7M_\odot$
- $6{,}8M_\odot$
- $23M_\odot$
- $46M_\odot$

## Solution
Eclipsele principală și secundară sunt separate de 4,2 ani, adică o jumătate de orbită, deci $T = 8{,}4$ ani. Din legea a treia a lui Kepler,

$$M = \frac{a^3}{T^2} = \frac{14{,}8^3}{8{,}4^2} \approx 46\,M_\odot$$

=== usaaao-22-r1-g-18
Un astronom observă de pe Pământ un sistem binar cu eclipse și trasează următoarea curbă de lumină.

![Curba de lumină a unei stele binare cu eclipse: magnitudinea aparentă în funcție de an](/problems/usaaao-22-r1-g-17-lightcurve.png)

Presupuneți că steaua mai mică din acest sistem este mai strălucitoare decât steaua mai mare. Care este raportul dintre raza stelei mai mici și raza stelei mai mari?

## Choices
- 0,21
- 0,76
- 0,82
- 0,95
- 0,98

## Solution
Deoarece steaua mai mică este cea mai strălucitoare, eclipsa principală (mai adâncă) are loc atunci când steaua mai mică este ascunsă. Fie $A$ și $B$ fracțiunile din lumina totală provenite de la steaua mai mică, respectiv de la cea mai mare, cu $A+B=1$. În eclipsa principală sistemul slăbește cu 1,5 mag:

$$B = 10^{-0{,}4\times1{,}5} \approx 0{,}25, \qquad A \approx 0{,}75$$

În eclipsa secundară (0,2 mag), steaua mai mică acoperă o fracțiune $k^2$ din steaua mai mare, unde $k$ este raportul razelor:

$$A + B(1-k^2) = 10^{-0{,}4\times0{,}2} \approx 0{,}83$$

De aici $1-k^2 \approx 0{,}33$, deci $k \approx 0{,}82$.

=== usaaao-22-r1-g-19
Rezoluția unui telescop spațial este limitată teoretic de difracția pe oglinda principală. Comparăm limita de difracție a telescopului spațial Hubble (HST), cu diametrul oglinzii principale $d = 2{,}4$ m, cu cea a telescopului spațial James Webb (JWST), cu $d = 6{,}5$ m. Lungimile de undă de lucru ale celor două telescoape sunt 500 nm, respectiv 10 $\mu$m. Calculați raportul rezoluțiilor unghiulare limitate de difracție, $\frac{\theta(\text{HST})}{\theta(\text{JWST})}$. Care telescop poate distinge detalii unghiulare mai mici, dacă este limitat doar de difracție?

## Choices
- 0,014, JWST
- 0,14, HST
- 1,4, JWST
- 14, HST
- 140, JWST

## Solution
Cu $\theta = 1{,}22\lambda/d$,

$$\frac{\theta_{HST}}{\theta_{JWST}} = \frac{500\ \text{nm}/2{,}4\ \text{m}}{10\,000\ \text{nm}/6{,}5\ \text{m}} \approx 0{,}14$$

Așadar HST distinge detalii unghiulare mai mici.

=== usaaao-22-r1-g-20
Excentricitatea orbitei lui Pluto este 0,25. Estimați variația maximă a magnitudinii lui Pluto, văzut de pe Pământ, pe parcursul unei orbite a lui Pluto. Puteți presupune că semiaxa mare a orbitei lui Pluto este mult mai mare decât 1 UA.

## Choices
- 0,2
- 1,2
- 2,2
- 3,2
- 4,2

## Solution
Pluto strălucește prin lumina solară reflectată, deci fluxul primit pe Pământ variază ca $1/(d_{SP}^2\,d_{PP}^2)$. Deoarece orbita este mult mai mare decât 1 UA, $d_{PP} \approx d_{SP}$, iar fluxul variază ca $d^{-4}$. Distanțele variază între $a(1-e)$ și $a(1+e)$, deci

$$\Delta m = -2{,}5\log\left(\frac{1-e}{1+e}\right)^4 = -10\log 0{,}6 \approx 2{,}2$$

=== usaaao-22-r1-g-21
Un satelit se află pe o orbită circulară, ecuatorială, și își poate porni motoarele pentru a accelera în oricare dintre următoarele direcții:

**1.** În sensul mișcării

**2.** În sens opus mișcării

**3.** Spre Pământ, perpendicular pe direcția mișcării (opus vectorului radial)

**4.** Dinspre Pământ, perpendicular pe direcția mișcării (în sensul vectorului radial)

**5.** Spre Polul Nord ceresc (perpendicular atât pe direcția mișcării, cât și pe vectorul radial)

Considerați o mică variație a vitezei în fiecare dintre aceste direcții. Pentru câte dintre aceste manevre scade perigeul orbitei?

## Choices
- 1
- 2
- 3
- 4
- 5

## Solution
O accelerare în sensul mișcării (1) mărește semiaxa mare, iar punctul manevrei devine perigeu, deci perigeul nu se schimbă. O frânare (2) micșorează semiaxa mare și perigeul. O manevră radială (3 sau 4) dă o viteză radială nenulă în punctul manevrei, deci satelitul ajunge mai jos puțin înainte sau după acesta: perigeul scade. Manevra spre pol (5) schimbă planul orbitei și mărește doar puțin viteza, fără componentă radială, deci perigeul nu se schimbă. Rămân manevrele 2, 3 și 4: trei în total.

=== usaaao-22-r1-g-22
Un satelit se află pe o orbită circulară, ecuatorială, și își poate porni motoarele pentru a accelera în oricare dintre următoarele direcții:

**1.** În sensul mișcării

**2.** În sens opus mișcării

**3.** Spre Pământ, perpendicular pe direcția mișcării (opus vectorului radial)

**4.** Dinspre Pământ, perpendicular pe direcția mișcării (în sensul vectorului radial)

**5.** Spre Polul Nord ceresc (perpendicular atât pe direcția mișcării, cât și pe vectorul radial)

Pentru aceste cinci manevre, ordonați apogeele rezultate de la cel mai jos la cel mai înalt. Presupuneți că variația vitezei este mică în comparație cu viteza orbitală, dar nu neglijabilă.

## Choices
- $2 < 3 = 4 = 5 < 1$
- $2 = 3 < 5 < 4 = 1$
- $2 < 3 = 4 < 5 < 1$
- $2 < 5 < 3 = 4 < 1$
- $2 < 3 < 5 < 4 < 1$

## Solution
Fie $r$ raza inițială și $x = \delta v/v \ll 1$.

La frânare (2), apogeul rămâne la $r$, cea mai mică valoare. La manevra în afara planului (5), viteza devine $v\sqrt{1+x^2}$, fără componentă radială, deci $r_{apo} \approx r(1+2x^2)$. La manevrele radiale (3, 4) momentul cinetic nu se schimbă, iar excentricitatea este $x$, deci $r_{apo} = r/(1-x) \approx r(1+x)$, aceeași valoare pentru ambele. La accelerarea în sensul mișcării (1), $r_{apo} \approx r(1+4x)$.

Prin urmare $2 < 5 < 3 = 4 < 1$.

=== usaaao-22-r1-g-23
O exoplanetă descoperită prin metoda vitezei radiale are perioada orbitală de 2,45 zile în jurul unei stele asemănătoare Soarelui. Presupunând că planeta are albedoul zero (absoarbe toată lumina stelei) și că redistribuie perfect căldura pe suprafața sa, estimați temperatura fotosferei planetei.

## Choices
- 395 K
- 954 K
- 1231 K
- 1476 K
- 2071 K

## Solution
Legea a treia a lui Kepler (cu masa planetei neglijabilă) dă $d = (2{,}45/365{,}25)^{2/3}\ \text{UA} \approx 0{,}036$ UA. Egalând absorbția cu emisia,

$$\frac{L}{4\pi d^2}\,\pi R_p^2 = 4\pi R_p^2\sigma T_p^4 \quad\Rightarrow\quad T_p = \left(\frac{L}{16\pi\sigma d^2}\right)^{1/4} \approx 1476\ \text{K}$$

=== usaaao-22-r1-g-24
Deneb este o stea foarte importantă a emisferei nordice, fiind una dintre cele trei stele ale Triunghiului de vară. Deneb ($\alpha$ Cyg) este și cea mai strălucitoare stea din constelația Lebăda. Folosind informațiile următoare, calculați distanța dintre Deneb și Albireo ($\beta$ Cyg).

$$\begin{array}{|c|c|c|} \hline & \text{Deneb} & \text{Albireo} \\ \hline \text{Paralaxa } (\pi) & 2{,}29\ \text{mas} & 7{,}51\ \text{mas} \\ \hline \text{Declinația } (\delta) & 45^\circ\,17' & 27^\circ\,57' \\ \hline \text{Ascensia dreaptă } (\alpha) & 20\text{h}\,41\text{min} & 19\text{h}\,31\text{min} \\ \hline \end{array}$$

## Choices
- 569 pc
- 102 pc
- 432 pc
- 317 pc
- 459 pc

## Solution
Separația unghiulară rezultă din teorema cosinusului în trigonometria sferică:

$$\cos\theta = \sin\delta_D\sin\delta_A + \cos\delta_D\cos\delta_A\cos\Delta\alpha \quad\Rightarrow\quad \theta \approx 22{,}2^\circ$$

Distanțele sunt $d_D = 1/\pi_D \approx 437$ pc și $d_A = 1/\pi_A \approx 133$ pc. Teorema cosinusului în plan dă

$$d = \sqrt{d_D^2 + d_A^2 - 2d_Dd_A\cos\theta} \approx 317\ \text{pc}$$

=== usaaao-22-r1-g-25
Vă aflați în Houston ($29^\circ46\prime$ N, $95^\circ23\prime$ V) la echinocțiul de toamnă și tocmai ați observat culminația (superioară) a stelei Deneb. Ascensia dreaptă a lui Deneb este 20h 41min. Care este unghiul orar al Soarelui?

## Choices
- 8h 41min
- 20h 41min
- 12h 00min
- 14h 19min
- 18h 22min

## Solution
O stea aflată la culminație are unghiul orar zero, deci timpul sideral local este egal cu ascensia ei dreaptă, $TSL = 20$h 41min. La echinocțiul de toamnă Soarele are $\alpha_\odot = 12$h, deci

$$H_\odot = TSL - \alpha_\odot = 8\text{h}\,41\text{min}$$

=== usaaao-22-r1-g-26
Știind că imaginea următoare a fost făcută la ora 23:59, determinați constelația prin fața căreia trecea Soarele în aceeași zi.

![Imagine a întregului cer, cu Calea Lactee](/problems/usaaao-22-r1-g-26-allsky.png)

## Choices
- Scorpionul
- Fecioara
- Carul Mare
- Racul
- Taurul

## Solution
Mai întâi recunoaștem cerul. Cea mai strălucitoare stea de lângă mijloc este **Vega**, care formează împreună cu **Altair** și **Deneb** Triunghiul de vară. **Arcturus** se află într-o parte, iar **Antares** jos, lângă partea strălucitoare a Căii Lactee.

Așadar în jurul miezului nopții meridianul se află lângă ascensia dreaptă de $19^h$. Soarele este atunci în partea opusă a sferei cerești, în jurul ascensiei drepte de $7^h$ până la $9^h$, în direcția Gemenilor și a Racului. Gemenii nu apar printre variante, deci răspunsul este **Racul**.

Cele două planete strălucitoare din imagine (Jupiter și Saturn) corespund începutului lui august 2022, când Soarele se afla într-adevăr în Racul.

=== usaaao-22-r1-g-27
O astronomă observă o galaxie pe o vreme foarte cețoasă. Până acum a obținut o imagine cu raportul semnal-zgomot de aproximativ 1, după o expunere de circa 5 secunde. Ea vrea să ajungă la un raport semnal-zgomot de 10. Cât timp, în total, trebuie să observe galaxia?

## Choices
- 15 secunde
- 20 de secunde
- 25 de secunde
- 50 de secunde
- 500 de secunde

## Solution
Raportul semnal-zgomot crește cu rădăcina pătrată a timpului de expunere, deci un raport de 10 ori mai mare cere un timp de 100 de ori mai lung: 500 de secunde.

=== usaaao-22-r1-g-28
Dubhe (declinația $\delta = 61{,}75^\circ$) este o stea din constelația Ursa Mare. Este circumpolară pentru orașul San Francisco (latitudinea $37{,}7^\circ$ N)? Dar pentru orașul Miami (latitudinea $25{,}8^\circ$ N)?

## Choices
- Da, da
- Da, nu
- Nu, da
- Nu, nu
- Sunt necesare mai multe informații

## Solution
În emisfera nordică, o stea este circumpolară dacă $\delta > 90^\circ - \phi$. Pentru San Francisco limita este $52{,}3^\circ$ (circumpolară), iar pentru Miami $64{,}2^\circ$ (nu este circumpolară).

=== usaaao-22-r1-g-29
O astronomă obține spectrul unei galaxii și observă că linia de emisie hidrogen-alfa se află la lungimea de undă de 721,9 nanometri. Într-un laborator de pe Pământ, aceeași linie se observă la 656,3 nanometri. Care este, aproximativ, distanța (proprie) până la această galaxie?

## Choices
- 66 Mpc
- 430 Mpc
- 480 Mpc
- 3900 Mpc
- 4700 Mpc

## Solution
Deplasarea spre roșu este $z = \frac{721{,}9 - 656{,}3}{656{,}3} \approx 0{,}10$. Pentru deplasări spre roșu mici, legea lui Hubble dă $cz \approx H_0 D$, cu $H_0 = 70$ km/s/Mpc, deci $D \approx 430$ Mpc.

=== usaaao-22-r1-g-30
Care este diferența dintre durata celei mai lungi zile și cea a celei mai scurte zile din an în San Francisco ($37{,}7^\circ$ N, $122{,}4^\circ$ V)? Neglijați refracția atmosferică.

## Choices
- 2h 30min
- 3h 32min
- 4h 08min
- 5h 12min
- 6h 25min

## Solution
Unghiul orar la răsărit și la apus satisface $\cos H = -\tan\delta\tan\phi$. La solstițiul de vară ($\delta = 23{,}45^\circ$), $H = \pm7$h 18min, adică 14h 36min de zi. La solstițiul de iarnă ($\delta = -23{,}45^\circ$), $H = \pm4$h 42min, adică 9h 24min. Diferența este de 5h 12min.
