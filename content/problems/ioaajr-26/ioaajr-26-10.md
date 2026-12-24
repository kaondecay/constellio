---
id: ioaajr-26-10
title: Lost Voyage to Siam
contest: IOAA-jr
year: 2026
round: Theory
topics: [Celestial Navigation, Spherical Trigonometry, Coordinates]
difficulty: 3
answer: $(\phi, \lambda) = (8^{\circ}43^{\prime}19^{\prime\prime}, 102^{\circ}21^{\prime}31^{\prime\prime})$, $\theta = 11^{\text{h}}00^{\text{m}}48^{\text{s}}$; $a_{A} = 70^{\circ}52^{\prime}27^{\prime\prime}$, $SHA = 126^{\circ}52^{\prime}27^{\prime\prime}$; Nearest port: 14. Patani ($239.7 \text{ km}$); $\Delta a = 210^{\circ}43^{\prime}47^{\prime\prime}$, $\Delta RB = 83^{\circ}51^{\prime}20^{\prime\prime}$
numericAnswer: none
---

## Problem

In 1866, during the reign of King Rama IV of Siam, a British merchant vessel sailing from Rangoon to Bangkok through the Strait of Malacca was caught in severe storm. After several days of heavy seas and poor visibility, the ship had been driven far off course, and its position could no longer be reliably determined.

Most of the ship's navigation equipment had been damaged. The only instruments still functioning were a marine chronometer showing Greenwich Mean Time (GMT), sextants for measuring the altitudes of celestial objects, and peloruses for measuring their relative bearings. A relative bearing is the horizontal angle measured clockwise from the ship's heading to the horizontal projection of a celestial object, just as an azimuth is measured clockwise from north. Fortunately, The American Ephemeris and Nautical Almanac for the Year 1866, the ship's charts, and a list of port coordinates remained intact.

On 25 May 1866, during twilight, the sky briefly cleared and the horizon became visible. The captain decided to use celestial observations to determine the ship's position and then sail directly to the nearest port before the monsoon weather deteriorated again. The crew measured the altitudes and relative bearings of three bright stars.

Assume that all stellar observations were made simultaneously. The listed altitudes $h$ have already been corrected for dip and refraction (i.e. referred to the geocentric horizon). Express all angular answers in degrees-minutes-seconds (DMS) or hours-minutes-seconds (HMS), as appropriate. Decimal notation is not accepted unless otherwise specified.

The observational data, port data, and a map showing the ports around the Malay Peninsula and the Gulf of Thailand are provided on the pages following the problem questions.

**Questions**

(a) Using spherical trigonometry, derive a relation connecting each star's altitude $h$ to its equatorial coordinates $(\alpha, \delta)$, the ship's latitude $\phi$, and the local mean sidereal time (LMST) $\theta$. Take northern latitudes and eastern longitudes as positive. Apply this relation to the three stars. Determine $\phi$ and $\theta$. For that purpose you may take $x_{1}=\sin\phi$, $x_{2}=\cos\phi\sin\theta$ and $x_{3}=\cos\phi\cos\theta$, and then solve the resulting linear simultaneous equations. Hence determine the ship's longitude $\lambda$ using the Greenwich Mean Sidereal Time (GMST) $\theta_{0}$.

(b) Using the geographic coordinate of the ship $(\phi, \lambda)$ from part (a), determine the true azimuth of Arcturus $a_{A}$. Then use its measured relative bearing $RB_{A}$, measured clockwise from the ship's bow (ship's nose), from $0^{\circ}$ to $360^{\circ}$, to determine the ship's heading azimuth (SHA), measured clockwise from north to the ship, at the time of observation.

(c) Using the geographic coordinate of the ship from part (a), roughly mark the ship's estimated position on the map and identify a reasonable set of at least three candidate nearest ports. Calculate and compare the great-circle distances $D$ to these ports to identify the nearest one.

(d) Determine the initial azimuth $\Delta a$ from the ship to that port and the positive clockwise course alteration $\Delta RB$ from the ship's heading azimuth (SHA) from (b) required for the ship to head directly towards the port.

