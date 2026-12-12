---
id: onaa-17-s-p-02
title: Nava relativistă într-un nor de praf
contest: ONAA
year: 2017
round: Seniori
topics: [Radiation]
difficulty: 5
answer: 1) $\Delta M_0/\Delta t = \gamma\sigma$; 2) $F = \gamma^2\sigma v$; 3) $E_{supl} = (\gamma^2-1)\sigma c^2$ pe unitatea de timp; 4) $\sigma' = \sigma/\gamma$
---

## Problem

(10 puncte)

O navă călătorește cu viteza constantă $\vec v$ comparabilă cu viteza luminii, măsurată în raport cu o stea fixă suficient de depărtată pentru ca influența gravitațională să fie neglijabilă – sistem de referință fix SR0. Nava are simetrie cilindrică, diametrul ei fiind neglijabil cu lungimea ei ($\vec v$ este orientată pe direcția axei de simetrie a navei). Nava intră într-un nor de praf cosmic rarefiat ale cărui particule considerate identice sunt în repaus față de stea. Particulele de praf aderă la peretele navei (doar pe suprafața laterală). Rata cu care se lipește praful de navă este $\sigma = \dfrac{\Delta m}{\Delta t}$: într-un interval de timp foarte mic măsurat în SR0, se depune masa $\Delta m$. Masa de repaus a navei este $M_0$.

Presupunând că imediat după intervalul $\Delta t$ impulsul nerelativist total al sistemului se conservă, calculați:

1. Variația masei de repaus a navei în intervalul de timp $\Delta t$.
2. Calculează în sistemul de referință SR0 forța pe care ar trebui să o dezvolte sistemul de propulsie a navei pentru ca nava să își păstreze viteza constantă. Se va considera că propulsia navei este asigurată prin captarea energiei provenite de la stea (nu se consumă combustibil aflat la bordul navei). Se vor folosi următoarele aproximații: $\dfrac{\sigma^2\Delta t^2}{M_0^2} \ll 1$ și $(1+a)^{1/2} \approx 1 + \dfrac12 a$, pentru $a \ll 1$.
3. Care va fi energia suplimentară în unitatea de timp pe care va trebui să o asigure sistemul de propulsie pentru a menține constantă viteza navei. De unde provine această energie știind că sistemul de propulsie este sub forma „velelor solare”.
4. Calculează viteza cu care nisipul se lipește de navă, în raport cu sistemul de referință legat de navă.

## Solution

Notăm $\gamma = \left(1 - v^2/c^2\right)^{-1/2}$. Energia navei este $E_N = \gamma M_0 c^2$. Praful, în repaus în SR0, are energia $E_1 = \sigma\Delta t\,c^2$, deci energia totală a sistemului este $E_t = c^2(\gamma M_0 + \sigma\Delta t)$, iar impulsul total este $p_t = \gamma M_0 v$.

**1.** După depunerea prafului, impulsul este (aproximativ) același, iar noua masă de repaus $M_0'$ se obține din $E_{t1}^2 = (M_0'c^2)^2 + p^2c^2$:

$$(M_0')^2 c^4 = (\gamma M_0c^2 + \sigma\Delta t\,c^2)^2 - \gamma^2M_0^2v^2c^2 \;\Rightarrow\; M_0'^2 = M_0^2 + 2\gamma M_0\sigma\Delta t + \sigma^2\Delta t^2.$$

Neglijând termenul pătratic în $\Delta t$ și folosind aproximația dată:

$$M_0' = M_0\left(1 + \frac{\gamma\sigma\Delta t}{M_0}\right) \;\Rightarrow\; \frac{M_0' - M_0}{\Delta t} = \gamma\sigma.$$

**2.** Variația impulsului navei în unitatea de timp este forța necesară menținerii vitezei constante:

$$F = \gamma\,\frac{M_0'-M_0}{\Delta t}\,v = \gamma^2\sigma v.$$

**3.** Energia suplimentară pe care o asigură propulsia în unitatea de timp este diferența dintre creșterea energiei totale și energia adusă de praf:

$$\Delta E_t = \gamma^2\sigma c^2,\qquad E_{praf} = \sigma c^2,\qquad E_{supl} = (\gamma^2 - 1)\,\sigma c^2.$$

Această energie este asigurată prin creșterea suprafeței velelor care captează fotonii proveniți de la stea.

**4.** În raport cu nava (în repaus), nisipul are viteza $-\vec v$. Intervalul de timp se „dilată”: $\Delta t' = \gamma\Delta t$, deci rata de depunere măsurată de navă este

$$\sigma' = \frac{\Delta m}{\Delta t'} = \frac{\sigma}{\gamma},$$

iar variația impulsului prafului este $\gamma\sigma' = \sigma$.
