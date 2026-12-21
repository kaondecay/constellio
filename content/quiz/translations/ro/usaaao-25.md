=== usaaao-25-r1-g-01
Imaginați-vă că vă aflați acum pe Deimos și, pentru că vă plictisiți, vreți să scăpați de atracția lui Marte. Dacă Deimos se află în acest moment la 23460 km de centrul lui Marte și are o viteză de aproximativ 1,35 km/s, cu cât trebuie să crească viteza voastră și a lui Deimos pentru a scăpa de Marte? Masa lui Marte este $6{,}39\times10^{23}$ kg.

## Choices
- 557 m/s
- 427 m/s
- 377 m/s
- 207 m/s
- Niciuna

## Solution
Viteza de evadare din câmpul lui Marte, la poziția lui Deimos, este

$$
v_{ev} = \sqrt{\frac{2GM}{R}} = \sqrt{\frac{2\times 6{,}673\times10^{-11}\times 6{,}39\times10^{23}}{23460\times10^3}} \approx 1{,}907\ \mathrm{km/s}
$$

Prin urmare $\Delta v \approx 1{,}907 - 1{,}35 \approx 557$ m/s.

=== usaaao-25-r1-g-02
Fie o planetă gigantă gazoasă sferică, cu raza $R$, temperatura $T$, densitate și compoziție uniforme și capacitate calorică volumică fixă. Presupunând că planeta pierde căldură doar prin radiație de corp negru, determinați cum depinde viteza de răcire $-dT/dt$ de $R$ și $T$.

## Choices
- $T^2/R$
- $T^4/R$
- $T^4/R^3$
- $T^2R$
- $T^4R^3$

## Solution
Energia internă a planetei este $U\sim R^3T$, deoarece volumul ei variază ca $R^3$. Căldura se pierde cu rata dată de legea Stefan-Boltzmann, $-dU/dt\sim R^2T^4$. Prin urmare

$$
-\frac{dT}{dt} \sim -\frac{1}{R^3}\frac{dU}{dt} \sim \frac{T^4}{R}
$$

=== usaaao-25-r1-g-03
O planetă gigantă gazoasă sferică, de rază $R$, cu densitate și compoziție uniforme și capacitate calorică volumică fixă, pierde căldură doar prin radiație de corp negru. Fie $T(t)$ temperatura planetei după timpul $t$ și $T_0$ temperatura la momentul $t = 0$. Determinați dependența lui $T/T_0$ de $t$, presupunând că temperatura mediului în care se află planeta este $T_{med} = 0$. Mai jos, $\alpha$ este o constantă.

## Choices
- $(1+\alpha t)^{-1/3}$
- $(1+\alpha t)^{-1/2}$
- $1-\alpha t$
- $(1-\alpha t)^2$
- $1-e^{-\alpha t}$

## Solution
Bilanțul energetic dă $dT/dt = -kT^4/R$, cu $k$ constant. Integrând,

$$
\frac{1}{T^3} - \frac{1}{T_0^3} = \frac{3kt}{R} \implies \frac{T}{T_0} = (1+\alpha t)^{-1/3}
$$

cu $\alpha = 3kT_0^3/R$.

=== usaaao-25-r1-g-04
O rachetă aflată în jurul unei stele de masă $M$ vrea să treacă de pe o orbită circulară de rază $R$ pe una mai mare, de rază $8R$. O metodă des folosită este transferul Hohmann, cu o orbită eliptică intermediară. Procedeul necesită două aprinderi ale motorului, cu variația totală de viteză $\Delta v = k\sqrt{\dfrac{GM}{R}}$, pentru un anumit $k$. Presupunând aprinderi instantanee, calculați $k$.

## Choices
- $1-\frac{1}{2\sqrt{2}}$
- $\frac{1}{2}-\frac{1}{2\sqrt{2}}$
- $\frac{1}{6}+\frac{1}{2\sqrt{2}}$
- $\frac{3}{\sqrt{10}}-\frac{1}{2}$
- $\frac{3}{\sqrt{10}}-\frac{1}{4}$

## Solution
Rezolvăm general pentru o rază finală $\alpha R$, apoi luăm $\alpha = 8$. Ecuația vis-viva este

