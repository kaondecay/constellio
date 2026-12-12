---
id: onaa-25-s-p-10
title: Lărgimea secvenței principale
contest: ONAA
year: 2025
round: Seniori
topics: [Stellar physics, Radiation]
difficulty: 5
answer: a) $n_j = X_j\rho/(A_j m_H)$; b) $M = \left[\sum_j (1+z_j)X_j/A_j\right]^{-1}$; c) $M \approx 2/(3X + Y/2 + 1)$; d) $M$ crește în timp
---

## Problem

Secvența principală este o clasă de stele de masă medie aflate în faza de fuziune a Hidrogenului în Heliu. Poziția unei stele din secvența principală pe diagrama Hertzsprung-Russell este aproape în totalitate determinată de masa stelei. Însă, când sunt reprezentate grafic pe diagrama Hertzsprung-Russell, observăm că stelele din secvența principală formează o bandă continuă cu o lărgime finită, dar nenulă (vezi Fig. III.1). Scopul acestei probleme este de a explica lărgimea secvenței principale, luând în considerare compoziția chimică a stelei.

![Figura III.1: o reprezentare grafică a unei porțiuni din diagrama Hertzsprung-Russell (log10 L/Lsol funcție de log10 T/K)](/problems/onaa-25-s-p-10-hr.png)

Pentru o stea dată, formată din $N$ elemente chimice, fie $X_j$ fracția masică a elementului chimic cu numărul atomic de masă $A_j$ și sarcina nucleului $z_j$ (indexat după litera $j$, care poate lua valori de la 1 la $N$). Vom analiza nucleul stelei, unde au loc reacții termonucleare de conversie a Hidrogenului în Heliu. Fie $\rho$ densitatea, $P$ presiunea și $T$ temperatura gazului complet ionizat care formează plasma din interiorul nucleului. Vom presupune că ecuația de stare a gazului ideal, $P = n k_B T$ (unde $k_B$ este constanta Boltzmann, iar $n$ este numărul de particule din unitatea de volum), este aplicabilă în condițiile date.

a) Exprimați $n_j$, numărul de ioni ai speciei atomice $j$ din unitatea de volum, în funcție de $X_j$, $\rho$, $A_j$ și masa $m_H$ a atomului de Hidrogen. (Se va neglija diferența dintre masa protonului și masa atomului de Hidrogen.)

b) Considerând că gazul este complet ionizat, calculați masa moleculară medie $M$ a plasmei, definită prin relația $P = \dfrac{\rho k_B T}{M m_H}$. Exprimați rezultatul în funcție de numerele $X_j$, $A_j$ și $z_j$ (cu $j$ de la 1 la $N$).

Pentru o stea dată, fie $X$ fracția masică a Hidrogenului, $Y$ fracția masică a Heliului și $Z$ fracția masică a „metalelor” (în acest context, prin „metal” ne referim la orice alt element chimic în afară de Hidrogen și Heliu).

c) Folosiți rezultatul anterior pentru a scrie expresia masei moleculare medii $M$ a plasmei în acest caz. Apoi, estimați raportul $z_j/A_j$ pentru „metale” (justificați!) și arătați că masa moleculară medie se poate estima prin formula:
$$M \approx \frac{2}{3X + Y/2 + 1}.$$

d) Pentru stelele aflate pe secvența principală, cum evoluează masa moleculară medie a plasmei în timp? Cum tinde să evolueze presiunea gazului ionizat și ce consecință fizică are această evoluție asupra nucleului stelei? În final, explică de ce compoziția chimică a stelelor determină lărgimea nenulă a secvenței principale pe diagrama Hertzsprung-Russell.

## Solution

**a)** Într-un volum $\Delta V$ masa de gaz este $\Delta m = \rho\Delta V$, iar masa elementului $j$ este $\Delta m_j = X_j\Delta m$. Un nucleu al elementului $j$ are masa $\approx A_j m_H$, deci
$$n_j = \frac{\Delta m_j/(A_j m_H)}{\Delta V} = \frac{X_j\rho}{A_j m_H}.$$

**b)** Din $P = n k_B T$ și $P = \dfrac{\rho k_B T}{M m_H}$ rezultă $M^{-1} = \dfrac{m_H n}{\rho}$. Fiecare nucleu are $z_j$ electroni liberi, deci $n_{e,j} = z_j n_j$ și
$$n = \sum_j (n_j + n_{e,j}) = \sum_j\frac{(1+z_j)X_j\rho}{A_j m_H}\ \Rightarrow\ M = \left(\sum_j\frac{(1+z_j)X_j}{A_j}\right)^{-1}.$$

**c)** Cu $z_H = 1$, $A_H = 1$, $z_{He} = 2$, $A_{He} = 4$:
$$M^{-1} = \frac{2X}{1} + \frac{3Y}{4} + \sum_j\frac{(1+z_j)Z_j}{A_j}.$$
Pentru „metale” (numere de protoni și de neutroni comparabile) $z_j \approx A_j/2$, iar $1/A_j$ este neglijabil, deci $\dfrac{1+z_j}{A_j} \approx \dfrac12$. Cum $X + Y + Z = 1$, $\sum_j Z_j = 1 - X - Y$ și
$$M^{-1} \approx 2X + \frac{3Y}{4} + \frac{1-X-Y}{2} = \frac{3X}{2} + \frac{Y}{4} + \frac12\ \Rightarrow\ M \approx \frac{2}{3X + Y/2 + 1}.$$

**d)** Pe secvența principală $X$ scade, iar $Y$ crește: dacă $X \to X - \delta$ și $Y \to Y + \delta$, atunci $M \approx \dfrac{2}{(3X + Y/2 + 1) - 5\delta/2}$. Deci masa moleculară medie **crește** în timp.

Din $P = \dfrac{\rho k_B T}{M m_H}$, la $\rho$ și $T$ aproape constante, presiunea **scade** când $M$ crește. Echilibrul hidrostatic se reface prin contracția nucleului, deoarece forța gravitațională nu mai este contrabalansată: nucleul stelei **se micșorează** în timp.

Când nucleul se contractă, densitatea crește și reacțiile de fuziune H→He se intensifică, deci luminozitatea stelei **crește** în timp, deși masa (principalul parametru care fixează poziția pe diagramă) rămâne aproape constantă. Două stele de aceeași masă, dar cu compoziții chimice diferite, au nuclee de dimensiuni diferite și rate diferite de fuziune: au aceeași masă, dar luminozități ușor diferite. Pozițiile lor pe diagrama H-R sunt apropiate, nu identice, ceea ce explică (măcar parțial) lărgimea nenulă a secvenței principale.
