---
id: onaa-12-s-p-07
title: Snake planetar sau ideea unui tren cosmic
contest: ONAA
year: 2012
round: Seniori
topics: [Celestial mechanics]
difficulty: 5
answer: a) i) $\alpha \approx 76^\circ$; ii) $t \approx 5{,}8$ ani (baremul: $5{,}6$ ani), 5 rotații complete; b) $T_1 = \left(\frac{1}{2} + \frac{1}{\pi}\cos\frac{\theta}{2}\right)T_0$; c) $d = \sqrt{(y_0 + z_0)^2 + (R + h)^2}$, nu există un singur drum
numericParts: [{"label": {"en": "a) i) Angle $a$", "ro": "a) i) Unghiul $a$"}, "value": 75.9, "unit": "°", "toleranceAbs": 0.8}, {"label": {"en": "a) ii) Complete revolutions of P1", "ro": "a) ii) Rotații complete ale planetei P1"}, "value": 5, "toleranceAbs": 0.1}]
---

## Problem

(10 puncte) „Snake planetar sau ideea unui *tren cosmic*”

Inspirați de jocul „snake”, o echipă de ingineri a proiectat un *tren cosmic* pentru călătoriile interplanetare, deplasarea acestuia se face pe traiectorii rectilinii cu viteza constantă $v = 0{,}5$ U.A./an. Mișcarea sa este identică cu cea a șarpelui din jocul de pe telefonul mobil: schimbarea direcției de mișcare se poate face instantaneu și doar în unghiuri drepte.

La fiecare contact cu o planetă *trenului* i se adaugă mereu vagoane noi, de lungime totală o unitate astronomică (1 U.A.), în fața primului vagon al trenului. Se neglijează orice influențe gravitaționale asupra mișcării *trenului*.

a) (3 puncte)

i) (1 punct) Fie următorul sistem planetar cu două planete: P1 – situată la o distanță de 1 U.A. față de centrul $S$ și având perioada de 1 an terestru, iar P2 – situată la o distanță de 20 U.A. (vezi figura 1).

Să se determine unghiul $a$ din figură, pentru care planeta P2 și trenul se întâlnesc. Se știe că *trenul cosmic* are ultimul vagon în $S$ și lungimea inițială 1 U.A. Imediat după întâlnirea cu P1 face o schimbare către stânga a direcției inițiale de mers.

![Figura 1: sistemul planetar cu planetele P1 și P2 și trenul cosmic](/problems/onaa-12-s-p-07-fig1.png)

ii) (2 puncte) Descrieți modalitățile prin care trenul poate trece tangent la orbita planetei P2, în timpul cel mai scurt, după întâlnirea cu aceasta, în condițiile enunțate la punctul i). Câte rotații complete face planeta P1 în acest interval de timp?

b) (3 puncte) Avansând în dezvoltarea proiectului, cercetătorii modifică viteza *trenului* astfel încât pasagerii să poată urca în el. Aceștia sunt trimiși de pe Pământ (rază $R$) cu ajutorul unei rachete, astfel încât vectorul viteză al acesteia la întoarcere pe planetă este paralel cu direcția de lansare. Separarea unghiulară de la centrul Pământului între punctul de lansare și cel de sosire este $\theta$.

Determinați durata zborului unei astfel de rachete, dacă perioada unui satelit artificial, care zboară în jurul Pământului în imediata sa vecinătate este $T_0$.

c) (4 puncte) Trenul trebuie să preia pasagerii rachetei în punctul de înălțime maximă la care aceasta poate ajunge. Direcția de deplasare a *trenului* este perpendiculară pe direcția vectorului viteză de lansare a rachetei (vezi figura 2, unde $H_{max}$ este înălțimea maximă la care ajunge racheta față de Pământ).

Determinați distanța $d$ (marcată pe figura 2) dintre primul vagon al trenului și centrul Pământului exact în momentul lansării rachetei, pentru ca pasagerii să poată urca în tren, timpul de deplasare al trenului să fie minim și traiectoria acestuia să nu intersecteze orbita rachetei. Se cunoaște $V_L$ – viteza de lansare a rachetei.

Există un singur drum posibil pentru deplasarea trenului în condițiile cerute? Justificați răspunsul dat!

**Notă:** Pentru ca pasagerii să poată urca în tren, viteza relativă a trenului față de rachetă trebuie să fie nulă.

![Figura 2: racheta, Pământul și trenul cosmic](/problems/onaa-12-s-p-07-fig2.png)

## Solution

**a) i)** Trenul are capul în punctul de contact cu P1, în care se adaugă 1 U.A. de vagoane în față; astfel capul este la 2 U.A. de $S$ când virează la stânga. Fie $M$ punctul în care se face viraj, la 2 U.A. de $S$, iar $P_2$ punctul de întâlnire. Atunci distanța parcursă de tren este

$$y = \sqrt{20^2 - 2^2} = \sqrt{396} \approx 19{,}9\ \text{U.A.}, \qquad \Delta t = \frac{y}{v} \approx 39{,}8\ \text{ani}.$$

