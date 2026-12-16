---
id: usaaao-21-r1-g-16
title: Chicago civil time from local sidereal time
contest: USAAAO
year: 2021
round: First Round
topics: [Time]
difficulty: 3
answer: e
---

## Problem

On a certain day, when it is 0h UT, the sidereal time of the Prime Meridian is 5h 56min 9.4s. For this day, with start and end based on UT, find the civil time of Chicago, whose longitude and time zone are respectively $87.65004722^\circ$ W and UT$-$6, when the sidereal time there is 20h. The difference between solar time and sidereal time **SHOULD** be accounted for.

a) 14h 1min 32s
b) 13h 26min 17s
c) 14h 36min 47s
d) 14h 0min 43s
e) 13h 51min 11s

## Solution

Chicago's longitude in time units is $87.65004722/15 = 5.84333648$ h west. When the local sidereal time in Chicago is 20h, the sidereal time at the Prime Meridian is

$$(20 + 5.84333648) - 24 = 1.84333648\ \text{h}$$

At 0h UT it was $5.935944$ h, so the elapsed sidereal interval is

$$\Delta T_{sid} = 1.843336 - 5.935944 + 24 = 19.907392\ \text{h}$$

Converting to solar time,

$$\Delta T = 19.907392 \times \frac{23.934470}{24} \approx 19.8530\ \text{h} = 19^h\,51^m\,11^s$$

This is the UT of the event. In Chicago (UT$-$6) the civil time is $13^h\,51^m\,11^s$.