**Given Data and Observation**

At the time of observation on 25 May 1866, the marine chronometer read 12:00:00 GMT. From The Nautical Almanac for 1866, the corresponding Greenwich Mean Sidereal Time (GMST) is $\theta_{0}=4^{h}11^{m}21.99^{s}$.

Take the Earth's equatorial radius to be $R_{E}=6378.1\text{ km}$.

| Stars | Right Ascension ($\alpha$) | Declination ($\delta$) | Relative Bearing (RB) | Altitude ($h$) |
| :--- | :---: | :---: | :---: | :---: |
| Procyon | $7^{h}32^{m}17.24^{s}$ | $5^{\circ}33^{\prime}57.2^{\prime\prime}$ | $143^{\circ}30^{\prime}$ | $38^{\circ}13^{\prime}00^{\prime\prime}$ |
| Regulus | $10^{h}01^{m}14.02^{s}$ | $12^{\circ}37^{\prime}15.5^{\prime\prime}$ | $159^{\circ}30^{\prime}$ | $74^{\circ}51^{\prime}30^{\prime\prime}$ |
| Arcturus | $14^{h}09^{m}33.00^{s}$ | $19^{\circ}52^{\prime}54.0^{\prime\prime}$ | $304^{\circ}00^{\prime}$ | $43^{\circ}06^{\prime}00^{\prime\prime}$ |

**Port Data**

| Port No. | Name in 1866 | Present-day Location | $\phi$ | $\lambda$ |
| :---: | :--- | :--- | :---: | :---: |
| 1 | Paknam | Samut Prakan, Thailand | $13^{\circ}35^{\prime}56^{\prime\prime}$ | $100^{\circ}35^{\prime}46^{\prime\prime}$ |
| 2 | Paknam Rayong | Pak Nam Rayong, Thailand | $12^{\circ}39^{\prime}20^{\prime\prime}$ | $101^{\circ}16^{\prime}37^{\prime\prime}$ |
| 3 | Chantaboon | Chanthaburi, Thailand | $12^{\circ}36^{\prime}36^{\prime\prime}$ | $102^{\circ}06^{\prime}11^{\prime\prime}$ |
| 4 | Mergui | Myeik, Myanmar | $12^{\circ}27^{\prime}15^{\prime\prime}$ | $98^{\circ}36^{\prime}41^{\prime\prime}$ |
| 5 | Prachuap Khiri Khan | Prachuap Khiri Khan, Thailand | $11^{\circ}48^{\prime}45^{\prime\prime}$ | $99^{\circ}47^{\prime}49^{\prime\prime}$ |
| 6 | Koh Kong | Koh Kong, Cambodia | $11^{\circ}36^{\prime}54^{\prime\prime}$ | $102^{\circ}58^{\prime}59^{\prime\prime}$ |
| 7 | Ream | Ream, Cambodia | $10^{\circ}30^{\prime}00^{\prime\prime}$ | $103^{\circ}36^{\prime}36^{\prime\prime}$ |
| 8 | Paknam Chumphon | Pak Nam Chumphon, Thailand | $10^{\circ}27^{\prime}39^{\prime\prime}$ | $99^{\circ}14^{\prime}34^{\prime\prime}$ |
| 9 | Ha-tien | Ha Tien, Vietnam | $10^{\circ}22^{\prime}59^{\prime\prime}$ | $104^{\circ}29^{\prime}15^{\prime\prime}$ |
| 10 | Paknam Ranong | Ranong estuary, Thailand | $9^{\circ}57^{\prime}47^{\prime\prime}$ | $98^{\circ}35^{\prime}42^{\prime\prime}$ |
| 11 | Pak Phanang | Pak Phanang, Thailand | $8^{\circ}21^{\prime}05^{\prime\prime}$ | $100^{\circ}12^{\prime}04^{\prime\prime}$ |
| 12 | Junk Ceylon | Phuket, Thailand | $7^{\circ}52^{\prime}49^{\prime\prime}$ | $98^{\circ}23^{\prime}32^{\prime\prime}$ |
| 13 | Singora | Songkhla, Thailand | $7^{\circ}11^{\prime}56^{\prime\prime}$ | $100^{\circ}35^{\prime}42^{\prime\prime}$ |
| 14 | Patani | Pattani, Thailand | $6^{\circ}52^{\prime}10^{\prime\prime}$ | $101^{\circ}15^{\prime}02^{\prime\prime}$ |
| 15 | Bang Nara | Narathiwat, Thailand | $6^{\circ}25^{\prime}32^{\prime\prime}$ | $101^{\circ}49^{\prime}31^{\prime\prime}$ |
| 16 | Penang | George Town, Malaysia | $5^{\circ}24^{\prime}51^{\prime\prime}$ | $100^{\circ}19^{\prime}44^{\prime\prime}$ |
| 17 | Kuala Tringganu | Kuala Terengganu, Malaysia | $5^{\circ}19^{\prime}49^{\prime\prime}$ | $103^{\circ}08^{\prime}27^{\prime\prime}$ |
| 18 | Kuantan | Kuantan, Malaysia | $3^{\circ}48^{\prime}28^{\prime\prime}$ | $103^{\circ}19^{\prime}34^{\prime\prime}$ |
| 19 | Malacca | Melaka, Malaysia | $2^{\circ} 11^{\prime}23^{\prime\prime}$ | $102^{\circ}15^{\prime}00^{\prime\prime}$ |
| 20 | Singapore | Singapore | $1^{\circ}17^{\prime}23^{\prime\prime}$ | $103^{\circ}51^{\prime}00^{\prime\prime}$ |


