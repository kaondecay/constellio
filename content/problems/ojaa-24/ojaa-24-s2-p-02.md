---
id: ojaa-24-s2-p-02
title: Sistemul binar Sirius observat printr-un telescop
contest: OJAA
year: 2024
round: Seniori 2
topics: [Instruments, Optics and Detectors, Photometry]
difficulty: 4
answer: a) Se distinge (\Delta \approx 16,44'' > \theta_{min} \approx 0,22''), b) m_s \approx -1,46^\text{m}, vizibilă cu ochiul liber, c) 16,03^\text{m}, d) h_{max} = 28^\circ 20' 34''
numericParts: [{"label": {"en": "b) Magnitude of the system", "ro": "b) Magnitudinea sistemului"}, "value": -1.46, "unit": "mag", "toleranceAbs": 0.02}, {"label": {"en": "c) Limiting magnitude of the telescope (naked eye: $6^\\text{m}$)", "ro": "c) Magnitudinea limită a telescopului (ochiul liber: $6^\\text{m}$)"}, "value": 16.04, "unit": "mag", "toleranceAbs": 0.1}, {"label": {"en": "d) Altitude at upper culmination, in decimal degrees", "ro": "d) Înălțimea la culminația superioară, în grade zecimale"}, "value": 28.343, "unit": "°", "toleranceAbs": 0.05}]
---

## Problem

Un telescop cu diametrul $D=0,61\text{ m}$ observă sistemul binar Sirius, format din stelele Sirius A ($\alpha_1=6^\text{h}45^\text{m}8^\text{s}$, $\delta_1=-16^\circ42'58''$, $L_1=25,4\cdot L_S$, $m_1=-1,46^\text{m}$) și Sirius B ($\alpha_2=6^\text{h}45^\text{m}9^\text{s}$, $\delta_2=-16^\circ43'6''$, $L_2=0,05\cdot L_S$, $m_2=8,44^\text{m}$), despre care vom considera că emit lumină monocromatică de lungime de undă $\lambda=550\text{ nm}$.
a. Justificați dacă telescopul poate reda astrul ca un sistem format din două stele distincte. (8 puncte)
b. Calculați magnitudinea sistemului și justificați dacă steaua se poate vedea cu ochiul liber. (10 puncte)
c. Calculați magnitudinea limită a telescopului utilizat, știind că diametrul mediu al pupilei umane este $d=6\text{ mm}$. (5 puncte)
d. Considerând că putem aproxima sistemul cu un astru ale căror coordonate ecuatoriale sunt egale cu media aritmetică a coordonatelor componentelor, calculați înălțimea astrului la culminație superioară, văzut din Ploiești ($\varphi=44^\circ56'24''\text{N}$). (7 puncte)

## Solution

**a.** Puterea separatoare minimă a telescopului se calculează folosind criteriul lui Rayleigh:
$$ \theta_{min} = 1,22 \frac{\lambda}{D} \approx 1,22 \frac{550 \cdot 10^{-9}}{0,61} = 1,1 \cdot 10^{-6}\text{ rad} \approx 0,22\text{ arcsec} $$
Distanța unghiulară dintre cele două stele pe bolta cerească este arc-cosinusul produsului scalar sferic:
$$ \cos \Delta = \sin\delta_1 \sin\delta_2 + \cos\delta_1 \cos\delta_2 \cos(\alpha_2 - \alpha_1) $$
Inserând coordonatele sferice (cu $\Delta\alpha = 1^\text{s} = 15''$), se evaluează $\Delta \approx 16,44\text{ arcsec}$. 
Deoarece separarea reală $\Delta \approx 16,44''$ este mult superioară puterii de rezoluție $\theta_{min} \approx 0,22''$, telescopul va distinge net cele două componente.

**b.** Pentru a afla magnitudinea sistemului integrat ($m_s$), aplicăm legea lui Pogson combinând fluxurile luminoase proporționale cu luminozitățile corpurilor:
$$ m_s - m_1 = -2,5 \log_{10}\left(\frac{L_1 + L_2}{L_1}\right) = -2,5 \log_{10}\left(1 + \frac{L_2}{L_1}\right) $$
$$ m_s = -1,46 - 2,5 \log_{10}\left(1 + \frac{0,05}{25,4}\right) \approx -1,4601^\text{m} $$
Întrucât valoarea obținută este inferioară pragului vizual (aproximativ $6^\text{m}$), steaua se observă clar cu ochiul liber, magnitudinea ei aparentă fiind dominată complet de Sirius A.

**c.** Magnitudinea limită a telescopului faţă de ochiul uman se obține din raportul ariilor aperturii:
$$ m_{lim} = m_{ochi} + 5 \log_{10}\left(\frac{D}{d}\right) $$
$$ m_{lim} = 6 + 5 \log_{10}\left(\frac{610\text{ mm}}{6\text{ mm}}\right) = 6 + 5 \log_{10}(101,6) \approx 16,03^\text{m} $$

**d.** Pentru a aproxima sistemul ca pe o sursă singulară, aflăm declinația sa medie:
$$ \delta_m = \frac{\delta_1 + \delta_2}{2} = \frac{-16^\circ42'58'' - 16^\circ43'6''}{2} = -16^\circ43'2'' $$
Înălțimea la culminația superioară (situată la sud de zenit pentru Ploiești) este:
$$ h_{max} = 90^\circ - \varphi + \delta_m $$
$$ h_{max} = 90^\circ - 44^\circ56'24'' + (-16^\circ43'2'') = 45^\circ3'36'' - 16^\circ43'2'' = 28^\circ20'34'' $$
