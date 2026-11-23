---
id: ojaa-14-j-p-03
title: Magnitudinea sistemului binar
contest: OJAA
year: 2014
round: Juniori
topics: [Photometry]
difficulty: 2
answer: 3,64
---

## Problem

Două stele au magnitudinile aparente în vizibil (V) 4,00 și 5,00 și formează un sistem binar. Să se determine magnitudinea aparentă a sistemului binar.

## Solution

Raportul iluminărilor (fluxurilor luminoase) ale celor două stele este dat de relația lui Pogson:
$$ \log \frac{E_1}{E_2} = 0,4(m_{V2} - m_{V1}) = 0,4(5,00 - 4,00) = 0,4 $$
De aici, $E_1 / E_2 = 10^{0,4} \approx 2,512$, ceea ce înseamnă că $E_1 = 2,512 E_2$.
Fluxul total al sistemului este:
$$ E_{sistem} = E_1 + E_2 = 2,512 E_2 + 1 E_2 = 3,512 E_2 $$
Aplicând din nou formula lui Pogson pentru a găsi magnitudinea combinată în raport cu steaua 2:
$$ \log \frac{E_2}{E_{sistem}} = 0,4(m_{sistem} - m_{V2}) \implies \log\left(\frac{1}{3,512}\right) = 0,4(m_{sistem} - 5,00) $$
Efectuând calculul:
$$ m_{sistem} = 5,00 - \frac{\log(3,512)}{0,4} \approx 5,00 - 1,36 = 3,64 $$
Magnitudinea aparentă a sistemului binar este 3,64.

