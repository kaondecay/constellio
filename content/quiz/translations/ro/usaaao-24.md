=== usaaao-24-r1-g-01
David merge pe „coridorul infinit” de la MIT (latitudinea $42^\circ 21' 33''$) când vede deodată Soarele aliniat cu fereastra de la capătul coridorului. Observator desăvârșit, David scoate imediat busola și măsoară azimutul Soarelui: $245{,}81^\circ$. Fiindcă și-a uitat geaca, când iese afară își amintește dureros că au trecut mai puțin de 6 luni de la solstițiul de iarnă precedent. Care dintre următoarele date este cea mai apropiată de data curentă? Presupuneți că coridorul este paralel cu suprafața Pământului.

## Choices
- 15 ianuarie
- 30 ianuarie
- 15 februarie
- 20 martie
- 1 aprilie

## Solution
Coridorul este orizontal, deci Soarele se află la înălțimea $0^\circ$. În triunghiul format de zenit, polul nord ceresc și Soare, cu azimutul $A = 245{,}81^\circ$ și latitudinea $l = 42{,}36^\circ$, teorema cosinusului dă

$$
\sin\delta = \cos A\,\cos l \implies \delta = -17{,}63^\circ
$$

Longitudinea ecliptică a Soarelui rezultă din $\sin\delta = \sin\varepsilon\,\sin\lambda$, cu $\varepsilon = 23{,}44^\circ$. Soarele se află între solstițiul de iarnă și echinocțiul de primăvară, la aproximativ $49{,}6^\circ$ înainte de echinocțiu. Aceasta corespunde la

$$
\frac{49{,}6^\circ}{360^\circ}\times 365{,}25 \approx 50 \text{ de zile}
$$

înainte de 20 martie, deci data cea mai apropiată este 30 ianuarie.

(Soluția oficială dă $47{,}64^\circ$ și 48 de zile; mica eroare de calcul nu schimbă răspunsul.)

=== usaaao-24-r1-g-02
Abhay studiază curbele de lumină ale două stele de pe secvența principală, A și B, care pot fi considerate corpuri negre. Maximul emisiei lui A se află la o frecvență de două ori mai mare decât cel al lui B. Din adâncimea liniilor spectrale, Abhay mai stabilește că A are metalicitate mai mare decât B. Abhay face următoarele afirmații:

P: A are magnitudinea absolută mai mare decât B.

Q: A este mai veche decât B.

Care dintre următoarele este adevărată?

## Choices
- P și Q sunt adevărate
- P și Q sunt false
- P este adevărată, iar Q este falsă
- P este falsă, iar Q este adevărată
- Nu avem suficiente informații pentru una sau mai multe dintre afirmații

## Solution
Maximul lui A este la o frecvență mai mare, deci, conform legii lui Wien, A este mai fierbinte. O stea de pe secvența principală mai fierbinte este și mai mare și mai luminoasă, deci A are magnitudinea absolută **mai mică** (mai strălucitoare): P este falsă.

A are metalicitate mai mare, deci s-a format din gaz îmbogățit de supernove anterioare și este mai tânără (o stea de pe secvența principală mai fierbinte are și o durată de viață mai scurtă). Q este falsă.

Ambele afirmații sunt false.

=== usaaao-24-r1-g-03
Extratereștrii dintr-un sistem stelar apropiat (aflat într-o direcție aleatorie față de Pământ) caută planete prin metoda tranzitului. Care este probabilitatea ca ei să poată vedea tranzitul Pământului prin fața Soarelui?

(Presupuneți că ei observă Soarele timp de mai mulți ani și că instrumentele lor sunt suficient de sensibile pentru a detecta orice tranzit.)

## Choices
- 100%
- 5,8%
- 0,93%
- 0,47%
- 0,15%

## Solution
O planetă pe o orbită de rază $a$ în jurul unei stele de rază $R$ este văzută tranzitând dacă observatorul se află la un unghi de cel mult $R/a$ față de planul orbitei, de o parte sau de alta. Aceasta este o bandă pe sfera cerească cu unghiul solid $2\pi(2R/a)$, deci

$$
P = \frac{2\pi (2R/a)}{4\pi} = \frac{R}{a} \approx 0{,}47\%
$$

=== usaaao-24-r1-g-04
Orion observă cerul cu două telescoape construite chiar de el. A notat că primul telescop are o oglindă principală cu distanța focală $F_p = 2\,\mathrm{m}$ și un ocular cu distanța focală $F_e = 30\,\mathrm{mm}$, dar nu cunoaște caracteristicile celui de-al doilea. Știind că prima imagine de mai jos (întregul câmp) a fost făcută cu primul telescop, iar a doua cu al doilea, care dintre variante ar putea fi caracteristicile celui de-al doilea telescop?

![Imaginea întregului câmp obținută cu primul telescop](/problems/usaaao-24-r1-g-04-first.png)

![Imaginea întregului câmp obținută cu al doilea telescop](/problems/usaaao-24-r1-g-04-second.png)

## Choices
- $F_p = 1\,\mathrm{m}$, $F_e = 15\,\mathrm{mm}$
- $F_p = 1\,\mathrm{m}$, $F_e = 30\,\mathrm{mm}$
- $F_p = 1\,\mathrm{m}$, $F_e = 90\,\mathrm{mm}$
- $F_p = 6\,\mathrm{m}$, $F_e = 30\,\mathrm{mm}$
- $F_p = 6\,\mathrm{m}$, $F_e = 15\,\mathrm{mm}$

## Solution
Comparând distanța dintre obiectele marcate cu cercurile roșu și verde, a doua imagine este mărită de aproximativ 3 ori mai mult decât prima. Mărirea unui telescop este $M = F_p/F_e$. Primul telescop are $M \approx 67$; doar varianta d, cu $M = 200$, dă de 3 ori mai mult.

=== usaaao-24-r1-g-05
O supernovă este declanșată în mare parte de neutrini. De fapt, 99% din energia supernovei este eliberată sub formă de neutrini. Pe o durată de aproximativ trei luni, supernova emite lumină vizibilă cu o putere echivalentă cu cea a 10 miliarde de sori. Presupunând că neutrinii supernovei au o energie medie de aproximativ 10 MeV, că toată puterea supernovei este eliberată cât timp aceasta este vizibilă și că toată puterea este eliberată fie ca lumină vizibilă, fie ca neutrini, estimați numărul de neutrini eliberați.

## Choices
- $10^{54}$
- $10^{55}$
- $10^{50}$
- $10^{57}$
- $10^{60}$

## Solution
Luminozitatea vizibilă este $L_{SN} \approx 10^{10}\times 3{,}8\times10^{26} = 3{,}8\times 10^{36}$ W. Luminozitatea în neutrini este $L_\nu = 99\,L_{SN}$. Pe 90 de zile,

$$
N_\nu = \frac{99\,L_{SN}\times 90\times 86400\ \mathrm{s}}{10\ \mathrm{MeV}} \approx \frac{2{,}9\times10^{45}\ \mathrm{J}}{1{,}6\times10^{-12}\ \mathrm{J}} \approx 2\times 10^{57}
$$

=== usaaao-24-r1-g-06
![Orbitele planetelor CJ și DDP în jurul unei stele](/problems/usaaao-24-r1-g-06-orbits.png)

Planetele nou descoperite DDP și CJ orbitează o stea apropiată, ca în figura de mai sus. Planeta CJ are o orbită circulară cu raza $2d$, iar planeta DDP se mișcă pe o orbită eliptică cu afeliul $d$ și periheliul $5d$ (așa cum apare în subiect; distanța minimă este $d$, iar cea maximă $5d$). Orbitele lor se intersectează în punctul B din figură. În plus, s-a stabilit că planeta DDP are o masă de trei ori mai mare decât planeta CJ. Din perspectiva stelei, care este raportul dintre momentul cinetic al planetei DDP când trece prin punctul B și momentul cinetic al planetei CJ când trece prin punctul B? Puteți presupune că masele ambelor planete sunt mult mai mici decât masa stelei.

## Choices
- $\dfrac{3\sqrt{3}}{2}$
- $\sqrt{\dfrac{15}{2}}$
- $2\sqrt{3}$
- $\sqrt{30}$
- $\sqrt{\dfrac{10}{3}}$

## Solution
Momentul cinetic este constant pe fiecare orbită și este egal cu $m\sqrt{GM p}$, unde $p$ este parametrul focal. Pentru CJ, $p = 2d$. Pentru DDP, cu distanța minimă $d$ și cea maximă $5d$,

$$
p = \frac{2 r_p r_a}{r_p + r_a} = \frac{5d}{3}
$$

Prin urmare

$$
\frac{L_{DDP}}{L_{CJ}} = 3\sqrt{\frac{5d/3}{2d}} = \sqrt{\frac{15}{2}}
$$

=== usaaao-24-r1-g-07
Arjun lansează de pe suprafața Pământului o rachetă de 50 kg cu viteza de 10405 m/s și o redirecționează pe o orbită eliptică stabilă. Analizând orbita, constată că aria ei este $1{,}438\times 10^{15}\ \mathrm{m^2}$. Care este, aproximativ, distanța dintre periapsida orbitei și centrul Pământului? Presupuneți că nu s-a pierdut energie la redirecționarea rachetei pe noua orbită.

## Choices
- 10000 km
- 5000 km
- 2000 km
- 39000 km
- 15000 km

## Solution
Energia orbitală specifică este

$$
\epsilon = \frac{v^2}{2} - \frac{GM_\oplus}{R_\oplus} \approx -8{,}43\times10^{6}\ \mathrm{J/kg}
$$

deci $a = -GM_\oplus/(2\epsilon) \approx 2{,}36\times10^7$ m. Din aria $\pi a b$ rezultă $b \approx 1{,}94\times10^7$ m. Atunci $c = \sqrt{a^2-b^2}\approx 1{,}35\times10^7$ m și

$$
r_p = a - c \approx 1{,}0\times10^{7}\ \mathrm{m} = 10000\ \mathrm{km}
$$

=== usaaao-24-r1-g-08
Densitatea de masă a Căii Lactee determină viteza orbitală a planetelor, stelelor și altor obiecte care orbitează în jurul centrului ei. Presupunând o densitate superficială de masă constantă $\sigma$ și modelând galaxia ca un disc circular perfect, identificați dependența vitezei orbitale circulare $v(r)$ a unui punct material aflat la distanța $r$ de centrul galaxiei.

## Choices
- $1/\sqrt{r}$
- $1/r$
- $\sqrt{r}$
- $r$
- $r^{3/2}$

## Solution
Tratând masa din interiorul razei $r$ ca și cum ar fi concentrată în centru,

$$
\frac{G\sigma(\pi r^2)}{r^2} = \frac{v^2}{r}
$$

de unde $v(r)\propto\sqrt{r}$.

Aceasta este o aproximare: teorema învelișului sferic nu este valabilă pentru un disc plat, așa că curba de rotație exactă a unui disc omogen finit nu este o lege de putere pură.

=== usaaao-24-r1-g-09
Să presupunem că, într-o expediție pe Marte, luăm de pe Pământ un telescop cu rezoluția unghiulară de 0,01 secunde de arc. Care este raportul dintre numărul de stele a căror distanță o putem măsura prin paralaxă cu acest telescop de pe Marte și numărul celor măsurabile de pe Pământ? Semiaxa mare a orbitei lui Marte este 1,524 UA.

## Choices
- 0,25
- 0,5
- 1
- 4
- 8

## Solution
Pentru un unghi de paralaxă minim măsurabil fix, distanța maximă măsurabilă este proporțională cu raza orbitei: $d_M/d_P = 1{,}524$. Numărul de stele este proporțional cu volumul,

$$
\frac{N_M}{N_P} = \left(\frac{d_M}{d_P}\right)^3 = 1{,}524^3 \approx 3{,}5
$$

deci varianta cea mai apropiată este 4.

=== usaaao-24-r1-g-10
Ben Chen este un extraterestru care trăiește într-un sistem identic cu al nostru, cu excepția faptului că planeta lui are oblicitatea $0^\circ$. Aflat la latitudinea $42{,}20^\circ$, el vrea să observe M52. Fiindcă roiul deschis este foarte slab, Ben are nevoie de condiții perfecte: din cauza atmosferei, M52 poate fi observat doar deasupra înălțimii de $30^\circ$, și doar în timpul nopții astronomice (când Soarele este la mai mult de $18^\circ$ sub orizont). Dintre următoarele date, care este prima după echinocțiul de primăvară în care Ben poate observa roiul? Coordonatele lui M52 sunt aproximativ $\alpha = 0\mathrm{h}$ și $\delta = 60^\circ$.

## Choices
- 21 aprilie
- 21 iunie
- 21 august
- 21 octombrie
- 21 decembrie

## Solution
Din triunghiul pol, zenit, M52, roiul este deasupra înălțimii de $30^\circ$ pentru unghiuri orare $|H| < 6\mathrm{h}51\mathrm{m}$. Cu oblicitate zero, Soarele are mereu $\delta = 0$ și se află la mai mult de $18^\circ$ sub orizont când unghiul său orar satisface $|H_\odot| > 7\mathrm{h}39\mathrm{m}$.

Deoarece M52 are $\alpha = 0$, timpul sideral este egal cu unghiul orar al lui M52, iar intervalul de întuneric, în timp sideral, este de la $\alpha_\odot + 7\mathrm{h}39\mathrm{m}$ la $\alpha_\odot + 16\mathrm{h}21\mathrm{m}$. Fereastra începe să se suprapună cu vizibilitatea lui M52 (care reîncepe la $17\mathrm{h}09\mathrm{m}$) când $\alpha_\odot = 48\mathrm{m}$, la aproximativ 13 zile după echinocțiu. Așadar, dintre datele date, 21 aprilie este prima în care Ben îl poate observa.

=== usaaao-24-r1-g-11
Joe locuiește pe fundul unei gropi cilindrice verticale cu raza de 10 m, la adâncimea de 10 km sub suprafață. El vede Soarele direct prin deschiderea gropii câteva zile, de două ori pe an, în jurul datelor de 2 noiembrie și 9 februarie. Care este latitudinea lui Joe?

## Choices
- $42^\circ 22'$ N
- $19^\circ 27'$ N
- $4^\circ 43'$ N
- $14^\circ 38'$ S
- $34^\circ 36'$ S

## Solution
Un obiect care trece prin zenit are declinația egală cu latitudinea. Declinația Soarelui este negativă în noiembrie și februarie, iar valoarea ei absolută nu depășește niciodată oblicitatea de $23{,}44^\circ$, deci singura posibilitate este $14^\circ 38'$ S.

(Această întrebare și următoarea sunt inspirate din capitolul 30 al cărții What If? 2 de Randall Munroe.)

=== usaaao-24-r1-g-13
Samvit observă un sistem binar de mase $M_1$ și $M_2$. Din păcate, steaua de masă $M_2$ este prea slabă pentru a fi observată, așa că el obține următoarea imagine.

![Orbita eliptică a stelei vizibile, de masă M1, aflată în (0, b)](/problems/usaaao-24-r1-g-13-ellipse.png)

Ce poziție și ce masă ar putea presupune Samvit pentru cealaltă stea, în acest moment, astfel încât să fie în acord cu legile fizicii și cu orbita pe care o vede? Precizăm că el nu cunoaște nici valoarea lui $M_2$, nici perioada sistemului.

## Choices
- În $(\sqrt{a^2-b^2}, 0)$, cu masa $M_1 + M_2$
- În $(0, -b)$, cu masa $M_1$
- În $(\sqrt{a^2-b^2}, 0)$, cu masa $\frac{M_1 M_2}{M_1+M_2}$
- În $(-2\sqrt{a^2-b^2}, -b)$, cu masa $M_1$
- În $(\frac{M_2}{M_1}\sqrt{a^2-b^2}, 0)$, cu masa $M_2$

## Solution
Centrul de masă al sistemului trebuie să se afle într-un focar al elipsei, iar aceasta este singura constrângere când nu se știe nimic altceva. (Cunoscând perioada, s-ar putea determina $M_2$.) Focarele sunt în $(\pm\sqrt{a^2-b^2}, 0)$. Pentru varianta d, centrul de masă al unor mase egale aflate în $(0,b)$ și $(-2\sqrt{a^2-b^2},-b)$ este $(-\sqrt{a^2-b^2}, 0)$, adică un focar.

=== usaaao-24-r1-g-14
Suprafața Soarelui are o rotație diferențială, cu perioade de rotație diferite la latitudini diferite. Această viteză de rotație poate fi măsurată prin spectroscopie Doppler sau urmărind mișcarea petelor solare.

Dacă viteza de rotație a suprafeței Soarelui la ecuator este de 2021 m/s, iar la $60^\circ$ sud este de 809 m/s, în cât timp va face o pată solară de la ecuator o tură completă în plus față de o pată de la $60^\circ$ sud?

## Choices
- 6,2 zile
- 25,0 zile
- 31,2 zile
- 41,7 zile
- 126 de zile

## Solution
Un punct aflat la latitudinea $l$ se găsește la distanța $R\cos l$ de axa de rotație, deci perioada lui este

$$
T = \frac{2\pi R\cos l}{v}
$$

Aceasta dă 25,0 zile la ecuator și 31,3 zile la $60^\circ$. Timpul în care se câștigă o tură completă este perioada sinodică,

$$
\frac{1}{T_{tur}} = \frac{1}{T_1} - \frac{1}{T_2} \implies T_{tur} \approx 126 \text{ de zile}
$$

=== usaaao-24-r1-g-15
Doi protoni, A și B, se află în interiorul Soarelui. În sistemul de referință al protonului A, protonul B se apropie de el radial, venind de la mare distanță, cu viteza $0{,}9c$. În sistemul de referință al protonului A, identificați raza regiunii „interzise clasic” pentru protonul B (regiunea în care protonul B nu poate pătrunde).

## Choices
- $6{,}6\times 10^{-12}$ m
- $4{,}1\times 10^{-15}$ m
- $2{,}3\times 10^{-15}$ m
- $3{,}8\times 10^{-18}$ m
- $1{,}2\times 10^{-18}$ m

## Solution
Raza $r_c$ este punctul de întoarcere clasic al protonului B. Considerând protonul A fix și folosind conservarea energiei (relativiste),

$$
(\gamma - 1) m_p c^2 = \frac{e^2}{4\pi\epsilon_0 r_c}, \qquad \gamma = \frac{1}{\sqrt{1-v^2/c^2}} \approx 2{,}29
$$

deci $r_c \approx 1{,}2\times10^{-18}$ m. (Se neglijează reculul protonului A.)

=== usaaao-24-r1-g-16
Considerați un sistem Soare, planetă, satelit. Perioada de rotație a planetei este de 2 zile. Perioada de revoluție a satelitului în jurul planetei este de 42 de zile, iar cea a planetei în jurul Soarelui de 420 de zile. Cât durează ciclul fazelor satelitului, văzut de pe planetă? Puteți presupune că rotația planetei, revoluția planetei și revoluția satelitului au același sens.

## Choices
- 42,1 zile
- 44,3 zile
- 46,7 zile
- 50,5 zile
- 53,1 zile

## Solution
Ciclul fazelor este perioada sinodică a satelitului,

$$
\frac{1}{T_s} = \frac{1}{42} - \frac{1}{420} \implies T_s = 46{,}7 \text{ zile}
$$

=== usaaao-24-r1-g-17
Extremely Large Telescope (ELT) este un telescop optic aflat în construcție în Chile. Oglinda lui principală va avea un diametru de 39,3 m, ceea ce îl va face cel mai mare telescop optic construit vreodată. Unul dintre obiectivele lui este observarea directă a exoplanetelor. Considerați o exoplanetă aflată la 1 UA de steaua ei. Care este distanța maximă de la Pământ până la un astfel de sistem stea-exoplanetă pentru care ELT poate separa exoplaneta de stea? Neglijați turbulența atmosferică și considerați lungimea de undă optică de 500 nm.

## Choices
- 112 pc
- 212 pc
- 312 pc
- 412 pc
- 512 pc

## Solution
Conform criteriului lui Rayleigh, rezoluția este

$$
\theta_m = \frac{1{,}22\lambda}{D}
$$

Distanța maximă satisface $d\,\theta_m = 1$ UA, ceea ce dă $d \approx 312$ pc.

=== usaaao-24-r1-g-18
Pe 20 martie, la ora 6 dimineața, în timp ce Soarele răsare, Leo, aflat la $(40^\circ\mathrm{N}, 75^\circ\mathrm{V})$, înfige un băț vertical în pământ. În acel moment trasează pe sol o linie (finită) în direcția umbrei bățului și o notează cu ora curentă. Apoi, la fiecare oră fixă, trasează o nouă linie în direcția umbrei, până la apusul Soarelui, la ora 18.

Trei luni mai târziu, Leo revine în același loc, unde bățul vertical și liniile au rămas. Din nou, la fiecare oră fixă, trasează o linie în direcția umbrei, până la apusul Soarelui.

Fie $\alpha_{12}$ și $\alpha_6$ azimuturile liniilor trasate primăvara la orele 12 și 18, iar $\beta_{12}$ și $\beta_6$ azimuturile liniilor trasate vara la orele 12 și 18. Care dintre afirmații este adevărată? Neglijați efectele atmosferice și ecuația timpului.

## Choices
- $\alpha_{12} = \beta_{12}$, $\alpha_6 = \beta_6$
- $\alpha_{12} > \beta_{12}$, $\alpha_6 = \beta_6$
- $\alpha_{12} < \beta_{12}$, $\alpha_6 = \beta_6$
- $\alpha_{12} = \beta_{12}$, $\alpha_6 > \beta_6$
- $\alpha_{12} = \beta_{12}$, $\alpha_6 < \beta_6$

## Solution
Bățul este vertical, deci umbra este orientată opus azimutului Soarelui.

Pe 20 martie (echinocțiu), cu longitudinea de $75^\circ$V în centrul fusului orar UTC-5, Soarele este la meridian la ora 12 și la orizont, exact la vest, la ora 18.

Trei luni mai târziu este solstițiul de vară. Soarele este tot la meridian la amiază, iar la ora 18 unghiul lui orar este $90^\circ$. Deoarece acum se mișcă pe un cerc mic cu $\delta = 23{,}5^\circ$, în acel moment se află la nord de vest, la un azimut mai mare.

Prin urmare $\alpha_{12} = \beta_{12}$ și $\alpha_6 < \beta_6$.

=== usaaao-24-r1-g-19
Leo, aflat la $(40^\circ\mathrm{N}, 75^\circ\mathrm{V})$, marchează pe sol în fiecare oră direcția umbrei unui băț și își dă seama că, pentru ca un singur set de marcaje orare să indice corect ora pe tot parcursul anului, bățul ar trebui înclinat față de verticală. Mai exact, considerați drepte trasate pe sol din baza bățului: umbra de la o anumită oră fixă a zilei, în zile diferite ale anului, trebuie să cadă mereu pe aceeași dreaptă. Cu ce unghi față de verticală trebuie înclinat bățul și în ce direcție?

## Choices
- $0^\circ$ (nu este nevoie de înclinare)
- $40^\circ$ spre nord
- $50^\circ$ spre nord
- $40^\circ$ spre sud
- $50^\circ$ spre sud

## Solution
Plasăm vârful bățului în centrul sferei cerești. La o oră fixă a zilei, în zile diferite ale anului, unghiul orar al Soarelui este același, iar declinația lui variază între $-23{,}5^\circ$ și $23{,}5^\circ$, descriind un arc de cerc mare care trece prin polii cerești. Umbra vârfului se află mereu în planul care conține centrul și acest arc. Pentru ca umbrele să cadă pe o singură dreaptă prin baza bățului, baza trebuie să se afle și ea în acest plan.

Acest lucru este valabil pentru orice unghi orar, deci baza se află pe intersecția tuturor acestor plane, adică pe dreapta care unește polii cerești. Bățul trebuie așadar orientat spre polul nord ceresc, a cărui înălțime este de $40^\circ$: el este înclinat cu $50^\circ$ față de zenit, spre nord.

=== usaaao-24-r1-g-20
Imaginați-vă o planetă cilindrică foarte lungă, în jurul căreia orbitează un satelit. Știind că densitatea medie a planetei este $\rho$ și raza ei este $R$, găsiți expresia care leagă perioada $P$ a satelitului de distanța $d$ dintre satelit și axa planetei.

## Choices
- $\dfrac{2d}{R}\sqrt{\dfrac{2\pi}{G\rho}}$
- $\dfrac{d}{R}\sqrt{\dfrac{2\pi}{G\rho}}$
- $\dfrac{d}{2R}\sqrt{\dfrac{4\pi}{G\rho}}$
- $\dfrac{d}{R}\sqrt{\dfrac{4\pi}{G\rho}}$
- $\dfrac{d}{R}\sqrt{\dfrac{\pi}{G\rho}}$

## Solution
Aplicăm legea lui Gauss pentru gravitație unui cilindru coaxial de rază $d$ și lungime $L$:

$$
g\cdot 2\pi d L = 4\pi G\rho\,\pi R^2 L \implies g = \frac{2\pi G\rho R^2}{d}
$$

Din $g = (2\pi/P)^2 d$ rezultă

$$
P = \frac{d}{R}\sqrt{\frac{2\pi}{G\rho}}
$$

=== usaaao-24-r1-g-21
Problema monopolilor magnetici, adică absența aparentă a monopolilor magnetici din Univers, apare deoarece unele teorii fizice moderne (cum ar fi teoria corzilor) prezic că densitatea numerică a monopolilor magnetici la momentul creării lor era $n_M(t_{GUT}) \approx 10^{82}\ \mathrm{m^{-3}}$. Teoria inflației oferă o soluție posibilă, deoarece expansiunea exponențială a Universului primordial ar fi „diluat” monopolii. Calculați aproximativ de câte ori s-a extins Universul în timpul inflației astfel încât astăzi probabilitatea de a exista un singur monopol magnetic în Universul observabil să fie de 1%. Considerați că începutul inflației coincide cu momentul creării monopolilor și că Universul este plat (la scară mare se poate folosi geometria euclidiană). Puteți folosi faptul că diametrul Universului observabil este de 28,5 Gpc și că, între sfârșitul inflației și prezent, Universul s-a extins liniar de $5\times10^{26}$ ori.

## Choices
- $e^{40}$
- $e^{50}$
- $e^{55}$
- $e^{65}$
- $e^{85}$

## Solution
Fie $R_0$ raza actuală a Universului observabil și $p_0 = 0{,}01$. Densitatea actuală a monopolilor trebuie să fie $n_M(t_0) = 3p_0/(4\pi R_0^3)$. Ea este și $n_M(t_{GUT})\, f_0^{-3} f_N^{-3}$, unde $f_0 = 5\times10^{26}$, iar $f_N$ este factorul de expansiune liniară din timpul inflației. Prin urmare

$$
f_N = \left(\frac{n_M(t_{GUT})\,4\pi R_0^3}{3 p_0 f_0^3}\right)^{1/3} \approx 1{,}4\times10^{28} \approx e^{65}
$$

=== usaaao-24-r1-g-22
Tara studiază un tip nou și interesant de stele, pe care decide să le numească stele X. Ea observă că, într-o stea X de masă $M$ și rază $R$, presiunea gazului din centrul stelei este proporțională cu $\dfrac{M^3}{R^5}$. Cu ce este proporțională temperatura din centrul stelei?

## Choices
- $MR$
- $\dfrac{M}{R}$
- $M^2R^2$
- $\dfrac{M^2}{R^2}$
- O constantă

## Solution
Pentru un gaz ideal, $P\propto\rho T$, cu $\rho\propto M/R^3$. Prin urmare

$$
\frac{M^3}{R^5} \propto \frac{M}{R^3}T \implies T\propto\frac{M^2}{R^2}
$$

=== usaaao-24-r1-g-24
Tara a devenit obsedată de stelele X și decide să le caute în alte galaxii. Ea observă una la marginea unei galaxii cu raza $r = 15\times10^3$ pc și estimează că steaua se mișcă cu viteza $v = 270$ km/s. Care este o estimare bună a masei galaxiei, în mase solare?

## Choices
- $1\times10^{6}$
- $1\times10^{11}$
- $1\times10^{18}$
- $1\times10^{28}$
- $1\times10^{41}$

## Solution
Considerând că masa galaxiei se află în interiorul orbitei stelei,

$$
\frac{GMm}{r^2} = \frac{mv^2}{r} \implies M = \frac{v^2 r}{G} \approx 2{,}5\times10^{11}M_\odot
$$

Cea mai apropiată variantă este $1\times10^{11}$.

=== usaaao-24-r1-g-25
O galaxie aflată la deplasarea spre roșu 0,5 are magnitudinea bolometrică aparentă măsurată de 22. Cu ajutorul unei lumânări standard din acea galaxie, am stabilit că distanța ei de luminozitate până la Pământ este de 2,8 Gpc. Estimați luminozitatea galaxiei.

## Choices
- $10^{10}L_\odot$
- $10^{12}L_\odot$
- $10^{11}L_\odot$
- $10^{13}L_\odot$
- $10^{15}L_\odot$

## Solution
Cu distanța de luminozitate $D$ în parseci,

$$
m = M - 5 + 5\log_{10}D \implies M \approx -20{,}24
$$

Apoi $M = -2{,}5\log_{10}(L/L_0)$, cu luminozitatea de referință $L_0 = 3{,}01\times10^{28}$ W, dă $L\approx 10^{10}L_\odot$.

=== usaaao-24-r1-g-26
O astronomă vrea să proiecteze un telescop astfel încât Luna plină să umple tot câmpul vizual al telescopului. Ea folosește un ocular cu câmpul vizual de $60^\circ$. Dacă distanța focală a ocularului este de 25 mm, care va fi distanța focală a telescopului ales?

Diametrul unghiular al Lunii este de $0{,}5^\circ$. Nu priviți niciodată Luna prin telescop fără măsurile de precauție potrivite!

## Choices
- 2000 mm
- 1500 mm
- 6000 mm
- 3000 mm
- 1000 mm

## Solution
Mărirea se poate scrie în două moduri:

$$
M = \frac{f_{tel}}{f_{oc}} = \frac{\mathrm{FOV}_{oc}}{\mathrm{FOV}_{tel}} = \frac{60}{0{,}5} = 120
$$

deci $f_{tel} = 120\times 25 = 3000$ mm.

=== usaaao-24-r1-g-27
Radiația cosmică de fond este formată din lumina eliberată când Universul a devenit transparent pentru prima dată. Ea are un spectru de corp negru cu temperatura egală cu temperatura actuală a Universului. Observăm maximul radiației cosmice de fond la lungimea de undă de 1,063 milimetri. Teoretic, putem prezice că, în momentul eliberării radiației, temperatura Universului era de 3000 de kelvini. De câte ori era mai mare densitatea materiei la eliberarea radiației cosmice de fond decât acum? Alegeți răspunsul cel mai apropiat.

## Choices
- $10^{3}$
- $10^{6}$
- $10^{9}$
- $10^{12}$
- $10^{15}$

## Solution
Legea lui Wien dă o temperatură actuală a radiației cosmice de fond de 2,726 K. Deoarece $T = T_0/a$, factorul de scală la eliberare era $a \approx 1/1100$. Densitatea materiei variază ca $\rho = \rho_0/a^3$, deci raportul este $1100^3\approx 1{,}3\times10^9$.

=== usaaao-24-r1-g-28
Mutându-se la MIT pentru începutul semestrului de primăvară, Austin zboară din Lubbock, Texas $(33{,}58^\circ\mathrm{N}, 101{,}84^\circ\mathrm{V})$ spre Boston, Massachusetts $(42{,}36^\circ\mathrm{N}, 71{,}06^\circ\mathrm{V})$. Când aterizează însă, descoperă că nu se află în Boston: piloții au introdus greșit latitudinea! Austin își amintește că avionul a plecat din Lubbock pe direcția (relevmentul) de $63^\circ$. Presupuneți că zborul a urmat totuși drumul cel mai scurt spre destinația la care a ajuns. Unde se află acum Austin?

## Choices
- $(51{,}46^\circ\mathrm{N}, 71{,}06^\circ\mathrm{V})$
- $(48{,}46^\circ\mathrm{N}, 71{,}06^\circ\mathrm{V})$
- $(45{,}46^\circ\mathrm{N}, 71{,}06^\circ\mathrm{V})$
- $(41{,}46^\circ\mathrm{N}, 71{,}06^\circ\mathrm{V})$
- $(39{,}46^\circ\mathrm{N}, 71{,}06^\circ\mathrm{V})$

## Solution
Considerăm triunghiul sferic cu vârfurile în Lubbock, noua locație și Polul Nord. Latura de la Lubbock la pol este de $56{,}42^\circ$, unghiul de la pol este $101{,}84^\circ - 71{,}06^\circ = 30{,}78^\circ$, iar unghiul din Lubbock este de $63^\circ$. Cu $x$ latura de la pol la noua locație, formula celor patru elemente dă

$$
\cos 56{,}42^\circ\cos 30{,}78^\circ = \sin 56{,}42^\circ\cot x - \sin 30{,}78^\circ\cot 63^\circ
$$

deci $x = 48{,}54^\circ$, iar latitudinea este $90^\circ - 48{,}54^\circ = 41{,}46^\circ$ N.

=== usaaao-24-r1-g-29
Austin se află la MIT, în Boston $(42{,}36^\circ\mathrm{N}, 71{,}06^\circ\mathrm{V})$. Pentru cercetarea sa astronomică, observă satelitul LARES, o sferă cu diametrul de 36,4 cm făcută din THA-18N (un aliaj de wolfram). Satelitul orbitează la 1450 km de suprafața Pământului, cu înclinația de $69{,}49^\circ$ față de planul ecuatorial. Care este înălțimea maximă la care trebuie să-și îndrepte Austin telescopul dacă vrea să observe LARES în punctul de latitudine maximă?

## Choices
- $9{,}4^\circ$
- $14{,}4^\circ$
- $18{,}4^\circ$
- $23{,}4^\circ$
- $33{,}4^\circ$

## Solution
Fie $R$ raza Pământului, $H$ altitudinea lui LARES, $\theta$ înclinația orbitei și $\phi$ latitudinea Bostonului. În triunghiul format de centrul Pământului, Boston și LARES la latitudinea maximă (pe meridianul Bostonului),

$$
d^2 = (H+R)^2 + R^2 - 2R(H+R)\cos(\theta-\phi) \implies d \approx 3615\ \mathrm{km}
$$

Cu $\alpha$ înălțimea deasupra orizontului, teorema sinusurilor dă

$$
\frac{\sin(90^\circ+\alpha)}{H+R} = \frac{\sin(\theta-\phi)}{d} \implies \alpha \approx 9{,}4^\circ
$$