$$
v = \sqrt{GM\left(\frac{2}{r}-\frac{1}{a}\right)}
$$

Elipsa de transfer are $a = (\alpha+1)R/2$. Prima aprindere, la $r = R$, este

$$
\Delta v_1 = \sqrt{\frac{GM}{R}}\left(\sqrt{\frac{2\alpha}{\alpha+1}}-1\right)
$$

iar a doua, la $r = \alpha R$,

$$
\Delta v_2 = \sqrt{\frac{GM}{R}}\,\frac{1}{\sqrt{\alpha}}\left(1-\sqrt{\frac{2}{\alpha+1}}\right)
$$

Adunându-le și luând $\alpha = 8$ obținem $k = \frac16 + \frac{1}{2\sqrt2}$.

=== usaaao-25-r1-g-05
Este util de știut că semiparametrul focal (semi-latus rectum) al unei elipse este distanța dintre unul dintre focare și punctul elipsei aflat chiar deasupra sau dedesubtul lui, ca în figura de mai jos.

![Elipsă cu axele și semiparametrul focal](/problems/usaaao-25-r1-g-05-ellipse.png)

Considerați o planetă cu orbită foarte excentrică, al cărei semiparametru focal este de aproape o sută de ori mai mic decât semiaxa mare. Care este excentricitatea ei?

## Choices
- 0,99
- 0,995
- 0,9999
- 0,99995
- 0,999999

## Solution
Considerăm triunghiul dreptunghic format de cele două focare și capătul semiparametrului focal $\ell$. Dacă $y$ este distanța de la acel punct la celălalt focar, atunci $y^2 - \ell^2 = 4a^2e^2$ și, din definiția elipsei, $y+\ell = 2a$. Împărțind prima relație la a doua, $y - \ell = 2ae^2$, deci $\ell = a(1-e^2)$. Prin urmare

$$
e = \sqrt{1-\frac{\ell}{a}} \approx 1-\frac{\ell}{2a} = 0{,}995
$$

(Soluția oficială scrie greșit prima relație ca $y^2 = \ell^2 = 4a^2e^2$.)

=== usaaao-25-r1-g-06
Galileo Tiranul a cucerit Pământul. În nebunia lui, a lansat în spațiu numeroși sateliți strălucitori, pentru că a considerat că ecuatorul ceresc trebuie să fie vizibil de pe Pământ, nu doar o linie imaginară. Toți acești sateliți orbitează la $3R_P$ de suprafața Pământului, unde $R_P$ este raza Pământului.

Planul a avut însă o greșeală majoră: sateliții orbitează pe un cerc aflat în planul orbitei Pământului, nu deasupra ecuatorului. Cu toate acestea, Galileo îi obligă pe toți astronomii să folosească sateliții drept noul ecuator ceresc: declinația oricărei stele se calculează ca unghiul față de satelitul cu aceeași ascensie dreaptă. Care este diferența maximă, în valoare absolută, dintre noua declinație și vechea declinație a corpurilor de pe cer, pentru astronomi aflați oriunde pe Pământ? (Alegeți valoarea cea mai apropiată.)

## Choices
- $38^\circ$
- $0^\circ$
- $23{,}5^\circ$
- $47^\circ$
- $14{,}5^\circ$

## Solution
Diferența dintre noua și vechea declinație este unghiul dintre ecuatorul ceresc adevărat și banda de sateliți, văzută dintr-un anumit loc. Stelele sunt practic la infinit, dar sateliții se află la doar $4R_P$ de centrul Pământului, așa că poziția lor aparentă depinde de locul observatorului (paralaxă).

Planul orbitei sateliților este înclinat cu $23{,}5^\circ$ față de planul ecuatorial. Paralaxa maximă se obține pentru direcțiile de vizare tangente la Pământ,

$$
\arcsin\frac{R_P}{4R_P} \approx 14{,}5^\circ
$$

deci diferența maximă este $23{,}5^\circ + 14{,}5^\circ = 38^\circ$.

=== usaaao-25-r1-g-07
Care este distanța pe suprafața Pământului (de-a lungul geodezicei) dintre Boston $(42^\circ21'37''\,\mathrm{N}, 71^\circ3'28''\,\mathrm{V})$ și Mumbai $(19^\circ04'34''\,\mathrm{N}, 72^\circ52'39''\,\mathrm{E})$? Presupuneți că Pământul este perfect sferic.

