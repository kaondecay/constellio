---
id: onaa-24-s2-p-04
title: Unde se află steaua polară?
contest: ONAA
year: 2024
round: Seniori 2
topics: [Coordinates, Spherical astronomy]
difficulty: 5
answer: a) $\delta_Q = 87^\circ 59' 25''$, $\alpha_Q = 13^h 47^m 18^s$; b) $Q$–PNC $\approx 2^\circ 0' 35''$, $Q$–Polaris $\approx 1^\circ 34' 57''$; c) anul 2103, $27' 11''$; d) anul 1689, $50' 23''$
---

## Problem

(8 puncte)

Încă din antichitate, oamenii aproximează Polul Nord Ceresc cu Polaris (steaua alpha din constelația Ursa Mică). Polaris se poate identifica pe cerul nopții, prelungind de 5 ori segmentul format de stelele Dubhe și Merak, reprezentând stelele alpha, respectiv beta din Ursa Mare. Se consideră că Dubhe, Merak și punctul de interes format prin prelungire sunt pe un cerc mare.

a) (2 puncte) Se cunosc coordonatele ecuatoriale (J2024.5) ale stelelor implicate: $\alpha_P = 3^h0^m40^s$, $\delta_P = 89^\circ22'0''$ (Polaris); $\alpha_D = 11^h5^m15^s$, $\delta_D = 61^\circ37'29''$ (Dubhe); $\alpha_M = 11^h3^m19^s$, $\delta_M = 56^\circ15'19''$ (Merak). Determinați coordonatele ecuatoriale $\alpha_Q, \delta_Q$ ale punctului teoretic $Q$ obținut prin tehnica prelungirii segmentului, descrisă mai sus.

b) (2 puncte) Calculați distanța unghiulară dintre $Q$ și Polaris, respectiv dintre $Q$ și Polul Nord Ceresc. Se justifică acuratețea metodei?

c) (2 puncte) Se știe că are loc fenomenul de precesie a echinocțiilor, cu o perioadă de 25.780 de ani. Oblicitatea Terrei este $\varepsilon = 23^\circ26'$. Neglijăm în cele ce urmează mișcarea proprie a stelelor. În ce an apropiat lui 2024, Polul Nord Ceresc era/va fi la distanță unghiulară minimă de Polaris? Care este acea valoare minimă a distanței unghiulare?

d) (2 puncte) În ce an apropiat lui 2024, metoda prelungirii segmentului pentru a găsi empiric Polul Nord Ceresc era/va fi cea mai precisă? Cât de mare e eroarea? Comparați cu valorile de la b).

## Solution

**a)** Distanța unghiulară dintre Merak și Dubhe, cu teorema cosinusului:
$$\cos\Delta = \sin\delta_D\sin\delta_M + \cos\delta_D\cos\delta_M\cos(\alpha_D - \alpha_M) \Rightarrow \Delta = 5^\circ 22' 31''.$$
Unghiul Merak–Dubhe–Polul Nord Ceresc din triunghiul sferic (PNC, D, M):
$$\sin\delta_M = \cos\Delta\sin\delta_D + \sin\Delta\cos\delta_D\cos\eta \Rightarrow \eta = 177^\circ 6' 42''.$$
În al doilea triunghi (PNC, D, Q), cu $DQ = 5\Delta$:
$$\sin\delta_Q = \cos 5\Delta\sin\delta_D - \sin 5\Delta\cos\delta_D\cos\eta \Rightarrow \delta_Q = 87^\circ 59' 25''.$$
Pentru ascensie, teorema cosinusului pe latura $DQ$:
$$\cos 5\Delta = \sin\delta_Q\sin\delta_D + \cos\delta_Q\cos\delta_D\cos(\alpha_Q - \alpha_D) \Rightarrow \alpha_Q - \alpha_D = 2^h 42^m 3^s \Rightarrow \alpha_Q = 13^h 47^m 18^s.$$

