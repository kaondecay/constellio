---
id: onaa-24-j2-p-04
title: Antares văzut prin telescop, de la Iași
contest: ONAA
year: 2024
round: Juniori 2
topics: [Binaries and Variables, Optics and Detectors, Magnitudes]
difficulty: 4
answer: a) nu, $\Delta \approx 0{,}017'' < 0{,}12''$; b) $m_s \approx 0{,}938^m$, vizibil cu ochiul liber; c) $m_{lim} \approx 17{,}51^m$ (baremul: $17{,}54^m$); d) $h_{min} \approx 69^\circ 16' 11''$ sub orizont, nu este circumpolară
numericParts: [{"label": {"en": "b) Magnitude of the system (3 decimals)", "ro": "b) Magnitudinea sistemului (3 zecimale)"}, "value": 0.938, "unit": "mag", "toleranceAbs": 0.008}, {"label": {"en": "c) Limiting magnitude of the telescope (naked-eye limit: 6)", "ro": "c) Magnitudinea limită a telescopului (limita ochiului liber: 6)"}, "value": 17.51, "unit": "mag", "toleranceAbs": 0.04}, {"label": {"en": "d) Altitude at lower culmination, with or without sign", "ro": "d) Înălțimea la culminația inferioară, cu sau fără semn"}, "value": -69.27, "unit": "°", "toleranceAbs": 0.1, "acceptAbs": true}]
---

## Problem

(13 puncte)

Un telescop cu diametrul $D = 1{,}22$ m observă sistemul binar Antares, format din stelele Antares A ($m_1 = 5{,}16^m$) și Antares B ($m_2 = 0{,}96^m$), despre care vom considera că emit lumină monocromatică de lungime de undă $\lambda = 600$ nm. Stelele sunt separate de distanța $d = 3$ UA, iar paralaxa anuală este $p = 0{,}00589''$.

a) (3 puncte) Justificați dacă telescopul poate reda astrul ca un sistem format din două stele distincte, la această lungime de undă.

b) (4 puncte) Calculați magnitudinea sistemului și justificați dacă steaua se poate vedea cu ochiul liber.

c) (3 puncte) Calculați magnitudinea limită a telescopului utilizat, știind că diametrul mediu al pupilei umane este $d = 6{,}1$ mm.

d) (3 puncte) Considerând că putem aproxima sistemul cu un astru ale căror coordonate ecuatoriale sunt egale cu media aritmetică a coordonatelor componentelor ($\delta = -26^\circ 25' 55''$), calculați înălțimea astrului la culminație inferioară, văzut din Iași ($\varphi = 47^\circ 9' 44''$ N). Este circumpolar? Justificați.

## Solution

**a)** Puterea separatoare a telescopului:
$$\theta_{min} = 1{,}22\frac{\lambda}{D} \approx 5{,}5\cdot 10^{-7}\ \text{rad} \approx 0{,}12''.$$
Distanța sistemului se află din paralaxă: $x = 1/p \approx 170$ pc. Distanța unghiulară dintre componente (aproximația unghiurilor mici):
$$\Delta \approx \frac{d}{x} = \frac{3\ \text{UA}}{170\ \text{pc}} \approx 0{,}017''.$$
Cum $\Delta < \theta_{min}$, stelele nu pot fi distinse de instrument.

**b)** Cu a doua lege a lui Pogson, între magnitudinea sistemului și cea a uneia dintre stele:
$$m_s - m_1 = -2{,}5\lg\frac{E}{E_1} = -2{,}5\lg\frac{L_1 + L_2}{L_1} \Rightarrow m_s = m_1 - 2{,}5\lg\left(1 + \frac{L_2}{L_1}\right).$$
Între cele două stele: $\dfrac{L_2}{L_1} = 10^{-0{,}4(m_2 - m_1)} \approx 47{,}863$. Rezultă $m_s \approx 0{,}938^m < 6^m$, deci sistemul poate fi văzut cu ochiul liber.

**c)** Magnitudinea limită:
$$m_{lim} = 6 + 5\lg\frac{D}{d} = 6 + 5\lg\frac{1220}{6{,}1} \approx 17{,}51^m.$$

**Notă:** Baremul scrie $17{,}54^m$; $6 + 5\lg 200 = 17{,}505$.

**d)** Din figura meridianului ceresc se obține $90^\circ = \varphi + \delta + h_{min}$, deci
$$h_{min} = 90^\circ - \delta - \varphi = 90^\circ + 26^\circ 25' 55'' - 47^\circ 9' 44'' = 69^\circ 16' 11''.$$
Barem: înălțimea măsurată sub orizont este pozitivă ($69^\circ 16' 11''$ sub orizont), deci steaua nu este circumpolară (la culminația inferioară ea se află sub orizont).