## Choices
- 2250 km
- 6250 km
- 10250 km
- 12250 km
- 15250 km

## Solution
În triunghiul sferic format de Polul Nord, Boston și Mumbai, teorema cosinusului dă latura $a$ dintre cele două orașe:

$$
\cos a = \sin\phi_B\sin\phi_M + \cos\phi_B\cos\phi_M\cos(\lambda_B-\lambda_M)
$$

deci $a\approx 110^\circ 8' = 1{,}922$ rad. Distanța este $a R_\oplus \approx 1{,}922\times 6371 \approx 12250$ km.

=== usaaao-25-r1-g-08
Care dintre următoarele afirmații despre lărgirea liniilor spectrale sunt corecte?

**P:** La limita temperaturii zero, liniile spectrale au lățime infinitezimală.

**Q:** Considerați două linii spectrale ipotetice: linia I are frecvența centrală $f_0$ și lățimea la semiînălțime (FWHM) $w \ll f_0$ și prezintă doar lărgire omogenă; linia II are aceeași frecvență centrală și aceeași FWHM, dar prezintă doar lărgire neomogenă. Fie $P_{I,II}(f)\Delta f$ probabilitatea de a măsura frecvența $f$ pentru fiecare linie, într-o bandă $\Delta f \ll w$. Atunci $P_I(2f_0)\Delta f < P_{II}(2f_0)\Delta f$.

**R:** Se studiază aceeași linie spectrală în două gaze ideale, unul la temperatura $T$ și celălalt la $2T$, altfel identice. Lățimea liniei gazului mai cald, datorată lărgirii Doppler termice, este dublă față de cea a gazului mai rece.

## Choices
- Niciuna
- Doar P
- Doar Q
- Atât P, cât și Q
- Atât Q, cât și R

## Solution
Toate liniile spectrale își păstrează lățimea naturală la temperatura zero, din cauza emisiei spontane, deci P este incorectă.

Lărgirea omogenă dă un profil lorentzian, iar cea neomogenă un profil gaussian. Profilul lorentzian are „cozi” mai groase și deci o densitate de probabilitate mai mare departe de centru, așa că Q este incorectă.

Lățimea Doppler termică variază ca $\sqrt{T}$, deci R este incorectă.

=== usaaao-25-r1-g-09
Care dintre următoarele afirmații despre un roi de stele de pe secvența principală sunt adevărate?

**A:** Dintre două roiuri stelare cu aceeași masă totală, cel cu mai multe stele va fi mai strălucitor, în sensul luminozității pe unitatea de masă.

**B:** Punctul de ieșire de pe secvența principală al unui roi stelar se află la temperaturi mai mari dacă roiul este mai vechi.

**C:** Punctul de ieșire de pe secvența principală al unui roi stelar se află la luminozități mai mici dacă roiul este mai vechi.

Presupuneți relația masă-luminozitate $L\propto M^{3{,}5}$ pentru stelele de pe secvența principală.

## Choices
- A și C
- Doar A
- Doar C
- A, B și C
- A și B

## Solution
A este falsă. Luminozitatea pe unitatea de masă variază ca $L/M\propto M^{2{,}5}$, deci este mai mare pentru un roi format din mai puține stele, dar mai masive, decât pentru unul cu multe stele mici.

B este falsă. Stelele fierbinți de pe secvența principală trăiesc puțin, așa că punctul de ieșire se află la temperaturi mai mari în roiurile **mai tinere**.

C este adevărată. Într-un roi vechi rămân pe secvența principală doar stelele longevive, de luminozitate mică.

=== usaaao-25-r1-g-10
Asociați fiecare linie imaginară de pe harta cerului de mai jos cu denumirea ei.

![Hartă a întregului cer cu trei linii numerotate](/problems/usaaao-25-r1-g-10-skymap.png)

## Choices
- 1: ecliptica; 2: ecuatorul ceresc; 3: meridianul locului
- 1: meridianul locului; 2: ecliptica; 3: ecuatorul galactic
- 1: ecuatorul galactic; 2: ecuatorul ceresc; 3: ecliptica
- 1: meridianul locului; 2: ecliptica; 3: ecuatorul ceresc
- 1: meridianul locului; 2: ecuatorul ceresc; 3: ecliptica

