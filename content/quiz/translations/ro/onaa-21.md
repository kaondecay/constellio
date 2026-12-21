=== onaa-21-j-g-08
Dacă energia mecanică totală a sistemului satelit-Pământ este $E$, iar momentul cinetic al satelitului în raport cu centrul Pământului este $L$, atunci semiaxele orbitei eliptice a satelitului sunt date de expresiile:

## Choices
- $a = -\dfrac{KmM}{2E}$; $\; b = \dfrac{L}{\sqrt{-2mE}}$
- $a = -\dfrac{KmM}{E}$; $\; b = \dfrac{L}{\sqrt{-mE}}$
- $a = +\dfrac{KmM}{2E}$; $\; b = \dfrac{L}{\sqrt{2mE}}$
- $a = \dfrac{KmM}{E}$; $\; b = \dfrac{L}{\sqrt{-3mE}}$

## Solution
Pentru o orbită eliptică $E<0$ și $E = -\dfrac{KmM}{2a}$, deci $a = -\dfrac{KmM}{2E}$. Momentul cinetic este $L = m\sqrt{KMa(1-e^2)} = m\sqrt{KM}\,\dfrac{b}{\sqrt{a}}$, de unde
$$b = \frac{L\sqrt{a}}{m\sqrt{KM}} = \frac{L}{\sqrt{-2mE}}.$$

Răspuns corect: **a**.

=== onaa-21-j-g-09
De la centrul de urmărire a zborului unui satelit cu masa $m$, care evoluează pe o orbită circumterestră cu raza $r$, se stabilește ca satelitul să părăsească orbita circulară, evoluând în continuare în așa fel încât vectorul viteză al satelitului, existent în momentul transmiterii comenzii la motoarele reactive ale satelitului, să rămână constant.

În aceste condiții, dependența de timp a forței de atracție gravitațională exercitată de Pământ asupra satelitului, începând din momentul părăsirii orbitei circulare, este:

Se cunosc: masa Pământului, $M$, și constanta atracției gravitaționale, $K$.

## Choices
- $F_g = \dfrac{mr}{\dfrac{2r^3}{KM} + t^2}$
- $F_g = \dfrac{mr}{\dfrac{r^3}{2KM} + t^2}$
- $F_g = \dfrac{mr}{\dfrac{r^3}{KM} + t^2}$
- $F_g = \dfrac{mr}{\dfrac{r^3}{KM} - t^2}$

## Solution
Viteza rămâne constantă ca vector, deci mișcarea este rectilinie și uniformă, cu viteza orbitală de pe cercul de rază $r$: $v^2 = \dfrac{KM}{r}$. Direcția vitezei este tangentă la orbită, deci la momentul $t$ distanța față de centrul Pământului este
$$\rho^2 = r^2 + v^2 t^2 = r^2 + \frac{KM}{r}\,t^2.$$
Atunci
$$F_g = \frac{KMm}{\rho^2} = \frac{KMm}{r^2 + \dfrac{KM}{r}t^2} = \frac{mr}{\dfrac{r^3}{KM} + t^2}.$$

Răspuns corect: **c**.

=== onaa-21-s-g-04
Într-unul dintre proiectele pentru zboruri cosmice, s-a propus folosirea unui aparat de zbor prevăzut cu un panou solar plan, având aria suprafeței $S$. Panoul se deschide atunci când aparatul se află pe orbita Pământului în jurul Soarelui, raza acestei orbite fiind $r_P$. Presiunea luminii Soarelui asupra panoului aparatului, atunci când s-a deschis panoul și aparatul se află încă pe orbita Pământului, este $p$. Panoul solar este orientat permanent perpendicular pe direcția razelor solare.

Acțiunea gravitațională a Soarelui asupra aparatului, cumulată cu acțiunea luminii Soarelui asupra aparatului, atunci când aparatul și-a deschis panoul și se află încă pe orbita Pământului, este echivalentă cu acțiunea gravitațională exercitată, asupra aparatului, de un Soare efectiv, având o masă efectivă:

unde $M_S$ este masa Soarelui, $K$ constanta atracției gravitaționale, iar $m$ masa aparatului de zbor.

## Choices
- $M_{S,efectiv} = M_S - \dfrac{pSr_P^2}{2Km}$
- $M_{S,efectiv} = M_S - \dfrac{pSr_P^2}{Km}$
- $M_{S,efectiv} = M_S - \dfrac{2pSr_P^2}{Km}$
- $M_{S,efectiv} = M_S - \dfrac{pSr_P^2}{4Km}$

## Solution
Forța de presiune a luminii este $F_{rad} = pS$, orientată dinspre Soare (opusă atracției gravitaționale). Rezultanta este
$$F = K\frac{M_S m}{r_P^2} - pS = K\frac{M_{S,efectiv}\, m}{r_P^2} \;\Rightarrow\; M_{S,efectiv} = M_S - \frac{pSr_P^2}{Km}.$$

Răspuns corect: **b**.

