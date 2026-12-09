---
id: ojaa-26-s-g-02
title: Magnitudinea unui sistem binar
contest: OJAA
year: 2026
round: Seniori
topics: [Photometry, Magnitudes]
difficulty: 2
answer: c
---

## Problem

Magnitudinile aparente a două stele ce formează un sistem binar, au componentele $m_1=2,3$ respectiv $m_2=3,7$. Ce magnitudine aparentă integrală sesizează cu ochiul liber un observator?
a) 1,643
b) 1,873
c) 2,036
d) 2,078

## Solution

Fluxul total primit de la sistemul binar este suma fluxurilor celor două componente: $F_{tot} = F_1 + F_2$.
Știm că $\frac{F_2}{F_1} = 10^{-0,4(m_2 - m_1)}$. Prin urmare, $F_{tot} = F_1 (1 + 10^{-0,4(m_2 - m_1)})$.
Magnitudinea aparentă integrală se calculează astfel:
$$ m_{tot} = m_1 - 2,5 \log_{10} \left(1 + 10^{-0,4(m_2 - m_1)}\right) $$
$$ m_{tot} = 2,3 - 2,5 \log_{10} \left(1 + 10^{-0,4(3,7 - 2,3)}\right) = 2,3 - 2,5 \log_{10} \left(1 + 10^{-0,56}\right) $$
$$ m_{tot} \approx 2,3 - 2,5 \log_{10}(1 + 0,2754) \approx 2,3 - 2,5 \log_{10}(1,2754) \approx 2,3 - 2,5(0,1056) \approx 2,036 $$
Răspuns corect: **c**.