## Solution
Linia 1 unește punctele cardinale nord și sud prin centrul hărții (zenitul), deci este meridianul locului; Steaua Polară se află foarte aproape de ea.

Linia 2 trece prin constelații zodiacale precum Racul, Gemenii, Berbecul, Peștii și Vărsătorul, iar mai multe planete se află aproape de ea, deci este ecliptica.

Linia 3 unește punctele cardinale est și vest și trece foarte aproape de centura lui Orion, în special de Mintaka ($\delta$ Ori), deci este ecuatorul ceresc.

=== usaaao-25-r1-g-11
Un astronom a studiat exoplanetele care orbitează o stea cu masa de $10M_\odot$ și a decis să reprezinte grafic $\log T$ în funcție de $\log a$ pentru orbitele lor, unde $T$ este perioada în ani, iar $a$ semiaxa mare în UA. Care ar fi panta dreptei care aproximează cel mai bine acest grafic?

log reprezintă logaritmul în baza 10.

## Choices
- $4/3$
- $3/2$
- $1/10$
- $1$
- $1/2$

## Solution
În ani, UA și mase solare, legea a treia a lui Kepler se scrie $T^2 = a^3/M$. Logaritmând, cu $M = 10$,

$$
\log T = \frac32\log a - \frac12\log 10 = \frac32\log a - \frac12
$$

deci panta este $3/2$.

=== usaaao-25-r1-g-12
Un astronom a studiat exoplanetele care orbitează o stea cu masa de $10M_\odot$ și a reprezentat grafic $\log T$ în funcție de $\log a$ (logaritm în baza 10) pentru orbitele lor, unde $T$ este perioada în ani, iar $a$ semiaxa mare în UA. Unde intersectează axa $y$ dreapta care aproximează cel mai bine acest grafic?

## Choices
- $1$
- $-4/3$
- $-1/2$
- $0$
- $-2/3$

## Solution
Legea a treia a lui Kepler, $T^2 = a^3/10$, dă

$$
\log T = \frac32\log a - \frac12
$$

deci ordonata la origine este $-1/2$.

=== usaaao-25-r1-g-13
Un sistem extrasolar observat recent este format dintr-o stea, o planetă și un satelit al planetei. Satelitul are o perioadă de revoluție în jurul planetei de 100 de minute, iar planeta o perioadă de revoluție în jurul stelei de 90 de zile. Satelitul se apropie de suprafața planetei până la înălțimea minimă de 1000 km și se depărtează până la înălțimea maximă de 7000 km. Raza planetei este de 3000 km. Dacă raportul dintre masa stelei și masa planetei este $1\times10^5$, care este semiaxa mare a orbitei planetei în jurul stelei? Presupuneți că masa satelitului este mult mai mică decât masa planetei.

## Choices
- $1{,}86\times10^7$ km
- $2{,}36\times10^7$ km
- $2{,}86\times10^7$ km
- $3{,}36\times10^7$ km
- $3{,}86\times10^7$ km

## Solution
Semiaxa mare a orbitei satelitului este $(7000+1000+2\times3000)/2 = 7000$ km. Scriind legea a treia a lui Kepler pentru ambele orbite și împărțind,

$$
\left(\frac{90\times24\times60}{100}\right)^2 = \left(\frac{a_p}{7000\ \mathrm{km}}\right)^3\frac{1}{1\times10^5+1}
$$

ceea ce dă $a_p\approx 3{,}86\times10^7$ km.

=== usaaao-25-r1-g-14
O stație spațială cilindrică ce se rotește în jurul axei sale principale poate crea o „gravitație artificială” prin rotație, permițând oamenilor să locuiască pe suprafața interioară a cilindrului. Pentru o astfel de stație cu raza de 50 m, ce perioadă de rotație este necesară pentru ca locuitorii să resimtă o gravitație egală cu cea a Pământului, $g = 9{,}81\ \mathrm{m/s^2}$?

## Choices
- 2,3 s
- 5,1 s
- 7,1 s
- 14,2 s
- 32,0 s