![first-image](/problems/ioaajr-26-10-pb-1.png)
## Hint

## Solution

(a) From the spherical law of cosines as seen in Figure 10.5 and using the hour angle at ship's position to be $H=\theta-\alpha$, we get
$$\sin h=\sin\delta\sin\phi+\cos\phi\cos\delta\cos(\theta-\alpha)$$
$$=\sin\delta\sin\phi+\cos\delta\cos\phi(\sin\theta\sin\alpha+\cos\theta\cos\alpha)$$
$$=(\sin\delta)[\sin\phi]+(\sin\alpha\cos\delta)[\cos\phi\sin\theta]+(\cos\alpha\cos\delta)[\cos\phi\cos\theta].$$

![first-image](/problems/ioaajr-26-10-sol-1.png)

This equation can be rearranged to form a system of three linear equations of three unknowns:
$$\begin{cases}\sin h_{P}=\sin\delta_{P}\cdot(\sin\phi)+\sin\alpha_{P}\cos\delta_{P}\cdot(\cos\phi\sin\theta)+\cos\alpha_{P}\cos\delta_{P}\cdot(\cos\phi\cos\theta),\\ \sin h_{R}=\sin\delta_{R}\cdot(\sin\phi)+\sin\alpha_{R}\cos\delta_{R}\cdot(\cos\phi\sin\theta)+\cos\alpha_{R}\cos\delta_{R}\cdot(\cos\phi\cos\theta),\\ \sin h_{A}=\sin\delta_{A}\cdot(\sin\phi)+\sin\alpha_{A}\cos\delta_{A}\cdot(\cos\phi\sin\theta)+\cos\alpha_{A}\cos\delta_{A}\cdot(\cos\phi\cos\theta).\end{cases}$$
Hence, the system of equations above may be rewritten as
$$\begin{cases}H_{1}=a_{11}\cdot x_{1}+a_{12}\cdot x_{2}+a_{13}\cdot x_{3},\\ H_{2}=a_{21}\cdot x_{1}+a_{22}\cdot x_{2}+a_{23}\cdot x_{3},\\ H_{3}=a_{31}\cdot x_{1}+a_{32}\cdot x_{2}+a_{33}\cdot x_{3},\end{cases}$$
where $x_{1}=\sin\phi$, $x_{2}=\cos\phi\sin\theta$ and $x_{3}=\cos\phi\cos\theta$.
Solving gives:
$$\sin\phi=x_{1}\Rightarrow\phi=8^{\circ}43^{\prime}19^{\prime\prime}$$
$$\tan\theta=\frac{x_{2}}{x_{3}}\Rightarrow\theta=11^{h}00^{m}48^{s}$$
$$\lambda=(\theta-\theta_{0})\cdot\frac{15^{\circ}}{h}=102^{\circ}21^{\prime}31^{\prime\prime}$$
The ship's position is thus $(\phi,\lambda)=(8^{\circ}43^{\prime}19^{\prime\prime},102^{\circ}21^{\prime}31^{\prime\prime})$.

