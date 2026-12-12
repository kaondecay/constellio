
---
id: ioaajr-23-07

title: Parallax and Proper Motion

contest: IOAA-jr

year: 2023

round: Theory

topics: [Distance Ladder, Spherical astronomy, Spectroscopy]

difficulty: 3

answer: $139.87$ km/s

---

## Problem

The parallax of Barnard’s star is 0.552 arcseconds and its proper motion is μ=10.31arcseconds/year. From its spectrum, an observer noticed that the absorption line Hα is seen at 656.044 nm instead of 656.281nm. What is the total speed of the Barnard’s star relative to this observer?

![Tux, the Linux mascot](/problems/ioaajr-23-07-pb-1.png)

## Hint



## Solution

Based on the information given we can extract the radial and the transverse velocity of Barnard’s star. The radial velocity is evaluated through the doppler shift, due to the low values, we can use the non-relativistic formula:

$$v_r=\frac{\Delta\lambda}{\lambda}c=\frac{656.044-656.281}{656.281}\times2.998\times10^5=-108.27\text{ km/s.}$$

For the tangential velocity, we need first to evaluate the radial distance. Starting from the parallax, we find that the distance is

$$d=\frac{1}{0.552}=1.81\text{ pc},$$

as it moves 10.31 arcseconds/year, this corresponds to a tangential velocity of:

$$v_t=\mu d=\frac{10.31}{206265}\times1.81\times3.086\times10^{13}\times\frac{1}{365.2422\times24\times3600}=88.55\text{ km/s.}$$

The speed can be evaluated through Pythagorean theorem:

$$v=\sqrt{(108.27^2+88.55^2)}=139.87\text{ km/s.}$$