## Solution
Accelerația centrifugă este $\omega^2 r$. Egalând-o cu $g$, pentru $r = 50$ m, obținem $\omega = 0{,}44\ \mathrm{s^{-1}}$, deci

$$
T = \frac{2\pi}{\omega} = 14{,}2\ \mathrm{s}
$$

=== usaaao-25-r1-g-15
O stație spațială cilindrică se rotește în jurul axei sale principale pentru a crea o „gravitație artificială” pentru oamenii care locuiesc pe suprafața ei interioară. Dacă stația este prea mică, locuitorii pot resimți efecte nedorite ale aflării într-un sistem de referință rotitor, cum ar fi „forța” Coriolis asupra obiectelor în mișcare, $\vec F = -2m\vec\omega\times\vec v$, unde $\vec\omega$ este vectorul viteză unghiulară al stației, iar $\vec v$ viteza obiectului în sistemul rotitor.

Pentru o stație cu gravitația artificială egală cu cea a Pământului, care este raza minimă necesară pentru ca o persoană care merge cu 1 m/s în orice direcție să resimtă o forță Coriolis neglijabilă (mai mică de 1% din greutatea de pe Pământ)?

## Choices
- 10 m
- 20 m
- 41 m
- 1,0 km
- 4,1 km

## Solution
În cazul cel mai defavorabil, persoana merge perpendicular pe $\vec\omega$, iar $F_c = 2m\omega v$. Cu $\omega = \sqrt{g/r}$,

$$
\frac{F_c}{mg} = \frac{2\omega v}{g} = \frac{2v}{\sqrt{gr}} < 0{,}01
$$

deci $r > 4{,}1$ km.

=== usaaao-25-r1-g-16
Vă aflați în interiorul unei stații spațiale cilindrice care se rotește și creează gravitație artificială pe suprafața ei interioară, cu fața în sensul de rotație al cilindrului (vezi imaginea). Aruncați o minge vertical în sus. Unde aterizează?

![Persoană pe suprafața interioară a unui cilindru rotitor aruncând o minge în sus](/problems/usaaao-25-r1-g-16-station.png)

## Choices
- Înapoi în mâna voastră
- În fața voastră
- În spatele vostru
- La dreapta voastră
- La stânga voastră

## Solution
Cu fața în sensul rotației, $\vec\omega$ este orientat spre dreapta voastră. Fie $\hat x$ de-a lungul lui $\vec\omega$, $\hat y$ înainte și $\hat z$ în sus (spre axă). Din simetrie, mișcarea rămâne în planul $yz$. Cât timp mingea urcă, forța Coriolis este orientată după $-\hat x\times\hat z = \hat y$, iar cât timp coboară, după $-\hat y$. Mingea câștigă deci viteză înainte la urcare și o pierde la coborâre, așa că aterizează în fața voastră.

În sistemul inerțial, mingea parcurge o coardă a cercului, iar voi arcul mai lung, iar mingea se mișcă mai repede decât voi, deci ajunge prima în punctul de aterizare.

=== usaaao-25-r1-g-17
Considerați o stea gigantă de rază $R$. Nucleul are temperatura $T_c$, iar suprafața temperatura $T_s \ll T_c$. Cunoscând $R$, $T_c$ și $T_s$, Alice și Bob estimează raza nucleului în două moduri diferite, presupunând amândoi că steaua este în echilibru termic:

**Alice:** Nucleul radiază energie.

**Bob:** Interiorul stelei conduce căldura, cu o conductivitate termică $\kappa$ constantă și uniformă, astfel încât $\kappa\gg\dfrac{R\sigma T_s^4}{T_c}$.

Fie $R_A$ și $R_B$ razele nucleului estimate de Alice și Bob. Cu ce este proporțional raportul $R_A/R_B$?

## Choices
- $T_s/T_c$
- $T_s^2/T_c^2$
- $1/(RT_cT_s^2)$
- $R^2/(T_s^4T_c^2)$
- $T_s^4T_c^2/R$

## Solution
În ambele cazuri, steaua emite puterea $P = 4\pi R^2\sigma T_s^4$.

Alice: nucleul radiază $4\pi R_c^2\sigma T_c^4 = P$, deci $R_A = RT_s^2/T_c^2$.

