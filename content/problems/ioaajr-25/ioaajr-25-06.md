---
id: ioaajr-25-06
title: The Flying Aquila
contest: IOAA-jr
year: 2025
round: Theory
topics: [Spherical astronomy, Time]
difficulty: 3
answer: a) 13h20m, b) 1 May, c) 14h12m (14h10m to 14h18m accepted)
---

## Problem

Radu is observing the night sky from Aveiro ($\varphi=40.67^{\circ}\text{N};$ $L=8.65^{\circ}\text{W}$) in the year 2024.
During his observations, he sees Altair ($\alpha_{\text{Altair}}=19^{\text{h}}51^{\text{m}};$ $\delta_{\text{Altair}}=8^{\circ}55^{\prime}50^{\prime\prime}$) rising at local solar time $T_{\text{Local,1}}=22:39:43$. Later, at local solar time $T_{\text{Local,2}}=02:42:58$ he observes that Altair and Arcturus ($\delta_{\text{Arcturus}}=19^{\circ}33^{\prime}6^{\prime\prime}$) are at the same altitude. The observations are made from sea level.
Ignore atmospheric effects.

a) Determine the sidereal time at the moment Altair rises.
b) Determine the current date (at the moment Altair rises). Ignore the equation of time, and consider that the right ascension of the Sun is increasing uniformly through the year, at a rate of $3^{\text{m}}56^{\text{s}}$ per day. The spring equinox occurs on March 21st.
c) Determine the right ascension of Arcturus. Take into account that Arcturus is in the Western hemisphere of the sky at $T_{\text{Local,2}}$.

Note: In your solution, please use the following notation: $a$ - altitude; $H$ - hour angle; $\delta$ - declination; $\alpha$ - right ascension

## Hint



## Solution

![spherical-triangle](/problems/ioaajr-25-06-pb.png)

a) Drawing of the spherical triangle: North Celestial Pole - Zenith - Star
Using the spherical law of cosines in the previous triangle:
$$\sin a_{\text{Altair}} = \sin\varphi\sin\delta_{\text{Altair}}+\cos\varphi\cos\delta_{\text{Altair}}\cos H_{\text{Altair}}$$

At its rising, neglecting horizon effects and refraction, the altitude of Altair is $a_{\text{Altair}}=0^{\circ}$
Therefore $\sin a_{\text{Altair}}=0$ and
$$\sin\varphi\sin\delta_{\text{Altair}}+\cos\varphi\cos\delta_{\text{Altair}}\cos H_{\text{Altair}}=0$$

This allows us to calculate Altair's hour angle
$$\cos H_{\text{Altair}}=-\tan\varphi\tan\delta_{\text{Altair}}$$
$$H_{\text{Altair}}=\pm6\text{h}31\text{m}$$

i.e. it will rise 6h31m before crossing meridian. When it is at meridian $T_{\text{sideral}}=\alpha_{\text{Altair}}=$ 19h51m
$$T_{\text{sideral}}=19\text{h}51\text{m}-6\text{h}31\text{m}=13\text{h}20\text{m}$$

b) When Altair rises, $T_{\text{local}}=22:39:43$ $H_{\text{Sun}}=10:39:43$
As sideral time is known $H_{\gamma}=13\text{h}20\text{m}$
$$\alpha_{\text{Sun}}=2\text{h}40\text{m}17\text{s}$$
40.75 days after $\gamma$
1st May

c) Since the change in $\alpha_{\text{Sun}}$ in the span of a few hours is negligible, we can claim that
$$\Delta T_{\text{Local}}\approx\Delta T_{\text{Sideral}}$$

Therefore, when the stars are at the same altitude:
$$T_{\text{Sideral,2}}\approx T_{\text{Sideral,1}}+T_{\text{Local,2}}-T_{\text{Local,1}}$$
$$=13\text{h}20\text{m}+2\text{h}43\text{m}-22\text{h}40\text{m}$$
$$=17\text{h}23\text{m}$$

The same reasoning as in part a) applied to both Arcturus and Altair allows us to write
$$\sin a_{\text{Altair}}=\sin\varphi\sin\delta_{\text{Altair}}+\cos\varphi\cos\delta_{\text{Altair}}\cos H_{\text{Altair}}$$
$$\sin a_{\text{Arcturus}}=\sin\varphi\sin\delta_{\text{Arcturus}}+\cos\varphi\cos\delta_{\text{Arcturus}}\cos H_{\text{Arcturus}}$$

Since $a_{\text{Altair}}=a_{\text{Arcturus}}$, we can equate the two expressions and solve for the hour angle of Arcturus:
$$\cos H_{\text{Arcturus}}=\frac{\sin\varphi\sin\delta_{\text{Altair}}+\cos\varphi\cos\delta_{\text{Altair}}\cos H_{\text{Altair}}^{\prime}-\sin\varphi\sin\delta_{\text{Arcturus}}}{\cos\varphi\cos\delta_{\text{Arcturus}}}$$

Solving this equation, we obtain:
$$H_{\text{Arcturus}}\in\{3\text{h}10\text{m}36\text{s};20\text{h}49\text{m}30\text{s}\}$$

Since Arcturus is in the western hemisphere of the sky, the valid solution is $H_{\text{Arcturus}}=3\text{h}10\text{m}36\text{s}$

Results between 3h9m and 3h12m should receive full marks. Since the sidereal time and the hour angle of Arcturus are both known, we can now calculate its right ascension:
$$\alpha_{\text{Arcturus}}=T_{\text{Sideral,2}}-H_{\text{Arcturus}}$$
$$\alpha_{\text{Arcturus}}\approx14\text{h}12\text{m}$$

Results between 14h10m and 14h18m should receive full marks.

---