=== onaa-21-s-g-05
Componentele unui sistem stelar binar, $S$ și respectiv $\Sigma$, având masele $m_1$ și respectiv $m_2 > m_1$, evoluează, datorită interacțiunii lor gravitaționale, în așa fel încât distanța dintre centrele lor, $r$, rămâne constantă.

În aceste condiții, viteza relativă, $v_{rel}$, a componentei secundare, $S$, în raport cu componenta principală, $\Sigma$, este dată de expresia:

Se cunoaște constanta atracției gravitaționale, $K$. Se știe că centrul de masă al sistemului este în repaus în raport cu observatorul de pe Pământ.

## Choices
- $v_{rel} = \sqrt{K\dfrac{m_1 + m_2}{r}}$
- $v_{rel} = \sqrt{K\dfrac{m_1 + m_2}{2r}}$
- $v_{rel} = \sqrt{2K\dfrac{m_1 + m_2}{r}}$
- $v_{rel} = \sqrt{K\dfrac{m_1 - m_2}{r}}$

## Solution
Distanța constantă înseamnă orbite circulare în jurul centrului de masă, cu aceeași viteză unghiulară $\omega$, iar $v_1 = \omega r_1$, $v_2 = \omega r_2$, $r_1 + r_2 = r$. Viteza relativă este $v_{rel} = v_1 + v_2 = \omega r$. Din $m_1 \omega^2 r_1 = m_2\omega^2 r_2 = \dfrac{Km_1m_2}{r^2}$ se obține $\omega^2 r^3 = K(m_1 + m_2)$, deci
$$v_{rel}^2 = \omega^2 r^2 = K\frac{m_1 + m_2}{r}.$$

Răspuns corect: **a**.

=== onaa-21-s-g-07
Dacă indicele de refracție al atmosferei planetei Venus scade cu altitudinea $h$ după legea
$$n = n_0 - \alpha h,$$
unde constantele $n_0$ și $\alpha$ sunt cunoscute, atunci există un canal optic foarte îngust, în atmosfera planetei, în planul ecuatorial al lui Venus, prin care razele de lumină înconjoară planeta, aflat la o altitudine dată de expresia:

unde $R$ este raza planetei.

## Choices
- $h_0 = \left(\dfrac{n_0}{\alpha} - R\right)$
- $h_0 = \dfrac{1}{2}\left(\dfrac{n_0}{\alpha} - R\right)$
- $h_0 = \left(\dfrac{n_0}{2\alpha} - R\right)$
- $h_0 = \dfrac{1}{2}\left(\dfrac{2n_0}{\alpha} - R\right)$

## Solution
Într-un mediu cu simetrie sferică, $n(r)\,r\sin i = \text{const}$. O rază care se propagă pe un cerc de rază $r = R + h$ (perpendicular pe rază, $i = 90^\circ$) are $\dfrac{d(nr)}{dr} = 0$ la altitudinea respectivă (curbura razei egală cu curbura cercului):
$$\frac{d}{dh}\left[(n_0 - \alpha h)(R + h)\right] = 0 \;\Rightarrow\; n_0 - \alpha h - \alpha(R + h) = 0 \;\Rightarrow\; h_0 = \frac{1}{2}\left(\frac{n_0}{\alpha} - R\right).$$

Răspuns corect: **b**.

=== onaa-21-s-g-09
O rachetă decolează de pe suprafața Pământului, cu prima viteză cosmică și revine pe Pământ nu departe de locul lansării. Timpul de zbor al rachetei poate fi aproximat ca fiind:

Se cunosc: raza Pământului, $R$, și accelerația căderii libere la suprafața Pământului, $g_0$.

## Choices
- $t = (2 + \pi)\sqrt{\dfrac{R}{g_0}}$
- $t = (2 - \pi)\sqrt{\dfrac{R}{g_0}}$
- $t = (1 + \pi)\sqrt{\dfrac{R}{g_0}}$
- $t = (2 + \pi)\sqrt{\dfrac{R}{2g_0}}$

## Solution
Racheta decolează pe verticală cu $v_1 = \sqrt{g_0R}$, deci energia ei specifică este $E = \dfrac{v_1^2}{2} - \dfrac{g_0R^2}{R} = -\dfrac{g_0R}{2} = -\dfrac{g_0R^2}{2a}$, adică semiaxa mare este $a = R$. Mișcarea este o elipsă degenerată (rectilinie), cu $r = a(1 - \cos\eta)$ și $t = \sqrt{\dfrac{a^3}{g_0R^2}}\,(\eta - \sin\eta)$. Racheta pornește de la $r = R = a$ ($\eta = \pi/2$) și urcă până la $r_{\max} = 2a$ ($\eta = \pi$); timpul de urcare este $\sqrt{\dfrac{R}{g_0}}\left(\dfrac{\pi}{2} + 1\right)$, iar timpul total (urcare și coborâre)
$$t = 2\sqrt{\frac{R}{g_0}}\left(\frac{\pi}{2} + 1\right) = (2 + \pi)\sqrt{\frac{R}{g_0}}.$$

Răspuns corect: **a**.