Bob: $P = -\kappa\,4\pi r^2\,dT/dr$. Integrând de la nucleu la suprafață,

$$
P\left(\frac{1}{R_c}-\frac1R\right) = 4\pi\kappa(T_c-T_s)\approx 4\pi\kappa T_c
$$

deci $R_B\approx\dfrac{P}{4\pi\kappa T_c} = \dfrac{R^2\sigma T_s^4}{\kappa T_c}$. Prin urmare

$$
\frac{R_A}{R_B}\propto\frac{1}{RT_s^2T_c}
$$

=== usaaao-25-r1-g-18
Connor a naufragiat pe o insulă și vrea să-și determine latitudinea, dar se trezește doar la răsărit și la apus. Înfige un băț vertical în pământ. Într-o anumită zi, măsoară unghiul dintre umbrele de la răsărit și de la apus: $105^\circ$. În care dintre următoarele intervale de latitudine s-ar putea afla Connor?

## Choices
- $(0^\circ\,\mathrm{N}, 10^\circ\,\mathrm{N})$
- $(10^\circ\,\mathrm{N}, 20^\circ\,\mathrm{N})$
- $(20^\circ\,\mathrm{N}, 30^\circ\,\mathrm{N})$
- $(30^\circ\,\mathrm{N}, 40^\circ\,\mathrm{N})$
- $(40^\circ\,\mathrm{N}, 50^\circ\,\mathrm{N})$

## Solution
Unghiul dintre umbre este egal cu variația azimutului Soarelui de la răsărit la apus. În triunghiul format de pol, zenit și Soare, cu Soarele la orizont, azimutul $A$ măsurat de la nord satisface

$$
\cos A = \frac{\sin\delta}{\cos\phi}
$$

Unghiul dintre umbre este $2A$ sau $360^\circ - 2A$. Egalându-l cu $105^\circ$ obținem $|\sin\delta| = \cos 52{,}5^\circ\cos\phi$. Deoarece $|\delta|\le 23{,}44^\circ$, trebuie ca $\cos\phi\le 0{,}654$, adică $\phi\ge 49{,}2^\circ$. Doar intervalul de la $40^\circ$ la $50^\circ$ conține astfel de latitudini.

=== usaaao-25-r1-g-19
Care dintre următoarele afirmații NU pot fi deduse din legile lui Kepler?

**I:** O planetă se mișcă pe o orbită eliptică în jurul Soarelui.

**II:** Excentricitățile orbitelor tuturor planetelor din Sistemul Solar sunt mici.

**III:** O planetă din Sistemul Solar are viteza tangențială maximă când este cel mai aproape de Soare.

**IV:** Toate planetele se mișcă pe orbite eliptice aflate aproximativ în același plan în jurul Soarelui.

## Choices
- Doar I
- Doar IV
- II, III și IV
- II și IV
- II și III

## Solution
I este prima lege a lui Kepler, iar III este o consecință a celei de-a doua. Legile lui Kepler nu spun nimic despre valorile excentricităților sau despre orientarea planelor orbitale, deci II și IV nu pot fi deduse.

=== usaaao-25-r1-g-21
Care este cel mai larg interval de latitudini $\phi$ pentru care, la un moment dat al zilei, dreapta dintre Rigel $(\alpha_R = 5^h14^m32^s,\ \delta_R = -8^\circ12'5{,}9'')$ și Betelgeuse $(\alpha_B = 5^h56^m33^s,\ \delta_B = 7^\circ24'40{,}3'')$ apare verticală? Răspundeți cu o precizie de 5 grade.

## Choices
- $-15^\circ<\phi<15^\circ$
- $-25^\circ<\phi<25^\circ$
- $-35^\circ<\phi<35^\circ$
- $-45^\circ<\phi<45^\circ$
- $-55^\circ<\phi<55^\circ$

## Solution
Cele două stele definesc un cerc mare, iar dreapta dintre ele este verticală când zenitul se află pe acest cerc. Stelele sunt apropiate, deci înclinația cercului față de ecuatorul ceresc este aproximativ

$$
\arctan\frac{\delta_B-\delta_R}{\alpha_B-\alpha_R}\approx 56^\circ
$$

