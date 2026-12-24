---
id: onaa-12-s-p-04
title: Steaguri cu stele
contest: ONAA
year: 2012
round: Seniori
topics: [Magnitudes]
difficulty: 2
answer: a) $m_{UE} \approx -1{,}70^m$, $m_{SUA} \approx -2{,}25^m$; b) $m \approx -0{,}03^m$
numericParts: [{"label": {"en": "a) Magnitude for the European Union flag", "ro": "a) Magnitudinea pentru steagul Uniunii Europene"}, "value": -1.698, "unit": "mag", "toleranceAbs": 0.02}, {"label": {"en": "a) Magnitude for the United States flag", "ro": "a) Magnitudinea pentru steagul Statelor Unite"}, "value": -2.247, "unit": "mag", "toleranceAbs": 0.02}, {"label": {"en": "b) Magnitude for the flag of China", "ro": "b) Magnitudinea pentru steagul Chinei"}, "value": -0.034, "unit": "mag", "toleranceAbs": 0.015}]
---

## Problem

(2 puncte) a) (1 punct) Multe dintre țările sau organismele lumii au steaguri pe care se află obiecte cerești, în principal stele. Două exemple concrete sunt steagul Uniunii Europene și steagul Statelor Unite ale Americii.

![Steagul Statelor Unite și steagul Uniunii Europene](/problems/onaa-12-s-p-04-steaguri.png)

Presupunând că Europenii au ales ca simbol steaua Aldebaran ($m = 1^m$) iar Americanii steaua Polaris ($m = 2^m$), calculați magnitudinile aparente ale sistemelor ipotetice formate pe cer din stelele de pe steaguri, presupunând că ele sunt la aceeași distanță față de Pământ.

b) (1 punct) Determinați magnitudinea aparentă a sistemului pentru steagul Chinei, considerând că a fost aleasă o stea de magnitudine $m = 1^m$ și 4 stele de magnitudine $m = 2^m$, situate la aceeași distanță față de observator.

![Steagul Chinei](/problems/onaa-12-s-p-04-china.png)

## Solution

Din legea lui Pogson, $n$ stele identice de magnitudine $m_s$ formează un sistem de magnitudine $m_{sist}$ cu

$$n = 10^{0{,}4\,(m_s - m_{sist})} \quad\Rightarrow\quad m_{sist} = m_s - 2{,}5\lg n .$$

**a)** Steagul Uniunii Europene are $n = 12$ stele cu $m_s = 1^m$:
$m_{sist} = 1 - 2{,}5\lg 12 \approx -1{,}70^m$.

Steagul Statelor Unite are $n = 50$ de stele cu $m_s = 2^m$:
$m_{sist} = 2 - 2{,}5\lg 50 \approx -2{,}25^m$.

**b)** Fie $E_1$ fluxul stelei cu $m_1 = 1^m$ și $E_2$ cel al unei stele cu $m_2 = 2^m$, $E_2/E_1 = 10^{-0{,}4(m_2 - m_1)} = 10^{-0{,}4}$. Atunci

$$\frac{E_1 + 4E_2}{E_1} = 1 + 4\cdot 10^{-0{,}4} \approx 2{,}6 = 10^{0{,}4\,(1 - x)} \quad\Rightarrow\quad x = 1 - 2{,}5\lg 2{,}6 \approx -0{,}03^m .$$

*Notă:* baremul oficial rotunjește rezultatele de la a) la $-1{,}69^m$ și $-2{,}24^m$.
