=== onaa-22-j-g-04
Se cunosc: raza Lunii, $R_L$; raza Pământului, $R_T$; raza Soarelui, $R_S$; distanța dintre Soare și Lună, $d_{SL}$; distanța dintre Soare și Pământ, $d_{ST}$.

Raportul dintre lungimea conului de umbră al Lunii și lungimea conului de umbră al Pământului este:

## Choices
- $\dfrac{L_{uL}}{L_{uT}} = \dfrac{R_L}{R_T}\cdot\dfrac{R_S - R_T}{R_S - R_L}\cdot\dfrac{d_{ST}}{d_{SL}}$
- $\dfrac{L_{uL}}{L_{uT}} = \dfrac{R_L}{R_T}\cdot\dfrac{R_S - R_T}{R_S - R_L}\cdot\dfrac{d_{SL}}{d_{ST}}$
- $\dfrac{L_{uL}}{L_{uT}} = \dfrac{R_T}{R_L}\cdot\dfrac{R_S - R_T}{R_S - R_L}\cdot\dfrac{d_{SL}}{d_{ST}}$
- $\dfrac{L_{uL}}{L_{uT}} = \dfrac{R_T}{R_L}\cdot\dfrac{R_S - R_T}{R_S - R_L}\cdot\dfrac{d_{ST}}{d_{SL}}$

## Solution
Pentru un corp sferic de rază $R_c$ aflat la distanța $d$ de Soare, din asemănarea triunghiurilor, lungimea conului de umbră este $L_u = \dfrac{R_c\, d}{R_S - R_c}$. Deci
$$L_{uL} = \frac{R_L d_{SL}}{R_S - R_L}, \quad L_{uT} = \frac{R_T d_{ST}}{R_S - R_T} \;\Rightarrow\; \frac{L_{uL}}{L_{uT}} = \frac{R_L}{R_T}\cdot\frac{R_S - R_T}{R_S - R_L}\cdot\frac{d_{SL}}{d_{ST}}.$$

Răspuns corect: **b**.

=== onaa-22-j-g-06
Paralaxa diurnă orizontală a Soarelui se determină apelând la paralaxa diurnă orizontală cunoscută a planetei Marte (planetă apropiată de Pământ, considerat sferic, într-un moment căruia îi corespunde „opoziția" planetei Marte), așa cum indică desenul din figura 1, când, așa cum indică desenul din figura 2, planeta Marte se află la periheliul orbitei sale eliptice în raport cu Soarele (semiaxa mare a elipsei fiind $a_M$), de aceeași parte cu Pământul, a cărui orbită în jurul Soarelui se consideră circulară ($r_{PS} = a_P$).

![Fig. 1: paralaxele diurne orizontale ale Soarelui (p0,S) și ale lui Marte (p0,M), cu distanțele r_PS = a_P și r_PM](/problems/onaa-22-j-g-06-fig1.png)

![Fig. 2: orbita circulară a Pământului, orbita eliptică a lui Marte la periheliu (opoziție), cu distanțele a_P, r_PM, r_MS și axa mare 2a_M](/problems/onaa-22-j-g-06-fig2.png)

Se cunosc: perioada rotației Pământului în jurul Soarelui, $T_P$; perioada rotației lui Marte în jurul Soarelui, $T_M$; excentricitatea orbitei eliptice a lui Marte în jurul Soarelui, $e_M$; paralaxa diurnă orizontală a lui Marte, $p_{0,M}$.

În aceste condiții, paralaxa diurnă orizontală a Soarelui este:

## Choices
- $p_{0,S} = \left[(1 + e_M)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} + 1\right]\cdot p_{0,M}$
- $p_{0,S} = \left[(1 + e_M)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} - 1\right]\cdot p_{0,M}$
- $p_{0,S} = \left[(1 - e_M)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} + 1\right]\cdot p_{0,M}$
- $p_{0,S} = \left[(1 - e_M)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} - 1\right]\cdot p_{0,M}$

## Solution
Paralaxa orizontală este invers proporțională cu distanța: $p_{0,S}/p_{0,M} = r_{PM}/r_{PS}$. La periheliu, distanța Marte–Soare este $r_{MS} = a_M(1 - e_M)$, deci $r_{PM} = a_M(1 - e_M) - a_P$, iar $r_{PS} = a_P$. Din legea a treia a lui Kepler, $a_M/a_P = (T_M/T_P)^{2/3}$, deci
$$p_{0,S} = p_{0,M}\,\frac{r_{PM}}{r_{PS}} = \left[(1 - e_M)\left(\frac{T_M}{T_P}\right)^{2/3} - 1\right]p_{0,M}.$$

Răspuns corect: **d**.