În cursul unei zile, zenitul se mișcă pe cercul mic de declinație $\phi$. El poate întâlni cercul mare doar dacă $|\phi|$ nu depășește aproximativ $56^\circ$.

=== usaaao-25-r1-g-22
Pentru un observator de la ecuator, care este durata maximă în care Venus poate fi observată (continuu) după apusul Soarelui? Presupuneți că orbitele lui Venus și ale Pământului sunt circulare, cu razele de 0,723 UA și 1 UA, și se află în planul eclipticii.

## Choices
- $2^h50^m$
- $3^h5^m$
- $3^h20^m$
- $3^h40^m$
- $12^h$

## Solution
La ecuator, diferența dintre momentele apusului este diferența de ascensie dreaptă, deci căutăm cea mai mare valoare a lui $\Delta\alpha$ dintre Venus și Soare. Separarea lor pe ecliptică nu poate depăși elongația maximă

$$
E = \arcsin 0{,}723 = 46{,}3^\circ
$$

Diferența de ascensie dreaptă este maximă când acest arc este simetric față de un solstițiu, unde este aproape paralel cu ecuatorul:

$$
\Delta\alpha = 2\arctan\frac{\tan(E/2)}{\cos\varepsilon}\approx 50^\circ
$$

ceea ce corespunde la $3^h20^m$.

=== usaaao-25-r1-g-23
Pământul orbitează Soarele cu excentricitatea orbitală $e = 0{,}0167$. Cu câte procente mai multă iradianță solară totală primește Pământul la periheliu decât la afeliu?

## Choices
- 0,028%
- 0,056%
- 1,7%
- 3,4%
- 6,9%

## Solution
Distanțele sunt $a(1-e)$ și $a(1+e)$, iar iradianța scade cu pătratul distanței, deci raportul este

$$
\left(\frac{1+e}{1-e}\right)^2\approx 1{,}069
$$

adică aproximativ 7% mai mult la periheliu. (Deoarece periheliul are loc în ianuarie, extremele sezoniere sunt puțin mai accentuate în emisfera sudică.)

=== usaaao-25-r1-g-24
Considerați o stea de pe secvența principală de 500 de ori mai puțin luminoasă decât Soarele. Această stea trebuie să aibă un nucleu \_\_\_\_ și un înveliș \_\_\_\_.

## Choices
- Convectiv, convectiv
- Convectiv, radiativ
- Radiativ, convectiv
- Radiativ, radiativ
- Static, static

## Solution
Luminozitatea depinde aproximativ de cubul masei (sau de o putere ceva mai mare), deci steaua este de câteva ori (aproximativ de 6 până la 8 ori) mai puțin masivă decât Soarele. Stelele sub aproximativ un sfert sau o treime de masă solară sunt complet convective, în mare parte din cauza opacității lor mari pentru radiație.

=== usaaao-25-r1-g-25
Evan folosește un telescop cu distanța focală $f = 1000$ mm pentru a observa o stea cu paralaxa cunoscută $p = 50$ mas. Pe senzorul CCD al telescopului, Evan observă că steaua are diametrul $D = 0{,}1\ \mu\mathrm{m}$. În plus, îi măsoară magnitudinea aparentă: $m = 1$. Care este temperatura aproximativă a stelei? Neglijați turbulența atmosferică.

## Choices
- 3000 K
- 3500 K
- 4000 K
- 4500 K
- 5000 K

## Solution
Distanța este $d = 1/p = 20$ pc $= 6{,}17\times10^{17}$ m. Raza unghiulară este $\theta = D/(2f) = 5\times10^{-8}$ rad, deci $R = \theta d = 3{,}09\times10^{10}$ m. Cu $m_\odot = -26{,}74$, relația lui Pogson dă

$$
\frac{4\pi R^2\sigma T^4}{4\pi d^2} = \frac{L_\odot}{4\pi a_\oplus^2}\,10^{0{,}4(m_\odot - m)}
$$

Rezolvând pentru temperatură obținem $T\approx 3000$ K.

