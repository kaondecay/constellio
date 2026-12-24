---
id: onaa-24-s1-p-01
title: Pe arhipelagul Toscan
contest: ONAA
year: 2024
round: Seniori 1
topics: [Spherical astronomy, Planetary science]
difficulty: 3
answer: a) curbura Pământului; b) $v \approx 33$ km/h; c) $R \approx 6400$ km
numericParts: [{"label": {"en": "b) Speed of the ship", "ro": "b) Viteza navei"}, "value": 33.7, "unit": "km/h", "tolerance": 0.04}, {"label": {"en": "c) Radius of the Earth", "ro": "c) Raza Pământului"}, "value": 6406, "unit": "km", "tolerance": 0.02}]
---

## Problem

(8 puncte)

Una dintre cele mai cunoscute dovezi în favoarea sfericității Pământului este observarea unei nave care se îndepărtează de coastă: corpul navei dispare în timp ce catargul este încă vizibil, chiar dacă distanța ar fi de așa natură încât să vă permită să vedeți în continuare întreaga navă. Fenomenul este observat de către un locuitor al insulei Pianosa de pe arhipelagul Toscan, care privește o navă la orizont. Acesta estimează că după ce nava a dispărut, catargul a mai putut fi văzut aproximativ 45 de minute.

![Gravură veche: nava care se îndepărtează pe suprafața curbată a Pământului, cu catargul vizibil deasupra orizontului](/problems/onaa-24-s1-p-01-gravura.png)

a) (2 puncte) De ce dispare doar corpul navei, iar catargul rămâne încă vizibil?

b) (3 puncte) Considerând lungimea catargului de $L = 50$ m și raza Pământului $R = 6400$ km, estimați viteza cu care nava se îndepărtează de insula Pianosa.

De pe insula Elba a arhipelagului Toscan se poate vedea lumina farului insulei Pianosa, la $d = 28$ km depărtare. Observatorii aflați pe malul plajii Madonna delle Grazie au remarcat că doar persoanele mai înalte, cu înălțimea $h > X = 1{,}8$ m, mai pot vedea lumina farului, care se află la $h = 42$ m altitudine față de nivelul mării.

![Harta insulelor Elba și Pianosa, cu distanța de 28 km între Pianosa și plaja Madonna delle Grazie (Capoliveri)](/problems/onaa-24-s1-p-01-harta.png)

c) (3 puncte) Estimați raza Pământului.

## Solution

**a)** Curbura Pământului acoperă doar partea inferioară a navei; partea de sus (catargul) rămâne deasupra liniei orizontului.

**b)** Fie $\theta$ unghiul la centrul Pământului sub care se vede catargul de la distanța maximă de vizibilitate: raza vizuală tangentă la Pământ trece prin vârful catargului, deci
$$\sin\theta = \frac{\sqrt{(R+L)^2 - R^2}}{R+L}.$$
Cu aproximația $(1+x)^n \approx 1 + nx$ pentru $x \ll 1$:
$$\sin\theta = \frac{R}{R+L}\sqrt{\left(1+\frac{L}{R}\right)^2 - 1} \approx \frac{R}{R+L}\sqrt{2\frac{L}{R}},$$
iar pentru unghiuri mici $\sin\theta \approx \theta$. Distanța parcursă de navă în intervalul $\Delta t$ în care catargul mai e vizibil este
$$R\,\Delta\theta = R\theta \approx \sqrt{2RL},$$
deci (viteza fiind constantă și tangențială)
$$v = \frac{\sqrt{2RL}}{\Delta t} = \frac{\sqrt{2\cdot 6400\ \text{km}\cdot 0{,}05\ \text{km}}}{0{,}75\ \text{h}} \approx 33\ \text{km/h}.$$

**c)** Fie $y$ și $z$ distanțele până la linia orizontului pentru far ($h_y = 42$ m) și, respectiv, pentru observator ($h_z = X = 1{,}8$ m); $y + z \approx d = 28$ km.

*Soluția 1.* Pitagora în triunghiurile dreptunghice cu vârful în centrul Pământului:
$(R + h_z)^2 = R^2 + z^2$, $(R+h_y)^2 = R^2 + y^2$. Scăzând, $y^2 - z^2 = (2R + h_y + h_z)(h_y - h_z)$, iar cu $y^2 - z^2 \approx d(y - z)$:
$$y \approx \frac{d^2 + 2R(h_y - h_z)}{2d}, \qquad z \approx \frac{d^2 - 2R(h_y - h_z)}{2d}.$$
Înlocuind în $(R+h_z)^2 = R^2 + z^2$ se obține ecuația de gradul II
$$R^2(h_y - h_z)^2 - R\,d^2(h_y + h_z) + \frac{d^4}{4} \approx 0,$$
cu soluția validă (cealaltă dă $z < 0$)
$$R = \frac{h_y + h_z - 2\sqrt{h_y h_z}}{2(h_y - h_z)^2}\,d^2 \approx 6400\ \text{km}.$$

*Soluția 2 (unghiuri mici).* $y \approx \sqrt{2Rh_y}$, $z \approx \sqrt{2Rh_z}$, iar $y + z \approx d$, deci
$$R = \frac{d^2}{2\left(h_z + h_y + 2\sqrt{h_z h_y}\right)} = \frac{d^2}{2\left(\sqrt{h_y}+\sqrt{h_z}\right)^2} \approx 6400\ \text{km}.$$
