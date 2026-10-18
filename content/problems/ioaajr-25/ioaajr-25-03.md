---
id: ioaajr-25-03
title: Where is Theodor?
contest: IOAA-jr
year: 2025
round: Theory
topics: [Coordinates, Time, Spherical Astronomy]
difficulty: 2
answer: City 1 (Kutaisi); $\varphi = -10^\circ 38^\prime$, $L = 37^\circ 47^\prime \text{W}$
---

## Problem

![The four cities](/problems/ioaajr-25-03-pb.png)

Theodor is in a random city somewhere in the world. Using his knowledge of geography, he narrows down the possible locations to the four cities listed below. Then, on October $20^{\text{th}}$, he measures the time between sunrise and sunset and finds it to be $t=10^{\text{h}}42^{\text{m}}$.
Can you help him figure out which city he is in? Ignore atmospheric refraction and Sun's apparent size.

a) Compute the Sun's equatorial coordinates on that date. (Consider that the sun moves with constant velocity on the ecliptic from the autumn equinox onward)
b) Based on the measured daytime duration $t$, determine which of the four cities Theodor is in.
c) On this day, exactly at the moment when the Sun sets for Theodor, determine the geographical coordinates of the point on Earth where the Sun is directly overhead.

1) Kutaisi ($\varphi=42.27^{\circ}\text{N}$, $L=42.66^{\circ}\text{E}$)
2) Vassouras ($\varphi=22.41^{\circ}\text{S}$, $L=43.66^{\circ}\text{W}$)
3) Mumbai ($\varphi=18.96^{\circ}\text{N}$, $L=72.83^{\circ}\text{E}$)
4) Chorzów ($\varphi=50.31^{\circ}\text{N}$, $L=18.97^{\circ}\text{E}$)

## Hint



## Solution

a) Compute the Sun's equatorial coordinates on that date. (We consider that the Sun moves with constant velocity on the ecliptic).
On 22nd September, we can consider $\lambda_{S}=180^{\circ}$ (also $23^{\text{rd}}$ September)
$$\lambda_{S}=0^{\circ}/180^{\circ}+\frac{D}{365.25}\times360^{\circ}$$
where $D$ is the number of days between the chosen point and $20^{\text{th}}$ of October.
$$\lambda_{S}=207.6^{\circ}$$
$$\sin\delta=\sin\beta\cos\epsilon+\cos\beta\sin\epsilon\cos(90^{\circ}-\lambda)$$
$$\sin\delta=\sin\epsilon\sin\lambda \quad (\text{Since }\beta=0^{\circ})$$
$$\delta=-10^{\circ}38^{\prime}$$
$$\cos\alpha=\frac{\cos\lambda}{\cos\delta}$$
$$\alpha=13^{\text{h}}42^{\text{m}}$$

Note: We would give 75% for students computing $\alpha$ directly, considering constant velocity on the equator.
Note: We would give 25% for students using Euclidian geometry instead of spherical trigonometry.

b) Based on the measured daytime duration $t$, determine which of the four cities Theodor is in.
$$\cos(90^{\circ}-h)=\cos(90^{\circ}-\varphi)\cos(90^{\circ}-\delta)+\sin(90^{\circ}-\varphi)\sin(90^{\circ}-\delta)\cos H$$
$$\dots 0=\sin\varphi\sin\delta+\cos\varphi\cos\delta\cos H$$
$$\cos H=-\tan\varphi\tan\delta$$

Note: If students write the last formula directly, they receive the maximum.

$$t_{l}=H+12\text{h}+n-L+\eta+\text{D.S.T.}$$
but all are constants (we can consider $\eta$ constant for a day), so
$$\Delta t_{l}\approx\Delta H$$

Considering that the two solutions for $\cos x=a \text{ in}[0,2\pi]$ are $x=a$ and $x=2\pi-\arccos a$, that means $t = 2 \arccos(-\tan\varphi\tan\delta)$ (after conversion to hours)
$$t_{1}=10^{\text{h}}42^{\text{m}} \quad t_{2}=12^{\text{h}}35^{\text{m}} \quad t_{3}=11^{\text{h}}31^{\text{m}} \quad t_{4}=10^{\text{h}}16^{\text{m}}$$

Theodor is in city 1: Kutaisi

Note: We award full points for the calculation of both solutions for $H$ for each city and for calculating the time as their difference.

c) For the sun to be viewed as directly above ($h_{S}=90^{\circ}$) the condition is $\varphi=\delta$
$$\therefore\varphi=-10^{\circ}38^{\prime}$$
$$L=12\text{h}-T_{\text{GMT}}$$
$$T_{\text{GMT}}=H+12\text{h}-L$$
$$L=37^{\circ}47^{\prime}\text{W} \text{ or } 37^{\circ}1^{\prime}\text{W if using 23 sept.}$$

---