=== usaaao-25-r1-g-26
Două exoplanete, A și B, au orbite circulare în jurul aceleiași stele. Presupuneți că nodurile ascendente ale orbitelor se află la aceeași longitudine ecliptică (definită analog celei din Sistemul Solar) și că ambele planete se află inițial în acel punct. După cât timp vor avea planetele din nou aceeași longitudine ecliptică, știind că înclinațiile orbitelor lor sunt $i_1 = 30^\circ$ și $i_2 = 70^\circ$, iar perioadele $T_1 = 2$ ani și $T_2 = 1$ an?

## Choices
- 42 de zile
- 44 de zile
- 46 de zile
- 48 de zile
- 50 de zile

## Solution
Pentru o planetă cu viteza unghiulară $\omega$, trigonometria sferică dă longitudinea ecliptică $\lambda$ prin $\tan\lambda = \cos i\,\tan\omega t$. Avem deci nevoie de

$$
\cos i_1\tan\omega_1 t = \cos i_2\tan\omega_2 t
$$

Cu $\omega_2 = 2\omega_1$ și formula unghiului dublu,

$$
\tan\omega_1 t = \sqrt{1-\frac{2\cos i_2}{\cos i_1}}
$$

deci

$$
t = \frac{T_1}{2\pi}\arctan\sqrt{1-\frac{2\cos i_2}{\cos i_1}}\approx 0{,}137\ \text{ani}\approx 50\ \text{de zile}
$$

=== usaaao-25-r1-g-27
Cosmologii iau în considerare trei tipuri posibile de univers: dominat de materie barionică (adică materie obișnuită), dominat de radiație și dominat de energie întunecată (realist, se consideră un amestec al acestora). O ecuație scrisă de Alexandr Friedmann implică faptul că, într-un univers dominat de materie, parametrul Hubble este proporțional cu rădăcina pătrată a densității materiei. Într-un univers dominat de materie, cum evoluează dimensiunea universului în funcție de timpul $t$?

## Choices
- Constantă
- $\sqrt{t}$
- $t^{2/3}$
- $t$
- $e^t$

## Solution
Cantitatea de materie nu se schimbă, deci $\rho\propto R^{-3}$, iar ecuația lui Friedmann dă (până la constante)

$$
\frac{\dot R}{R} = R^{-3/2}
$$

Atunci $\int\sqrt{R}\,dR = \int dt$, deci $R\propto t^{2/3}$.

=== usaaao-25-r1-g-28
Să presupunem că zilele bisecte ar fi eliminate din calendar, astfel încât fiecare an calendaristic să aibă exact 365 de zile. În primul an după această schimbare, solstițiul de vară este pe 21 iunie. După 100 de ani cu acest calendar, la ce dată va fi solstițiul de vară?

## Choices
- 28 mai
- 13 iunie
- 21 iunie
- 29 iunie
- 15 iulie

## Solution
Anul tropic este cu 0,2422 zile mai lung de 365 de zile, așa că, fără zile bisecte, solstițiul se deplasează în fiecare an mai târziu. Un secol conține în mod normal 24 de zile bisecte, iar la 24 de zile după 21 iunie este 15 iulie.

=== usaaao-25-r1-g-29
Se observă că o planetă care orbitează o stea crește magnitudinea observată a sistemului cu 0,005 când tranzitează prin fața stelei. Presupunând că sistemul este văzut din planul orbitei (pe muchie), determinați raza planetei $R_p$ în funcție de raza stelei $R$.

## Choices
- $0{,}056R$
- $0{,}067R$
- $0{,}089R$
- $0{,}12R$
- $0{,}15R$

## Solution
În timpul tranzitului, aria vizibilă a stelei scade de la $\pi R^2$ la $\pi R^2-\pi R_p^2$, deci, conform relației lui Pogson,

$$
\Delta m = -2{,}5\log_{10}\frac{R^2-R_p^2}{R^2}
$$

Prin urmare $R_p = R\sqrt{1-10^{-0{,}005/2{,}5}}\approx 0{,}067R$.

=== usaaao-25-r1-g-30
Care este raportul focal al unui telescop cu distanța focală de 1,2 m și diametrul obiectivului de 12 cm?

## Choices
- f/1000
- f/100
- f/10
- f/1
- f/0,1

## Solution
Raportul focal este distanța focală împărțită la diametrul obiectivului, $120/12 = 10$, notat f/10.