(b) From Arcturus's declination $\delta_{A}$, observed altitude $h_{A}$, and the ship's latitude $\phi$ as seen in Figure 10.7, its true azimuth $a_{A}$ can be obtained from the spherical law of cosines:
$$\sin\delta_{A}=\sin\phi\sin h_{A}+\cos\phi\cos h_{A}\cos a_{A},$$
$$\cos a_{A}=\frac{\sin\delta_{A}-\sin\phi\sin h_{A}}{\cos\phi\cos h_{A}}\Rightarrow a_{A}=70^{\circ}52^{\prime}27^{\prime\prime}$$
![first-image](/problems/ioaajr-26-10-sol-2.png)

Since relative bearing is measured clockwise from the ship's bow, the true azimuth of ship's heading $SHA$ can be determined by
$$SHA=a_{A}-RB_{A}=-233^{\circ}07^{\prime}33^{\prime\prime}\equiv 126^{\circ}52^{\prime}27^{\prime\prime}$$

(c) Using the ship's coordinates $(\phi,\lambda)=(8^{\circ}43^{\prime}19^{\prime\prime},102^{\circ}21^{\prime}31^{\prime\prime})$ and the port coordinates listed in the Table 10.2, we can approximately mark the ship's location on the map as shown in Figure 10.10. The set of candidate nearest ports can be roughly determined and then the distance $D$ from the ship to a specific port can be calculated by the following equations where $d$ is the angular distance on the Earth as shown in Table 10.9. From the table, the nearest port is 14. Patani at 239.7 km from the ship. To calculate the distances, we use
$$\cos d=\sin\phi\sin\phi_{port}+\cos\phi\cos\phi_{port}\cos(\lambda-\lambda_{port}),$$
$$D=R_{E}\times d^{rad}$$

![first-image](/problems/ioaajr-26-10-sol-3.png)

| No. | Port Name | Distance $D$ (km) |
| :---: | :--- | :---: |
| 14 | Patani | 239.7 |
| 7 | Ream | 240.9 |
| 11 | Pak Phanang | 241.1 |
| 13 | Singora | 258.0 |
| 15 | Bang Nara | 262.3 |
| 9 | Ha-tien | 298.0 |

(d) Using the geographic coordinates of the ship from part (a) and those of the nearest port, Patani, from Table 10.2, the initial azimuth $\Delta a$ from the ship to the port, can be calculated using the following spherical trigonometric relations, where $\Delta a^{\prime}$ is the horizontal angle measured anticlockwise from geographic north to the port:
$$\sin\phi_{port}=\sin\phi\cos d+\cos\phi\sin d\cos\Delta a^{\prime},$$
$$\cos\Delta a^{\prime}=\frac{\sin\phi_{port}-\sin\phi\cos d}{\cos\phi\sin d}\Rightarrow\Delta a^{\prime}=149^{\circ}16^{\prime}13^{\prime\prime}.$$
The initial azimuth from the ship to the port is $\Delta a=360^{\circ}-\Delta a^{\prime}=210^{\circ}43^{\prime}47^{\prime\prime}$.
The required course alteration $\Delta RB$ is therefore
$$\Delta RB=\Delta a-SHA=210^{\circ}43^{\prime}47^{\prime\prime}-126^{\circ}52^{\prime}27^{\prime\prime}=83^{\circ}51^{\prime}20^{\prime\prime}.$$

![first-image](/problems/ioaajr-26-10-sol-4.png)
