---
id: ojaa-22-s1-g-07
title: Perioada de revoluție a planetei X
contest: OJAA
year: 2022
round: Seniori 1
topics: [Photometry, Celestial Mechanics, Kepler's Laws]
difficulty: 3
answer: c
---

## Problem

Magnitudinea aparentă a Soarelui privit de pe planeta X este egală cu magnitudinea aparentă a Lunii, în faza de Lună Plină, privită de pe Pământ. Să se determine perioada de rotație a unei planete X pe o orbită circulară în jurul Soarelui. Se cunosc: magnitudinile aparente ale Lunii și respectiv a Soarelui privite de pe Pământ ($m_{L,P}=-12,7$; $m_{S,P}=-26,8$); perioada rotației Pământului în jurul Soarelui, $T_P=1$ an terestru.
a) $\approx 254$ ani
b) $\approx 876$ ani
c) $\approx 1700$ ani
d) $\approx 2450$ ani

## Solution

Din formula lui Pogson, diferența de magnitudine vizuală dintre Soarele văzut de pe Planeta X ($m_{S,X} = -12,7$) și Soarele văzut de pe Pământ ($m_{S,P} = -26,8$) este dată de raportul fluxurilor (care variază invers proporțional cu pătratul distanței):
$$ m_{S,X} - m_{S,P} = -2,5 \log_{10}\left(\frac{F_X}{F_P}\right) = -2,5 \log_{10}\left(\frac{d_P^2}{d_X^2}\right) = 5 \log_{10}\left(\frac{d_X}{d_P}\right) $$
Înlocuim datele (unde $d_P = 1$ UA):
$$ -12,7 - (-26,8) = 5 \log_{10}(d_X) \implies 14,1 = 5 \log_{10}(d_X) \implies \log_{10}(d_X) = 2,82 $$
Distanța planetei X de la Soare este:
$$ d_X = 10^{2,82} \approx 660,69\text{ UA} $$
Aplicăm legea a III-a a lui Kepler ($T^2 = a^3$ cu $T$ în ani și $a$ în UA):
$$ T_X = d_X^{3/2} = (660,69)^{1,5} \approx 1699,7\text{ ani} $$
Aproximativ 1700 ani. *(Notă: Barem-ul are rubrica 7 goală, însă calculul indică univoc răspunsul c).*
Răspuns corect: **c**.
