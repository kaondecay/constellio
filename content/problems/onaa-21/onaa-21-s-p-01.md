---
id: onaa-21-s-p-01
title: Echivalențe gravitaționale
contest: ONAA
year: 2021
round: Seniori
topics: [Binaries and Variables, Celestial mechanics]
difficulty: 5
answer: a) $m + M = \dfrac{4\pi^2(a_1 + a_2)^3}{KT^2}$; b) echivalența cu mișcarea corpului de masă redusă $\mu = \dfrac{m_1m_2}{m_1 + m_2}$ în jurul masei $M = m_1 + m_2$; c) $e_1 = e_2 = e$; d) $L = \mu\sqrt{KMa(1 - e^2)}$
---

## Problem

(20 puncte)

**A.** În desenul din figura 1 sunt reprezentate cele două componente, $S$ și $\Sigma$, ale unui sistem stelar dublu, la un anumit moment, evoluând pe orbite eliptice în jurul centrului lor de masă, $CM$, în mișcări neuniforme, sub acțiunea forțelor de atracție gravitațională.

![Fig. 1: orbitele eliptice E1 și E2 ale componentelor S și Sigma în jurul centrului de masă CM, cu vectorii de poziție r1, r2 și vitezele v1, v2](/problems/onaa-21-s-p-01-fig1.png)

a) Să se demonstreze echivalența mișcării elementelor sistemului dat cu mișcările elementelor sistemului reprezentat în desenul din figura 2 și să se determine masa sistemului, $m + M$, cunoscând: constanta atracției gravitaționale, $K$; perioada rotației elementelor sistemului în raport cu $CM$; semiaxele mari ale celor două orbite eliptice, $a_1$ și $a_2$.

![Fig. 2: componentele S și Sigma pe orbite circulare concentrice C1 și C2 în jurul centrului de masă CM, cu semiaxele a1, a2 și distanța a între ele](/problems/onaa-21-s-p-01-fig2.png)

**B.** Mișcările celor două componente, $\sigma_1$ și respectiv $\sigma_2$, ale unui sistem stelar binar, ale căror mase sunt $m_1$ și respectiv $m_2 > m_1$, în raport cu centrul lor de masă, $CM$, sunt cercurile concentrice reprezentate în desenul din figura 3, unde $CM$ este în repaus în raport cu observatorul de pe Pământ.

b) Să se demonstreze echivalența acestui sistem cu sistemul reprezentat în desenul din figura 4, unde corpul $S$, a cărui masă este $\mu = \dfrac{m_1m_2}{m_1 + m_2}$, denumită masă redusă a sistemului stelar dat, se deplasează în jurul unui corp, $\Sigma$, cu masa $M = m_1 + m_2$, reprezentând masa totală a sistemului stelar binar dat, distanța dintre cele două corpuri fiind aceeași cu distanța dintre componentele sistemului stelar binar dat.

![Fig. 3: cele două componente sigma1(m1) și sigma2(m2) pe orbite circulare concentrice în jurul centrului de masă, cu razele r1, r2, distanța r, forțele F și –F, vitezele v1, v2 și viteza relativă v12](/problems/onaa-21-s-p-01-fig3.png)

![Fig. 4: corpul S de masă redusă mu pe orbită în jurul corpului Sigma de masă M = m1 + m2, la distanța r = r1 + r2](/problems/onaa-21-s-p-01-fig4.png)

c) Admițând echivalența celor două sisteme și în variantele reprezentate în desenele din figurile 5 și 6, atunci când componentele $\sigma_1$ și $\sigma_2$ se deplasează pe traiectorii eliptice în jurul $CM$ comun, iar corpul $S$ se deplasează pe o elipsă în jurul corpului $\Sigma$, să se demonstreze că excentricitățile celor două elipse, descrise în jurul $CM$ comun, sunt identice.

![Fig. 5: componentele sigma1(m1) și sigma2(m2) pe elipsele E1 și E2 cu semiaxele mari a1 și a2, în jurul centrului de masă comun](/problems/onaa-21-s-p-01-fig5.png)

![Fig. 6: corpul S de masă mu pe elipsa cu focarul F în corpul Sigma de masă M = m1 + m2, la distanța r = r1 + r2](/problems/onaa-21-s-p-01-fig6.png)

Se cunosc detaliile, referitoare la mișcarea unui corp ceresc, $C_1$, în jurul altui corp ceresc, $C_2$, prezentate în desenul din figura 7.

![Fig. 7: corpul C1 de masă m1 pe elipsa cu focarul în C2 (m2 > m1), cu semiaxa mare a, parametrul p = a(1 – e²) și r = p / (1 + e cos theta)](/problems/onaa-21-s-p-01-fig7.png)

d) În baza echivalenței acceptate, să se demonstreze că momentul cinetic total al sistemului stelar binar este dat de expresia: $L = \mu\cdot\sqrt{KMa(1 - e^2)}$.

## Solution

