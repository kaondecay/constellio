---
id: ojaa-15-j-p-02
title: Războiul din antichitate și astronomia (Adamclisi)
contest: OJAA
year: 2015
round: Juniori
topics: [Time, Spherical astronomy, Galaxies]
difficulty: 4
answer: a) 26^\circ 35', b) 446 \text{ km (baremul dă 491 km, cu o eroare de calcul)}, c) 33 minute
numericParts: [{"label": {"en": "a) Precession since AD 100", "ro": "a) Retrogradarea punctului vernal din anul 100 d.Hr."}, "value": 26.6, "unit": "°", "toleranceAbs": 0.06}, {"label": {"en": "b) Distance (great-circle arc)", "ro": "b) Distanța (arc de cerc mare)"}, "value": 446, "unit": "km", "tolerance": 0.03}, {"label": {"en": "c) Waiting time (with 30 minutes of twilight)", "ro": "c) Timpul de așteptare (cu un crepuscul de 30 de minute)"}, "value": 33, "unit": "min", "toleranceAbs": 0.6}]
---

## Problem

Izvoarele istorice menționează că în anul 100 BC, a avut loc atacul dat de dacii conduși de Decebal, asupra castrului roman de la Adamclisi ($\varphi_A=44^\circ 11' \text{ N}$, $L_A=28^\circ 39' \text{ E}$).
a. Știind că punctul vernal $\gamma$ retrogradează cu $1^\circ$ la fiecare 72 de ani, calculați cu cât a retrogradat punctul vernal de pe vremea lui Decebal. (Se ia anul 2015 pentru evaluare).
b. Trupele care au atacat castrul roman au plecat din cetatea Sarmisegetusa ($\varphi_S=45^\circ 40' \text{ N}$, $L_S=23^\circ 23' \text{ E}$). Calculează distanța parcursă de trupele dacice.
c. Atacul asupra castrului roman a avut loc la 26,7 zile după echinocțiul de primăvară, la lăsarea întunericului, atunci când primele stele „au apărut pe cer”. Dacii au sosit atunci când discul Soarelui atingea orizontul. Calculați cât timp au așteptat războinicii până la declanșarea atacului.

**Notă:** la a), „100 BC” este o greșeală pentru anul 100 d.Hr.: Decebal a domnit între anii 87 și 106 d.Hr., iar baremul oficial numără $2015 - 100$ ani. La c), adăugat din baremul oficial: crepusculul durează 30 de minute.

## Solution

**a.** De la anul 100 d.Hr. până în 2015 au trecut $2015 - 100 = 1915$ ani (vezi nota din enunț).
Numărul de grade este $1915 / 72 = 26,597^\circ$.
Deci punctul vernal a retrogradat cu aproximativ $26^\circ$ și $35'$.

**Notă:** cu „100 BC” citit literal, ca 100 î.Hr., ar rezulta circa $29,4^\circ$; Decebal a trăit însă după Hristos.

**b.** Distanța este arcul de cerc mare dintre cele două locuri. Unghiul la centru $n$ se află din:
$$ \cos n = \sin\varphi_A \sin\varphi_S + \cos\varphi_A \cos\varphi_S \cos(L_A - L_S) $$
Cu $L_A - L_S = 5^\circ 16'$ rezultă $n \approx 4,01^\circ$, iar cu $R = 6371\text{ km}$:
$$ l_{SA} = \frac{\pi \cdot R \cdot n}{180^\circ} \approx 446\text{ km} $$

**Notă:** baremul oficial indică $491\text{ km}$, dar aceeași formulă dă $\approx 446\text{ km}$ pentru coordonatele din enunț. Căsuța de răspuns verifică valoarea recalculată.

**c.** Longitudinea ecliptică (aproximativă, considerând orbita circulară) a Soarelui după 26,7 zile:
$$ \lambda = \frac{26,7\text{ zile}}{365\text{ zile}} \cdot 360^\circ = 26^\circ 20' $$
Declinația Soarelui se află din $ \sin \delta = \sin \lambda \cdot \sin(23^\circ 27') $. Rezultă $ \delta = 10^\circ 10' 4'' $.
Pentru apus, se calculează unghiul paralactic sau variația unghiulară necesară ca Soarele de diametru unghiular $32'$ să apună complet sub un unghi dat de latitudinea și declinația locului.
Conform baremului:
$ \cos p = \frac{\sin \varphi}{\cos \delta} = \frac{\sin 44^\circ 11'}{\cos 10^\circ 10'} \implies p = 41^\circ,235 $.
Deplasarea discului solar se face cu $\Delta \lambda$ unde $\sin \Delta \lambda = \frac{\sin 32'}{\sin p} \approx \frac{\sin 32'}{\sin 41^\circ,235} \implies \Delta \lambda = 45' 19'',06$. (Expresia din barem e $\Delta \lambda = 45^\circ 19''$ care pare o greșeală de tipar - este vorba de minute de arc în mișcarea diurnă).
Timpul cât durează apusul propriu-zis este $ \Delta t = \frac{\Delta \lambda}{360^\circ} \cdot 24\text{ h} \approx 3\text{ min } 1,27\text{ s} $.
Așteptarea până când primele stele apar marchează finalul crepusculului civil. Barem stipulează că durata totală a crepusculului (civil) este considerată 30 de minute. Războinicii sosiseră la momentul atingerii orizontului, deci așteptarea include apusul și crepusculul: timpul așteptat este de 30 min + apusul $\approx 33$ minute după sosirea la Adamclisi.