**b)** Distanța $Q$–Polul Nord Ceresc este $90^\circ - \delta_Q = 2^\circ 0' 35''$. Distanța $Q$–Polaris:
$$\cos\Delta_{PQ} = \sin\delta_P\sin\delta_Q + \cos\delta_P\cos\delta_Q\cos(\alpha_Q - \alpha_P) \Rightarrow \Delta_{PQ} = 1^\circ 34' 57''.$$
Punctul $Q$ se află la aproximativ două grade de Polaris, respectiv de Polul Nord Ceresc, ceea ce pentru măsurători cu mâinile și ochiul liber (găsirea punctelor cardinale, a meridianului locului etc.) este o metodă suficient de precisă.

**c)** Se cere momentul declinației maxime a lui Polaris. Precesia lasă neschimbată latitudinea ecliptică, în timp ce longitudinea ecliptică crește liniar; viteza unghiulară de precesie este $\Omega = 360^\circ/25780\ \text{ani} = 50{,}27''/\text{an}$. Coordonatele ecliptice ale lui Polaris:
$$\sin\beta_P = \cos\varepsilon\sin\delta_P - \sin\varepsilon\cos\delta_P\sin\alpha_P \Rightarrow \beta_P = 66^\circ 6' 49'',$$
$$\sin\delta_P = \cos\varepsilon\sin\beta_P + \sin\varepsilon\cos\beta_P\sin\lambda_P \Rightarrow \sin\lambda_P = 0{,}9998;\quad \frac{\cos\lambda_P}{\cos\delta_P} = \frac{\cos\alpha_P}{\cos\beta_P} \Rightarrow \lambda_P = 88^\circ 53' 50''.$$
În general, din $\sin\delta = \cos\varepsilon\sin\beta + \sin\varepsilon\cos\beta\sin\lambda$, cu $\lambda(t) = \lambda_0 + \Omega t$, declinația este maximă pentru $\sin\lambda = 1$, adică $\lambda = 90^\circ$:
$$\delta_{max} = \arcsin\sin(\beta + \varepsilon) = \begin{cases}\beta + \varepsilon, & \beta \le 90^\circ - \varepsilon\\ 180^\circ - \beta - \varepsilon, & \beta > 90^\circ - \varepsilon\end{cases}$$
Pentru Polaris: $\delta_{max,P} = \beta_P + \varepsilon = 89^\circ 32' 49''$, atinsă după
$$t_P = \frac{90^\circ - \lambda_P}{\Omega} = \frac{90^\circ - 88^\circ 53' 50''}{50{,}27''/\text{an}} \cong 78{,}97\ \text{ani}.$$
Deci în anul **2103** Polaris va fi cel mai aproape de Polul Nord Ceresc, la distanța unghiulară $90^\circ - \delta_{max,P} = \mathbf{27' 11''}$.

**d)** Se cere momentul declinației maxime a punctului fictiv $Q$. Coordonatele ecliptice ale lui $Q$:
$$\sin\beta_Q = \cos\varepsilon\sin\delta_Q - \sin\varepsilon\cos\delta_Q\sin\alpha_Q \Rightarrow \beta_Q = 67^\circ 24' 23'',$$
$$\sin\lambda_Q = 0{,}9966,\quad \cos\lambda_Q = -0{,}0814 \Rightarrow \lambda_Q = 94^\circ 40' 20''.$$
Ca la c): $\delta_{max,Q} = 180^\circ - \beta_Q - \varepsilon = 89^\circ 9' 37''$, la
$$t_Q = \frac{90^\circ - \lambda_Q}{\Omega} = \frac{90^\circ - 94^\circ 40' 20''}{50{,}27''/\text{an}} \cong -334{,}59\ \text{ani}.$$
Prin urmare, în anul **1689**, $Q$ a fost cel mai aproape de Polul Nord Ceresc, la distanța unghiulară $90^\circ - \delta_{max,Q} = \mathbf{50' 23''}$. Eroarea maximă a metodei este deci sub un grad, mai mică decât cele $2^\circ 0' 35''$ din b); suntem într-o epocă în care putem aproxima Polul Nord Ceresc fie cu Polaris, fie cu tehnica prelungirii segmentului, dar în alte epoci (peste mii de ani) vor trebui folosite alte stele.