=== onaa-22-s1-g-06
Într-un program viitor, NASA intenționează lansarea unei nave cosmice, cu destinația directă Soarele, fără echipaj uman, pentru a culege informații, în drumul său spre Soare, atât despre toate planetele interioare, cât și, în mod deosebit, despre Soare.

Perioada rotației Pământului în jurul Soarelui fiind $T_P$, atunci durata aproximativă a zborului Pământ-Soare, dacă lansarea navei cosmice se va face în așa fel încât mișcarea ei în raport cu Soarele să fie o cădere liberă, va fi:

## Choices
- $t = \dfrac{T_P}{4\sqrt{2}}$
- $t = \dfrac{T_P}{\sqrt{2}}$
- $t = \dfrac{2\cdot T_P}{3\sqrt{2}}$
- $t = \dfrac{3\cdot T_P}{4\sqrt{2}}$

## Solution
Căderea liberă de la distanța $r_P$ (viteza inițială nulă) este o orbită eliptică degenerată cu semiaxa mare $a = r_P/2$. Din legea a treia a lui Kepler, perioada ei este $T = T_P\left(\dfrac{a}{r_P}\right)^{3/2} = \dfrac{T_P}{2\sqrt{2}}$, iar căderea durează jumătate din această perioadă:
$$t = \frac{T}{2} = \frac{T_P}{4\sqrt{2}} \approx 65 \text{ zile}.$$

Răspuns corect: **a**.

=== onaa-22-s1-g-09
Pentru cele două stele ale unui sistem stelar binar cu eclipsă, se cunosc: diametrele unghiulare ale celor două stele, văzute de pe Pământ, $2\theta_1$ și respectiv $2\theta_2$; distanțele de la Pământ la fiecare dintre cele două stele, $r_1$ și respectiv $r_2$; distanța dintre cele două stele, $d$.

În aceste condiții, înclinația unghiulară limită, $i_{\min}$, deasupra căreia eclipsele acestui sistem stelar binar vizual se pot produce, trebuie să fie:

## Choices
- $\cos i_{\min} = 2\cdot\dfrac{\theta_1 r_1 + \theta_2 r_2}{d}$
- $\cos i_{\min} = \dfrac{\theta_1 r_1 - \theta_2 r_2}{d}$
- $\cos i_{\min} = \dfrac{\theta_1 r_1 + \theta_2 r_2}{d}$
- $\cos i_{\min} = \dfrac{\theta_1 r_1 - \theta_2 r_2}{2\cdot d}$

## Solution
Razele liniare ale stelelor sunt $\rho_1 = \theta_1 r_1$ și $\rho_2 = \theta_2 r_2$. Eclipsa are loc dacă distanța dintre centrele stelelor proiectată pe planul cerului, $d\cos i$, este mai mică decât suma razelor: $d\cos i \le \rho_1 + \rho_2$. Limita corespunde egalității, deci $\cos i_{\min} = \dfrac{\theta_1 r_1 + \theta_2 r_2}{d}$.

Răspuns corect: **c**.

=== onaa-22-s2-g-03
Dacă energia potențială gravitațională de legătură a unei stele omogene, cu masa $M$ și raza $R$, este dată de expresia
$$E_{pg} = -\frac{3}{5}\frac{KM^2}{R},$$
atunci temperatura medie, $T$, a stelei, alcătuită din atomi de hidrogen și atomi de heliu, complet ionizați, cunoscând proporția relativă a hidrogenului în masa stelei, $\alpha$, masa molară a hidrogenului, $\mu_H$, masa molară a heliului, $\mu_{He}$, constanta atracției gravitaționale, $K$, și constanta universală a gazelor perfecte, $R_0$, este dată de expresia:

## Choices
- $T = \dfrac{K\mu_H\mu_{He}M}{5R_0R\left(\alpha\mu_{He} + (1-\alpha)\mu_H\right)}$
- $T = \dfrac{K\mu_H\mu_{He}M}{5R_0R\left(\alpha\mu_{He} + (1+\alpha)\mu_H\right)}$
- $T = \dfrac{K\mu_H\mu_{He}M}{5R_0R\left(\alpha\mu_{He} - (1-\alpha)\mu_H\right)}$
- $T = \dfrac{K\mu_H\mu_{He}M}{5R_0R\left(\alpha\mu_{He} - (1+\alpha)\mu_H\right)}$

