---

id: ioaajr-24-03

title: Longitude and Timezones in Nepal and India

contest: IOAA-jr

year: 2024

round: Theory

topics: [Coordinates, Time, Spherical astronomy]

difficulty: 2

answer: $\lambda_{\text{Kathmandu}} \approx 85.18^{\circ}\text{E}$ (official key: $85.415^{\circ}\text{E}$); $t_{\text{Kathmandu}} \approx 8:30:44\text{ PM}$ (official key: $8:31:40\text{ PM}$); $\Delta t \approx 10\text{m }44\text{s}$ (official key: $11\text{m }40\text{s}$), $t_{\text{Ranchi}} = 8:20\text{ PM}$ (official key: $8:16:40\text{ PM}$)

numericParts: [{"label": {"en": "1. Longitude of Kathmandu, in degrees east (latitude 27.7° N)", "ro": "1. Longitudinea orașului Kathmandu, în grade est (latitudinea 27,7° N)"}, "value": 85.18, "unit": "°", "toleranceAbs": 0.05}, {"label": {"en": "2. Local time of the crossing at Kathmandu, in minutes after 8 pm", "ro": "2. Ora locală a trecerii la meridian la Kathmandu, în minute după ora 20"}, "value": 30.73, "unit": "min", "toleranceAbs": 0.3}, {"label": {"en": "3. Difference between local time and Ravi's watch", "ro": "3. Diferența dintre ora locală și ceasul lui Ravi"}, "value": 10.73, "unit": "min", "toleranceAbs": 0.3}, {"label": {"en": "3. Time of the crossing on Ravi's watch, in minutes after 8 pm", "ro": "3. Ora trecerii la meridian pe ceasul lui Ravi, în minute după ora 20"}, "value": 20, "unit": "min", "toleranceAbs": 0.1}]

---



## Problem



Nepal has a unique timezone of UTC +5:45, with the meridian for the country passing through the peak of Mt. Gaurishankar in the Himalayas.

1. Knowing that Mt. Gaurishankar is about $105\text{km}$ due East from Kathmandu, estimate Kathmandu's longitude.
2. Binod, who stays in Kathmandu, sees a bright star at meridian at exactly 8:35 pm as per his watch. Calculate Kathmandu's local time for this star's meridian crossing.
3. Binod wants to tell about this bright star to his friend Ravi who lives in Ranchi, a city in India that has the same longitude as Kathmandu, but a timezone of UTC +5:30. What is the difference in local time and time in the watch for Ravi? What time will the same star cross the meridian as per Ravi's watch?

**Note:** the original statement does not give the latitude. Added here: Kathmandu is at $27.7^\circ$ N (the value the official solution uses without stating it).



## Hint







## Solution



1. 

$$\text{long}_{g}=\frac{5.75}{12}\times180=86.25\text{ deg E}$$

At latitude $\phi$ a circle of latitude has the radius $R\cos\phi$, so the east-west distance is divided by $R\cos\phi$. With $\phi = 27.7^\circ$ for Kathmandu:

$$\text{long}_{k}=\text{long}_{g}-\frac{105}{6378\cos\phi}\times\frac{180}{\pi}=86.25-1.065=85.18\text{ deg E}$$

2. 

$$t_{\text{diff}}=\frac{105}{6378\cos\phi}\times\frac{12\times3600}{\pi}\text{s}=256\text{ s}=4\text{ min }16\text{s}$$

$$t_{\text{ktm}}=8:35\text{ pm}-t_{\text{diff}}=8:30:44$$

Answer can be written as 8:31 pm or 8:30:44 pm.

3. Ravi has the same local time as Kathmandu. On his watch, however, his time zone is UTC+5:30. Thus, the difference will be $15-t_{\text{diff}}$ mins, which is 10 mins 44 seconds.

The two cities have the same longitude, so the star crosses both meridians at the same instant. As per his watch, therefore, the crossing will occur at $8:30:44 - 10\text{ min }44\text{ s} = 8:20$ pm, which is also 8:35 pm Nepal time minus the 15 minutes between the two time zones.

**Note:** the official solution gives $85.415^\circ$ E, 8:31:40 pm, 11 min 40 s and 8:16:40 pm. It multiplies the 105 km by $\cos\phi$ where an east-west distance has to be divided by it; the first three values follow from that. For Ravi's watch it also takes 15 minutes off the local time, 8:31:40, instead of off the watch time, 8:35. The answer boxes check the recalculated values.

---
