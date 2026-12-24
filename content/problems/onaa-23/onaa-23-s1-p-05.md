---
id: onaa-23-s1-p-05
title: Asteroidul 2023 DZ2
contest: ONAA
year: 2023
round: Seniori 1
topics: [Optics and Detectors, Magnitudes, Instruments]
difficulty: 5
answer: a) $m_{ast} \approx 10{,}6^m$; b) $\approx 1$ pixel (disc Airy), $\approx 2\times 2$ pixeli cu seeing-ul de $2''$; c) $0{,}928''$/pixel, $\Delta t \approx 650$ s (baremul: $63{,}1$ s), $v_t \approx 5{,}59$ km/s; d) $S/N \approx 9{,}7$, $\Delta m \approx 0{,}11^m$ (baremul: $6{,}4$; $0{,}16^m$); e) $\approx 82$ s (baremul: $36$ s)
numericParts: [{"label": {"en": "a) Apparent magnitude, with extinction", "ro": "a) Magnitudinea aparentă, cu extincție"}, "value": 10.6, "unit": "mag", "toleranceAbs": 0.08}, {"label": {"en": "b) Diameter of the image on the sensor, seeing included", "ro": "b) Diametrul imaginii pe senzor, cu tot cu seeing"}, "value": 2.15, "unit": "pixeli", "range": [1.9, 2.5]}, {"label": {"en": "c) Longest time on the sensor", "ro": "c) Durata maximă pe senzor"}, "value": 650, "unit": "s", "tolerance": 0.02}, {"label": {"en": "c) Tangential speed", "ro": "c) Viteza tangențială"}, "value": 5.59, "unit": "km/s", "tolerance": 0.02}, {"label": {"en": "d) S/N, for an image on 4 pixels", "ro": "d) S/N, pentru o imagine pe 4 pixeli"}, "value": 9.69, "range": [9.2, 10.2]}, {"label": {"en": "d) Magnitude error, for an image on 4 pixels", "ro": "d) Eroarea magnitudinii, pentru o imagine pe 4 pixeli"}, "value": 0.107, "unit": "mag", "range": [0.1, 0.118]}, {"label": {"en": "e) Exposure time that halves the error", "ro": "e) Timpul de expunere care înjumătățește eroarea"}, "value": 82, "unit": "s", "range": [76, 86]}]
---

## Problem

(8 puncte)

În data de 27 februarie 2023, un grup de astronomi români au descoperit un mic asteroid (numit 2023 DZ2), pe baza observațiilor făcute cu telescopul Isaac Newton, cu apertura de 2,54 m, din insulele Canare. Astronomii au folosit o camera CCD performantă și algoritmi de căutare avansați. Micul asteroid a devenit repede vedetă, deoarece traiectoria preliminară indica că este posibil ca acesta să lovească Pământul. După o lună de observații, a devenit clar că asteroidul nu va lovi Pământul, dar va trece foarte aproape de Pământ, la o distanță care poate fi aproximată ca fiind mijlocul distanței dintre Pământ și Lună. Acum se știe, că asteroidul cu un diametru de aproximativ 50 m este un asteroid de tip NEA (Near Earth Asteroid).

Asteroidul 2023 DZ2 a fost urmărit de zeci de observatori din toată lumea, printre aceștia fiind și câțiva observatori amatori din România. Unul dintre acești observatori amatori a folosit un telescop de tip Newton cu urmărire automată, echipat cu cameră CCD de tip monocrom cu răcire. Distanța focală a tubului optic este de 1200 mm iar diametrul oglinzii principale de 254 mm. Camera CCD **pe 16 biți** utilizată are o rezoluție de 3354 x 2529 pixeli, cu dimensiunea pixelului de 5,4 μm x 5,4 μm. Pixelul se saturează la un număr maxim de 26000 de electroni (e⁻) (Full Well Capacity). Zgomotul de citire este de 7 e⁻ iar curentul de întuneric este de 0,1 e⁻/s, la o temperatură de −10 °C (la această temperatură a fost setat dispozitivul de răcire). În fața senzorului s-a folosit un filtru, care are maximul de transmisie la λ=500 nm. Seeingul atmosferic la momentul observației este de 2″. Să se afle:

a) (2 puncte) Magnitudinea aparentă a asteroidului la opoziție dacă se cunosc: albedoul asteroidului $A_{ast} = A_{Lună}$, semiaxa mare a orbitei Lunii $a_L = 384\,400$ km, magnitudinea aparentă a Lunii la faza de Lună Plină $m_L = -12{,}70$, raza Lunii $R_L = 1738$ km, înălțimea asteroidului la momentul observației $h = 30^\circ$, extinctia la Zenit fiind de 0,30 magnitudini;

b) (1,5 puncte) Dimensiunea aproximativa a imaginii axteroidului pe senzor, exprimată în pixeli și să se explice de ce pe imagini stelele au dimensiuni diferite;

c) (2 puncte) Durata maximă în care imaginea asteroidului se poate afla pe senzorul CCD și viteza tangențială a asteroidului la momentul observației, dacă asteroidul a fost observat la opoziție, viteza unghiulară a acestuia fiind de 360 ″/minut și poate fi considerată constantă pe durata observațiilor. Montura telescopului este setată astfel ca să mențină stelele fixe pe imagine;

d) (2 puncte) Raportul semnal/zgomot al imaginii asteroidului și eroarea absolută de măsurare a magnitudinii asteroidului, dacă **tot** semnalul util pe imagine, care provine numai de la asteroid, este de 2000 ADU (Analog Digital Unit). Semnalul mediu, care provine de la fondul cerului, este 3600 ADU/pixel, iar timpul de expunere a fost de 20 s, montura fiind acum setată ca să mențină fix asteroidul.

e) (0,5 puncte) Pentru ce valoare a timpului de expunere, eroarea absolută de măsurare a magnitudinii aparente a asteroidului poate fi micșorată de două ori față de valoarea găsită anterior?

Se cunoaște: $\dfrac{S}{N} = \dfrac{N_{ADU}\cdot g}{\sqrt{N_{ADU}\cdot g + n_{pix}\left(N_{ADU\,cer}\cdot g + N_{ADU\,dark}\cdot g + R^2\right)}}$ – ecuația CCD-ului, unde

$n_{pix}\cdot N_{ADU}\cdot g$ este semnalul util de la sursă (asteroid) exprimat în electroni; $g$ – câștigul camerei CCD; $n_{pix}$ – numărul de pixeli pe care se formează imaginea; $n_{pix}\cdot N_{ADU\,cer}\cdot g$ este semnalul care provine de la cer, exprimat în electroni; $n_{pix}\cdot N_{ADU\,dark}\cdot g$ este semnalul datorat curentului de întuneric, exprimat în electroni; $R$ – zgomotul de citire al camerei.

## Solution

**a)** Asteroidul (diametru 50 m, $R_{ast} = 25$ m) la opoziție se află la jumătatea distanței Pământ–Lună, $a_L/2$, iluminat la distanța $a_L$ de Soare (aproximativ). Raportul fluxurilor Lună/asteroid, la același albedo:
$$\frac{E_{Lună}}{E_{ast}} = \frac{\dfrac{I\pi R_L^2A_L}{a_L^2}}{\dfrac{I\pi R_{ast}^2}{(a_L/2)^2}A_{ast}} = \frac14\left(\frac{R_L}{R_{ast}}\right)^2,$$
$$m_L - m_{ast} = -2{,}5\lg\frac{E_{Lună}}{E_{ast}} \Rightarrow m_{ast} = 10{,}0.$$
Corecția de extincție: $\cos z = 1/X$, cu $z = 60^\circ$ se obține masa atmosferei $X = 2$, deci $\Delta m = 0{,}3\cdot 2 = 0{,}6$ și magnitudinea asteroidului corectată de extincție este $m = 10{,}6$.