## Solution
Din teorema virialului pentru un gaz perfect, $2E_c + E_{pg} = 0$, cu energia cinetică termică $E_c = \dfrac{3}{2}\dfrac{M}{\bar\mu}R_0T$, unde $\bar\mu$ este masa molară medie. Rezultă $3\dfrac{M}{\bar\mu}R_0T = \dfrac{3}{5}\dfrac{KM^2}{R}$, adică $T = \dfrac{K\bar\mu M}{5R_0R}$. Cu proporția masică $\alpha$ de hidrogen, $\dfrac{1}{\bar\mu} = \dfrac{\alpha}{\mu_H} + \dfrac{1-\alpha}{\mu_{He}}$, deci
$$\bar\mu = \frac{\mu_H\mu_{He}}{\alpha\mu_{He} + (1-\alpha)\mu_H} \;\Rightarrow\; T = \frac{K\mu_H\mu_{He}M}{5R_0R\left(\alpha\mu_{He} + (1-\alpha)\mu_H\right)}.$$
(Răspunsul coincide cu cel din baremul oficial.)

Răspuns corect: **a**.

=== onaa-22-s2-g-04
Nebuloasa din Andromeda (M31, NGC224), aflată față de Pământ la distanța $r_0 = 0{,}7$ Mpc, are magnitudinea aparentă $m_0 = 4{,}4$. Știind că magnitudinea aparentă a Lunii Pline este $m_L = -12{,}7$, și că diametrul unghiular al nebuloasei din Andromeda, privită de pe Pământ este $\delta_0 \cong 2^\circ$, rezultă că distanța, $r$, față de această nebuloasă, la care ar trebui să ajungă un observator, astfel încât, pentru acesta strălucirea nebuloasei din Andromeda să fie aceeași cu strălucirea Lunii Pline privită de pe Pământ, și corespunzător, pentru distanța $r$, diametrul unghiular aproximativ, $\delta$, al nebuloasei Andromeda, au valorile:

## Choices
- $r = 254{,}15$ pc; $\delta = 166{,}52^\circ$
- $r = 264{,}15$ pc; $\delta = 177{,}52^\circ$
- $r = 274{,}15$ pc; $\delta = 155{,}52^\circ$
- $r = 284{,}15$ pc; $\delta = 188{,}52^\circ$

## Solution
Egalitatea strălucirilor înseamnă $m_L - m_0 = 5\lg\dfrac{r}{r_0}$, deci $\lg\dfrac{r}{r_0} = \dfrac{-12{,}7 - 4{,}4}{5} = -3{,}42$ și $r = 0{,}7\cdot 10^6\cdot 10^{-3{,}42}\ \mathrm{pc} \approx 265$ pc (varianta **b**, $264{,}15$ pc). Diametrul liniar este $D = 2r_0\tan\dfrac{\delta_0}{2} \approx 2\cdot 0{,}7\cdot 10^6\cdot\tan 1^\circ$ pc, iar de la distanța $r$ unghiul nu mai poate fi tratat ca mic: $\tan\dfrac{\delta}{2} = \dfrac{D}{2r} \approx 46$, deci $\delta/2 \approx 88{,}8^\circ$ și $\delta \approx 177{,}5^\circ$.

Răspuns corect: **b**.

=== onaa-22-s2-g-05
Un aparat cosmic, constând dintr-o sferă cu raza $R = 2$ m, având pereții rigizi și foarte subțiri și foarte ușori, se află într-o navetă spațială, în zbor rectiliniu și uniform, așa cum indică desenul din figura 1.

![Fig. 1: sfera mare de rază R cu centrul O1, în interiorul căreia, tangent la perete, se află o sferă mai mică de rază R/2 cu centrul O2, în interiorul unei navete spațiale](/problems/onaa-22-s2-g-05-naveta.png)

Sfera este plină cu un gaz și conține, de asemenea, o altă sferă cu raza $r = R/2$, plină cu același gaz, dar la o presiune mai mare decât în sfera mare. Sfera interioară, cu pereții foarte subțiri, foarte ușoară, este fixată prin tangentă laterală la suprafața interioară a sferei mari. Ca rezultat al unui accident, sfera interioară explodează, astfel încât, după explozie, sfera mare se deplasează, de-a lungul navetei spațiale, pe distanța $a = 0{,}5$ m, fără să se rotească, păstrând contactul cu baza navetei spațiale.

Masa sferei interioare este neglijabilă, iar temperatura din interiorul aparatului se consideră constantă.

Dacă presiunea gazului din sfera mare, înaintea exploziei era $p_1$, atunci, după explozie, presiunea gazului în aceeași sferă, $p$, este:

## Choices
- $p = \dfrac{2R}{R - 2a}\cdot p_1$
- $p = \dfrac{R}{R - 2a}\cdot p_1$
- $p = \dfrac{R}{R - a}\cdot p_1$
- $p = \dfrac{R}{R + 2a}\cdot p_1$

## Solution
Pereții nu au masă și nu acționează forțe exterioare orizontale, deci centrul de masă al gazului rămâne pe loc. La temperatură constantă, masa gazului este proporțională cu produsul dintre presiune și volum. Notăm cu $V$ și $v$ volumele sferei mari și sferei mici, cu $p_2$ presiunea din sfera mică și măsurăm pozițiile față de $O_1$, cu $O_2$ la $R/2$.

