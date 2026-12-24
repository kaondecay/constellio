---
id: ioaajr-22-01-9
title: Grid 9. The Moon, seen on the way to the Moon
contest: IOAA-jr
year: 2022
round: Theory
topics: [Magnitudes, Photometry]
difficulty: 2
answer: $r \approx 568.88 \text{ km}$
numericRange: [510, 575]
---

## Problem

Grid 9. The Moon, seen on the way to the Moon
The Moon, whose linear diameter is $d=3~436~km,$ at Earth in the distance $r_{0}=348~000~km,$ has the apparent magnitude $m_{0}=-12.7.$ The apparent magnitude of the Sun, seen from Earth, is $m_{s}=-26.84.$
The distance, r, from the Moon, where a cosmonaut is, on the way of his spaceship to the Moon, the brightness of the Moon should be the same as the brightness of the Sun seen from Earth, is:
a) $r\approx675.25~km;$ b) $r\approx568.88~km;c)$ $r\approx763.23~km;d)$ $r\approx837.44~km.$

## Hint

## Solution

**Note:** The statement gives $r_0 = 348\,000$ km, but the solution uses $384\,000$ km, the real Earth-Moon distance; two digits were probably swapped in the statement. With $348\,000$ km the result is $\approx 517$ km, which is not among the choices. The answer box accepts both this value and the official one.

![Tux, the Linux mascot](/problems/ioaajr-22-01-9-sol-1.png)

The approach of the cosmonaut to the Moon must be such that it determines a variation of the apparent magnitude of the Moon:

$$\Delta m=m-m_{0}=m_{s}-m_{0}=-26.84-(-12.7)=-14.14$$

so that the apparent magnitude of the Moon, viewed from this new distance, is:

$$m=m_{0}+\Delta m=m_{s}=-26.84;$$

$$\Delta m=m_{s}-m_{0}=-26.84+12.7=-14.14.$$

Knowing that the luminous intensity, I, of a star, in particular of the Moon, is:

$$I=\frac{\phi}{\Omega}=\frac{L}{\Omega}=\frac{W}{t\cdot\Omega}$$

that is, the energy flow emitted by the star, the Moon, in the unit of solid angle, then:

$$\Omega=\frac{A}{\Delta^{2}}; \quad A=\Omega\cdot\Delta^{2}; \quad \phi=I\cdot\Omega; \quad E=\frac{\phi}{A}=\frac{I\cdot\Omega}{\Omega\cdot\Delta^{2}}=\frac{I}{\Delta^{2}}; \quad E=\frac{L}{4\pi\Delta^{2}}$$

According to Pogson's formula, if $E_{0}$ and respectively E are the brightnesses of the Moon, corresponding to the initial $(r_{0})$ and respectively the final distances (r), shown in the drawing in figure 1, it results:

$$\log\frac{E}{E_{0}}=-0.4\cdot(m-m_{0})=\log 10^{-0.4(m-m_{0})}; \quad E_{0}=\frac{I}{r_{0}^{2}}; \quad E=\frac{I}{r^{2}}$$

where I is the luminous intensity of the Moon;

$$\log\frac{r_{0}^{2}}{r^{2}}=\log 10^{-0.4(m-m_{0})};$$

$$2\log\frac{r_{0}}{r}=-0.4\cdot\Delta m; \quad \log\frac{r_{0}}{r}=0.2\cdot14.14=2.828=\log 10^{2.828};$$

$$\frac{r_{0}}{r}=10^{2.828}; \quad r=\frac{r_{0}}{10^{2.828}}$$

$$x=10^{2.828}; \quad \log x=2.828; \quad x\approx675;$$

$$r=\frac{r_{0}}{10^{2.828}}; \quad 10^{2.828}\approx675;$$

$$r=\frac{r_{0}}{675}=\frac{384000\text{ km}}{675}\approx568.88\text{ km}.$$

this is the distance from which the Moon should be viewed, so that its brightness is the same as the brightness of the Sun, seen from Earth.
