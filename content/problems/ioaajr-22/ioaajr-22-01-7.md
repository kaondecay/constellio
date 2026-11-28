---
id: ioaajr-22-01-7
title: Grid 7. Balls Suspended inside a Terrestrial Satellite
contest: IOAA-jr
year: 2022
round: Theory
topics: [Gravitation, Orbital Mechanics]
difficulty: 3
answer: $T_{(a)}=0$; $T_{(b)}=3K\frac{mMd}{r^{3}}>0$; $T_{(c)}=3K\frac{mMd}{r^{3}}>0$; $T_{(d)}=0$
---

## Problem

Grid 7. Balls Suspended inside a Terrestrial Satellite
An artificial satellite evolves around the Earth in a circular orbit with radius r, permanently maintaining the same orientation towards the Earth, as shown in the drawing in figure 1. Inside the satellite are suspended, by very light wires, four identical spherical balls, each with mass m, such that the balls (b) and (c) are symmetrical to the ball (a), the balls (a) and (d) are symetrical to the ball (c), and the difference of their distances to the center of the Earth is $\Delta r=2d.$
Given: M the mass of the Earth; K- gravitational attraction constant.
The tension in each suspension wire, is:
a) $T_{(a)}=0;$ $T_{(b)}=3K\frac{mMd}{r^{3}}>0;$ $T_{(c)}=3K\frac{mMd}{r^{3}}>0;$ $T_{(d)}=0;$
b) $T_{(a)}=K\frac{mMd}{r^{3}};$ $T_{(b)}=K\frac{mMd}{r^{3}}>0;$ $T_{(c)}=K\frac{mMd}{r^{3}}>0;$ $T_{(d)}=K\frac{mMd}{r^{3}}:$
c) $T_{(a)}=3K\frac{mMd}{r^{3}}>0;$ $T_{(b)}=0;$ $T_{(c)}=0;$ $T_{(d)}=3K\frac{mMd}{r^{3}}>0;$
d) $T_{(a)}=2K\frac{mMd}{r^{3}}>0;$ $T_{(b)}=2K\frac{mMd}{r^{3}}>0;$ $T_{(c)}=2K\frac{mMd}{r^{3}}>0;$ $T_{(d)}=2K\frac{mMd}{r^{3}}>0$ .

![Tux, the Linux mascot](/problems/ioaajr-22-01-7-pb-1.png)

## Hint

## Solution

The orientation of the spacecraft being constant, and it is, as a whole, a rigid solid body, means that all points belonging to the spacecraft move around the Earth at the same angular velocity, $\omega$, whose expression is obtained as follows:

$$F_{ag(NC)}=K\frac{m_{(NC)}M}{r^{2}}=m_{(NC)}\omega^{2}r; \quad \omega^{2}=K\frac{M}{r^{3}}$$

The centripetal accelerations of the three suspended balls are:

$$a_{cp(a)}=\omega^{2}r; \quad a_{cp(b)}=\omega^{2}(r-d); \quad a_{cp(c)}=\omega^{2}(r+d); \quad a_{cp(d)}=\omega^{2}r=a_{cp(a)}.$$

Assuming that all the suspension wires are tensioned, then, for each ball, the resultant of the gravitational pull force with the tension in the respective suspension wire is the centripetal force responsible for the circular motion of each ball.
Results that:

- for the ball (a):

$$\vec{F}_{cp(a)}=\vec{F}_{ag(a)}+\vec{T}_{(a)}; \quad F_{cp(a)}=F_{ag(a)}-T_{(a)}; \quad T_{(a)}=F_{ag(a)}-F_{cp(a)};$$

$$F_{ag(a)}=K\frac{mM}{r^{2}}; \quad F_{cp(a)}=ma_{cp(a)}=m\omega^{2}r; \quad \omega^{2}=K\frac{M}{r^{3}}; \quad F_{cp(a)}=ma_{cp(a)}=K\frac{mM}{r^{2}};$$

$$T_{(a)}=K\frac{mM}{r^{2}}-K\frac{mM}{r^{2}}$$

$$T_{(a)}=0,$$

which means that the suspension wire of the ball (a) is not tensioned, so that the ball (a) is in a weightless state;

- for the ball (b):