Înainte de explozie, momentul gazului față de $O_1$ este $(p_2 - p_1)v\cdot\dfrac{R}{2}$. După explozie gazul este uniform, la presiunea $p$, iar centrul lui este $O_1$ deplasat cu $a$, deci momentul este $pVa$. Masa totală nu se schimbă: $pV = p_1V + (p_2 - p_1)v$. Atunci
$$(p - p_1)V\frac{R}{2} = pVa \;\Rightarrow\; p\left(\frac{R}{2} - a\right) = p_1\frac{R}{2} \;\Rightarrow\; p = \frac{R}{R - 2a}\,p_1 .$$

Răspuns corect: **b**.

=== onaa-22-s2-g-06
Paralaxa diurnă orizontală a lui Marte se poate determina apelând la paralaxa diurnă orizontală cunoscută a Soarelui (într-un moment căruia îi corespunde „opoziția" planetei Marte, considerând că Pământul este sferic), așa cum indică desenul din figura 1, când, așa cum indică desenul din figura 2, planeta Marte se află la periheliul orbitei sale eliptice în raport cu Soarele (semiaxa mare a elipsei fiind $a_M$), de aceeași parte cu Pământul, a cărui orbită în jurul Soarelui se consideră circulară ($r_{PS} = a_P$).

![Fig. 1: paralaxele diurne orizontale ale Soarelui (p0,S) și ale lui Marte (p0,M), cu distanțele r_PS = a_P și r_PM](/problems/onaa-22-s2-g-06-fig1.png)

![Fig. 2: orbita circulară a Pământului, orbita eliptică a lui Marte la periheliu (opoziție), cu distanțele a_P, r_PM, r_MS și axa mare 2a_M](/problems/onaa-22-s2-g-06-fig2.png)

Se cunosc: perioada rotației Pământului în jurul Soarelui, $T_P$; perioada rotației lui Marte în jurul Soarelui, $T_M$; excentricitatea orbitei eliptice a lui Marte în jurul Soarelui, $e_M$; paralaxa diurnă orizontală a Soarelui, $p_{0,S}$.

În aceste condiții, paralaxa diurnă orizontală a lui Marte, este:

## Choices
- $p_{0,M} = \dfrac{p_{0,S}}{\left(1 - e_M\right)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} + 1}$
- $p_{0,M} = \dfrac{p_{0,S}}{\left(1 + e_M\right)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} - 1}$
- $p_{0,M} = \dfrac{p_{0,S}}{\left(1 + e_M\right)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} + 1}$
- $p_{0,M} = \dfrac{p_{0,S}}{\left(1 - e_M\right)\cdot\left(\dfrac{T_M}{T_P}\right)^{2/3} - 1}$

## Solution
Paralaxele orizontale sunt invers proporționale cu distanțele: $\dfrac{p_{0,M}}{p_{0,S}} = \dfrac{r_{PS}}{r_{PM}}$, cu $r_{PS} = a_P$ și $r_{PM} = a_M(1 - e_M) - a_P$. Din legea a treia a lui Kepler, $\dfrac{a_M}{a_P} = \left(\dfrac{T_M}{T_P}\right)^{2/3}$, deci
$$p_{0,M} = \frac{p_{0,S}}{(1 - e_M)\left(\dfrac{T_M}{T_P}\right)^{2/3} - 1}.$$

Răspuns corect: **d**.

=== onaa-22-s2-g-08
O planetă sferică cu raza $R$, de curând descoperită, este acoperită uniform de apa unui ocean planetar. Se cunosc: densitatea apei, $\rho$, și constanta atracției gravitaționale, $K$.

Accelerația gravitațională la suprafața oceanului planetar, știind că valoarea ei rămâne practic aceeași și la adâncimi mici, $x \ll R$, este dată de expresia:

## Choices
- $g_0 = 2\pi\rho KR$
- $g_0 = \pi\rho KR$
- $g_0 = \pi\sqrt{2}\,\rho KR$
- $g_0 = \dfrac{3\pi}{2}\rho KR$

## Solution
Condiția ca accelerația gravitațională să fie constantă cu adâncimea înseamnă $g(r) = \dfrac{KM(r)}{r^2} = g_0$, deci masa conținută în raza $r$ crește ca $r^2$: $M(r) = \dfrac{g_0r^2}{K}$, iar densitatea la raza $r$ este $\rho(r) = \dfrac{1}{4\pi r^2}\dfrac{dM}{dr} = \dfrac{g_0}{2\pi Kr}$. La suprafață densitatea este cea a apei, $\rho(R) = \rho$, deci $g_0 = 2\pi\rho KR$.

Răspuns corect: **a**.