**a)** Fie $\vec r_1$ și $\vec r_2$ vectorii de poziție ai celor două corpuri față de $CM$. Prin definiția centrului de masă, $m_1\vec r_1 + m_2\vec r_2 = 0$, deci cele două corpuri sunt mereu pe aceeași dreaptă prin $CM$, de o parte și de alta a lui, la distanțele $r_1 = \dfrac{m_2}{m_1 + m_2}r$ și $r_2 = \dfrac{m_1}{m_1 + m_2}r$, unde $r = r_1 + r_2$ este distanța dintre ele. Ecuațiile de mișcare ale celor două corpuri
$$m_1\ddot{\vec r}_1 = -K\frac{m_1m_2}{r^2}\hat r, \qquad m_2\ddot{\vec r}_2 = +K\frac{m_1m_2}{r^2}\hat r$$
dau, pentru vectorul relativ $\vec r = \vec r_1 - \vec r_2$, ecuația $\ddot{\vec r} = -K\dfrac{m_1 + m_2}{r^2}\hat r$. Aceasta este ecuația mișcării unui corp într-un câmp gravitațional creat de o masă $m_1 + m_2$ aflată într-un focar: orbita relativă este o elipsă cu semiaxa mare $a = a_1 + a_2$, iar în sistemul din figura 2 (orbite circulare concentrice, pentru cazul $e = 0$) mișcările componentelor sunt echivalente. Din legea a treia a lui Kepler,
$$T^2 = \frac{4\pi^2 (a_1 + a_2)^3}{K(m + M)} \;\Rightarrow\; m + M = \frac{4\pi^2 (a_1 + a_2)^3}{KT^2}.$$

**b)** Cele două componente se rotesc pe cercuri concentrice cu aceeași viteză unghiulară $\omega$ (fig. 3): $m_1\omega^2 r_1 = m_2\omega^2 r_2 = F = K\dfrac{m_1m_2}{r^2}$. Vitezele sunt $v_1 = \omega r_1$ și $v_2 = \omega r_2$, iar viteza relativă $v_{12} = v_1 + v_2 = \omega r$. Din $\omega^2 r_1 = \dfrac{Km_2}{r^2}$ și $\omega^2 r_2 = \dfrac{Km_1}{r^2}$, adunând, se obține $\omega^2 r = \dfrac{K(m_1 + m_2)}{r^2}$, adică
$$\mu\,\omega^2 r = \frac{m_1m_2}{m_1 + m_2}\cdot\frac{K(m_1+m_2)}{r^2} = K\frac{m_1m_2}{r^2} = F.$$
Aceasta este exact ecuația de mișcare circulară (cu aceeași viteză unghiulară $\omega$ și cu aceeași rază $r$) a unui corp de masă $\mu$ atras de un corp fix $\Sigma$ de masă $M = m_1 + m_2$ cu forța $F_0 = K\dfrac{\mu M}{r^2} = F$ (fig. 4). Deci cele două sisteme sunt echivalente.

**c)** Pentru orbite eliptice, ecuația de mișcare relativă (de la punctul a) este în continuare echivalentă cu mișcarea corpului $S$ de masă $\mu$ pe elipsa din figura 6, cu focarul în $\Sigma$ și $r(\theta) = \dfrac{p}{1 + e\cos\theta}$. Din $r_1 = \dfrac{m_2}{m_1 + m_2}r$ și $r_2 = \dfrac{m_1}{m_1 + m_2}r$ rezultă
$$r_1(\theta) = \frac{m_2}{m_1 + m_2}\cdot\frac{p}{1 + e\cos\theta}, \qquad r_2(\theta) = \frac{m_1}{m_1 + m_2}\cdot\frac{p}{1 + e\cos\theta}.$$
Deci traiectoriile celor două componente în jurul $CM$ sunt elipse cu același unghi polar $\theta$ și cu parametrii $p_1 = \dfrac{m_2}{m_1+m_2}p$, $p_2 = \dfrac{m_1}{m_1+m_2}p$, dar cu **aceeași excentricitate** $e$ (numărul $e$ din numitor este același); semiaxele mari sunt $a_1 = \dfrac{m_2}{m_1+m_2}a$ și $a_2 = \dfrac{m_1}{m_1+m_2}a$, cu $a = a_1 + a_2$. Prin urmare $e_1 = e_2 = e$.

**d)** Momentul cinetic total al sistemului în raport cu $CM$ este
$$L = m_1 r_1^2\dot\theta + m_2 r_2^2\dot\theta = \left[m_1\frac{m_2^2}{(m_1+m_2)^2} + m_2\frac{m_1^2}{(m_1+m_2)^2}\right]r^2\dot\theta = \frac{m_1m_2}{m_1 + m_2}\,r^2\dot\theta = \mu r^2\dot\theta .$$
Din legea ariilor, pentru mișcarea keplerienă în câmpul masei $M$: $r^2\dot\theta = \sqrt{KMp} = \sqrt{KMa(1 - e^2)}$. Deci
$$L = \mu\cdot\sqrt{KMa(1 - e^2)}.$$
