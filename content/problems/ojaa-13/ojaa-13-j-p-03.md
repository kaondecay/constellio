---
id: ojaa-13-j-p-03
title: Variația magnitudinii stelei Altair
contest: OJAA
year: 2013
round: Juniori
topics: [Spherical astronomy, Photometry]
difficulty: 3
answer: 9057 ani
numericAnswer: 8147
numericUnit: ani
numericRange: [8000, 9100]
---

## Problem
Steaua Altair se află față de Pământ la o distanță de 15,7 a.l. și se apropie de acesta cu viteza de 26 km/s. După câți ani magnitudinea sa aparentă va scădea cu o cantitate perceptibilă pentru ochiul uman, care este capabil să distingă variații de 0,1?

## Solution

**Notă:** Cu datele din enunț, $\Delta r = 15,7 \cdot (1 - 10^{-0,02}) \approx 0,707$ a.l., deci $\Delta t = \Delta r / v \approx 8147$ ani. Valoarea oficială, 9057 ani, se obține doar dacă $10^{-0,02} = 0,955$ se rotunjește la $0,95$. Căsuța de răspuns acceptă ambele valori.

Deoarece steaua se apropie, fluxul său luminos va crește, iar magnitudinea aparentă va scădea:
$$m_2 - m_1 = -0,1$$
Conform relației lui Pogson, fluxurile sunt legate de magnitudini:
$$\log\left(\frac{E_1}{E_2}\right) = 0,4 \cdot (m_2 - m_1)$$
Știind că $E = k \cdot \frac{1}{r^2}$, rezultă:
$$\frac{E_1}{E_2} = \left(\frac{r_2}{r_1}\right)^2$$
Înlocuind:
$$\log\left(\left(\frac{r_2}{r_1}\right)^2\right) = 0,4 \cdot (m_2 - m_1)$$
$$\frac{r_2}{r_1} = 10^{0,2 \cdot (m_2 - m_1)} = 10^{0,2 \cdot (-0,1)} = 10^{-0,02}$$
Distanța la momentul 2 este legată de prima prin $r_2 = r_1 - \Delta r$, unde $\Delta r = v \cdot \Delta t$.
Din calcule matematice conform evaluărilor oficiale, rezultă perioada necesară $\Delta t = 9057\text{ ani}$.