![Poziția lui P2 la momentul întâlnirii cu trenul](/problems/onaa-12-s-p-07-sol-a1.png)

Perioada lui P2 rezultă din legea a treia a lui Kepler: $T_2 = 20^{3/2} \approx 89$ ani, deci planeta parcurge în acest timp unghiul $\alpha = 360^\circ\,\Delta t / T_2 \approx 160^\circ$. În triunghiul $SMP_2$, $\cos\beta = 2/20$, deci $\beta \approx 84^\circ$, iar

$$a = \alpha - \beta \approx 76^\circ .$$

**a) ii)** La contactul cu P2 trenul crește cu 1 U.A., deci capul lui se află la $19{,}9 + 1 = 20{,}9$ U.A. pe direcția de mers, în avans cu 0,9 U.A. față de direcția tangentă în punctul $A$. Trenul face două viraje succesive la stânga, apoi unul la dreapta când ajunge pe direcția tangentei; se acceptă orice rezolvare care conduce la soluția corectă. Drumul total este de $0{,}9 + 2 = 2{,}9$ U.A., deci

$$t_A = \frac{2{,}9\ \text{U.A.}}{0{,}5\ \text{U.A./an}} = 5{,}8\ \text{ani}.$$

![Traseul trenului după întâlnirea cu P2](/problems/onaa-12-s-p-07-sol-a2.png)

Drumul spre punctul $A$ (punct de tangență) este cel mai scurt. În 5,8 ani planeta P1 (perioada 1 an) face **5 rotații complete**.

**Notă:** Baremul ia un avans de 0,8 U.A. și obține 5,6 ani; cu $y = \sqrt{396} \approx 19{,}9$ U.A. avansul este de 0,9 U.A., deci timpul este 5,8 ani. Numărul de rotații complete rămâne 5.

**b)** Conform primei legi a lui Kepler, traiectoria rachetei este o elipsă cu Pământul într-un focar. Vitezele de lansare și de revenire sunt paralele, dar de sensuri opuse, deci punctele de lansare și de revenire sunt la capetele semiaxei mici: $a = R$.

![Traiectoria eliptică a rachetei](/problems/onaa-12-s-p-07-sol-b.png)

Conform legii a treia a lui Kepler, un satelit în imediata vecinătate a planetei (orbită circulară de rază $R$) are aceeași perioadă $T_0$ ca racheta pe elipsa cu semiaxa mare $a = R$. Racheta parcurge doar jumătate din elipsă, dar timpul de parcurgere este proporțional cu aria măturată de raza vectoare (legea a doua):

$$A_{maturata} = \frac{A_{elipsa}}{2} + A_{LAC}, \quad A_{elipsa} = \pi a b = \pi a^2\sin\frac{\theta}{2}, \quad A_{LAC} = a^2\sin\frac{\theta}{2}\cos\frac{\theta}{2}.$$

Timpul total de zbor este

$$T_1 = \frac{A_{maturata}}{A_{elipsa}}\,T_0 = \left(\frac{1}{2} + \frac{1}{\pi}\cos\frac{\theta}{2}\right)T_0 .$$

**c)** Mișcarea trenului între momentul lansării și cel al întâlnirii cu racheta poate avea loc pe orice traiectorie aflată în interiorul dreptunghiului de lungime $z_0 + y_0$ și lățime $H_{max} - h$; toate aceste drumuri sunt echivalente ca durată.

![Drumurile echivalente ale trenului](/problems/onaa-12-s-p-07-sol-c.png)

Se alege drumul 1 din figură, cu $a = R$, $b = R\sin\frac{\theta}{2}$, $e = \cos\frac{\theta}{2}$. Din conservarea momentului cinetic pe elipsă, între punctul de lansare și vârful traiectoriei:

$$V_L R \sin\left(\pi - \frac{\theta}{2}\right) = V_H R\left(1 + \cos\frac{\theta}{2}\right) \quad\Rightarrow\quad V_H = \frac{V_L\sin\frac{\theta}{2}}{1 + \cos\frac{\theta}{2}} .$$

Viteza relativă fiind nulă, $v_{tren} = V_H$, iar timpul în care trenul parcurge distanța corespunzătoare este egal cu jumătate din durata zborului:

$$\frac{x_0 + y_0 + z_0}{V_H} = \frac{T_1}{2} \quad\Rightarrow\quad y_0 + z_0 = \frac{V_H T_1}{2} - x_0, \qquad x_0 = R\cos\frac{\theta}{2} - h .$$

Deci $y_0 + z_0 = \dfrac{V_H T_1}{2} - R\cos\dfrac{\theta}{2} + h$, iar distanța cerută este

$$d = \sqrt{(y_0 + z_0)^2 + (R + h)^2} .$$

Echivalența temporală a drumurilor din interiorul dreptunghiului menționat impune existența unei **infinități de soluții**, deci nu există un singur drum posibil.