**b)** Dimensiunea imaginii este dată de diametrul discului Airy:
$$\theta_{Airy} = \frac{2{,}44\,\lambda}{D} \approx 4{,}8\cdot 10^{-6}\ \text{rad} \approx 1''$$
(baremul scrie $1{,}1''$), care pe senzor corespunde unei distanțe $x = f\theta_{Airy} = 5{,}77\ \mu\text{m} \cong 1$ pixel. Seeingul atmosferic de $2''$ întinde imaginea asteroidului, micșorând raportul S/N: imaginea va avea dimensiunea $2\times 2$ pixeli, adică se va forma practic pe 4 pixeli.

Stelele ar trebui, teoretic, să aibă toate aceeași dimensiune pe senzorul CCD, dată de diametrul discului Airy. În realitate, la stelele mai puțin luminoase vom vedea doar partea centrală a primului maxim de difracție, din cauza sensibilității senzorului și/sau din cauza semnalului care vine de la cer, astfel că imaginea va apărea mai mică față de discul Airy.

**c)** Scara pixelului: $P = \dfrac{206265\cdot\mu(\mu\text{m})}{1000\cdot f(\text{mm})} = 0{,}928''/\text{pixel}$. Deoarece CCD-ul are $3354\times 2529$ pixeli, câmpul telescopului este $0{,}865^\circ \times 0{,}652^\circ$ (baremul scrie $0{,}598^\circ$ pentru latura mică) cu o diagonală $d \approx 1{,}08^\circ \approx 3900''$. Imaginea asteroidului se deplasează pe diagonala senzorului, cu viteza unghiulară $\omega = 360''/\text{min}$, deci
$$\Delta t = \frac{d}{\omega} \approx \frac{3900''}{360''/\text{min}} \approx 10{,}8\ \text{min} \approx 650\ \text{s}.$$
**Notă:** Baremul, cu $d = 3786''$, scrie $63{,}1$ s; împărțirea corectă este $\approx 631$ s, iar cu diagonala corectă rezultă $\approx 650$ s.

Viteza tangențială: $v_t = \omega_{ast}\cdot\dfrac{a_L}{2} = 5{,}59$ km/s.

**d)** Câștigul camerei: $g = \dfrac{FWC}{2^{16}} = \dfrac{26000\ e^-}{65536} = 0{,}397\ e^-/\text{ADU}$. Imaginea se formează pe $n_{pix} = 4$. Curentul de întuneric: $N_{ADU\,dark}\cdot g = 0{,}1\cdot 20 = 2\ e^-/\text{pixel}$ pentru 20 s. Înlocuind în ecuația CCD ($N_{ADU} = 2000$, $N_{ADU\,cer} = 3600$, $R = 7\ e^-$): numitorul este $\sqrt{794 + 4(1429 + 2 + 49)} \approx 82$ și
$$\frac{S}{N} \approx 9{,}7, \qquad \Delta m = 2{,}5\lg\left(1 + \frac{N}{S}\right) \approx 0{,}11.$$
**Notă:** Baremul obține $S/N = 6{,}4$ și $\Delta m = 0{,}16$, ceea ce corespunde unei imagini pe aproximativ 10 pixeli, nu pe 4 cum scrie baremul. De aici diferă și timpul de la e): $36$ s în barem, $\approx 82$ s recalculat.

**e)** Eroarea trebuie înjumătățită, $\Delta m' = \Delta m/2$, de unde din $\Delta m = 2{,}5\lg(1 + N/S)$ se află $(S/N)'$ (baremul: $\Delta m' = 0{,}08$, $(S/N)' = 13{,}07$, pornind de la $S/N = 6{,}4$). Zgomotul de citire nu depinde de timp, celelalte semnale fiind direct proporționale cu timpul de expunere; rezolvând ecuația CCD în raport cu $t$, baremul obține $\Delta t' \cong 36$ s. Cu valorile de la d) recalculate ($S/N = 9{,}7$, $\Delta m' \approx 0{,}053$, deci $(S/N)' \approx 19{,}9$) se obține un timp de expunere de aproximativ $82$ s.