$$\vec{F}_{cp(b)}=\vec{F}_{ag(b)}+\vec{T}_{(b)}; \quad F_{cp(b)}=F_{ag(b)}-T_{(b)}; \quad T_{(b)}=F_{ag(b)}-F_{cp(b)};$$

$$F_{ag(b)}=K\frac{mM}{(r-d)^{2}}=K\frac{mM}{r^{2}(1-\frac{d}{r})^{2}}=K\frac{mM}{r^{2}}\left(1-\frac{d}{r}\right)^{-2};$$

$$d\ll r; \quad \left(1-\frac{d}{r}\right)^{-2}\approx1+2\cdot\frac{d}{r};$$

$$F_{ag(b)}=K\frac{mM}{r^{2}}\left(1+2\cdot\frac{d}{r}\right);$$

$$F_{cp(b)}=ma_{cp(b)}; \quad a_{cp(b)}=\omega^{2}(r-d); \quad F_{cp(b)}=m\omega^{2}(r-d)$$

$$\omega^{2}=K\frac{M}{r^{3}}; \quad F_{cp(b)}=K\frac{mM}{r^{3}}(r-d);$$

$$T_{(b)}=K\frac{mM}{r^{2}}\left(1+2\cdot\frac{d}{r}\right)-K\frac{mM}{r^{3}}(r-d)=K\frac{mM}{r^{2}}+2K\frac{mMd}{r^{3}}-K\frac{mM}{r^{2}}+K\frac{mMd}{r^{3}};$$

$$T_{(b)}=3K\frac{mMd}{r^{3}}\ne0; \quad T_{(b)}=3K\frac{mMd}{r^{3}}>0,$$

which means that the ball suspension wire (b) is tensioned so that the ball (b) is not weightless;

- for the ball (c):

$$\vec{F}_{cp(c)}=\vec{F}_{ag(c)}+\vec{T}_{(c)}; \quad F_{cp(c)}=F_{ag(c)}+T_{(c)}; \quad T_{(c)}=F_{cp(c)}-F_{ag(c)};$$

$$F_{ag(c)}=K\frac{mM}{(r+d)^{2}}=K\frac{mM}{r^{2}(1+\frac{d}{r})^{2}}=K\frac{mM}{r^{2}}\left(1+\frac{d}{r}\right)^{-2};$$

$$d\ll r; \quad \left(1+\frac{d}{r}\right)^{-2}\approx1-2\cdot\frac{d}{r};$$

$$F_{ag(c)}=K\frac{mM}{r^{2}}\left(1-2\cdot\frac{d}{r}\right);$$

$$F_{cp(c)}=ma_{cp(c)}; \quad a_{cp(c)}=\omega^{2}(r+d); \quad F_{cp(c)}=m\omega^{2}(r+d);$$

$$\omega^{2}=K\frac{M}{r^{3}}; \quad F_{cp(c)}=K\frac{mM}{r^{3}}(r+d);$$

$$T_{(c)}=K\frac{mM}{r^{3}}(r+d)-K\frac{mM}{r^{2}}\left(1-2\cdot\frac{d}{r}\right)=K\frac{mM}{r^{2}}+K\frac{mMd}{r^{3}}-K\frac{mM}{r^{2}}+2K\frac{mMd}{r^{3}};$$

$$T_{(c)}=3K\frac{mMd}{r^{3}}\ne0; \quad T_{(c)}=3K\frac{mMd}{r^{3}}>0,$$

which means that the ball suspension wire (c) is tensioned so that the ball (c) is not weightless;

- for the ball (d):

$$\vec{F}_{cp(d)}=\vec{F}_{ag(d)}+\vec{T}_{(d)}; \quad F_{cp(d)}=F_{ag(d)}+T_{(d)}; \quad T_{(d)}=F_{cp(d)}-F_{ag(d)};$$

$$F_{ag(d)}=K\frac{mM}{r^{2}}; \quad F_{cp(d)}=ma_{cp(d)}=m\omega^{2}r; \quad \omega^{2}=K\frac{M}{r^{3}}; \quad F_{cp(d)}=ma_{cp(d)}=K\frac{mM}{r^{2}};$$

$$T_{(d)}=K\frac{mM}{r^{2}}-K\frac{mM}{r^{2}}$$

$$T_{(d)}=0,$$

which means that the suspension wire of the ball (d) is not tensioned, so that the ball (d) is in a weightless state.
