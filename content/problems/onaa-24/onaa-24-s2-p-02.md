---
id: onaa-24-s2-p-02
title: Eclipse în sistem binar de stele
contest: ONAA
year: 2024
round: Seniori 2
topics: [Binaries and Variables, Magnitudes]
difficulty: 3
answer: a) $\Delta m \approx 0{,}42^m$; b) $\Delta m' \approx 0{,}1^m$
numericParts: [{"label": {"en": "a) Magnitude drop in the primary eclipse", "ro": "a) Scăderea în eclipsa principală"}, "value": 0.425, "unit": "mag", "toleranceAbs": 0.015}, {"label": {"en": "b) Magnitude drop in the secondary eclipse", "ro": "b) Scăderea în eclipsa secundară"}, "value": 0.098, "unit": "mag", "toleranceAbs": 0.006}]
---

## Problem

(7 puncte)

Se consideră un sistem binar de stele, dintre care una este albă iar cealaltă albastră. Steaua albă este cu $0{,}8^m$ mai strălucitoare decât steaua albastră, iar raza sa este de 2,8 ori mai mare. Determinați:

a) (3,5 puncte) Cu cât scade magnitudinea aparentă a sistemului în timpul eclipsei principale.

b) (3,5 puncte) Cu cât scade magnitudinea aparentă a sistemului în timpul eclipsei secundare.

Observație: Considerați că eclipsele sunt centrale.

## Solution

Fie $m_1$ magnitudinea stelei albe, $m_2$ a celei albastre, $m$ magnitudinea totală. Stelele sunt la aceeași distanță, deci fluxurile sunt proporționale cu luminozitățile.

**a)** Formula lui Pogson:
$$m_2 - m = 2{,}51\lg\frac{F_1 + F_2}{F_2} = 2{,}51\lg\left(\frac{L_1}{L_2} + 1\right), \qquad \frac{L_1}{L_2} = 10^{0{,}4(m_2 - m_1)} \approx 2{,}09.$$
Magnitudinea totală: $m = m_2 - 2{,}51\lg 3{,}09 = m_2 - 1{,}22$.

La eclipsa principală, steaua albastră este eclipsată și rămâne vizibilă doar steaua albă, deci magnitudinea sistemului devine $m_1 = m_2 - 0{,}8$. Variația este
$$\Delta m = m_1 - m = (m_2 - 0{,}8) - (m_2 - 1{,}22) = 0{,}42.$$

**b)** La eclipsa secundară, steaua albastră trece prin fața stelei albe și blochează o parte din lumina acesteia. Fracțiunea de lumină vizibilă de la steaua albă:
$$f = \frac{R_1^2 - R_2^2}{R_1^2} = 1 - \left(\frac{R_2}{R_1}\right)^2 = 1 - \frac{1}{2{,}8^2} \approx 0{,}87.$$
Magnitudinea totală în acest caz:
$$m_2 - m' = 2{,}51\lg\frac{0{,}87L_1 + L_2}{L_2} = 2{,}51\lg\left(0{,}87\frac{L_1}{L_2} + 1\right) \approx 1{,}12,$$
deci $m' = m_2 - 1{,}12$, iar
$$\Delta m' = m' - m = (m_2 - 1{,}12) - (m_2 - 1{,}22) = 0{,}1.$$

(Mărimile $\Delta m$ și $\Delta m'$ sunt variațiile de magnitudine în timpul eclipselor, calculate ca în barem.)
