
---
id: ioaajr-23-03

title: Unresolved Binary Star

contest: IOAA-jr

year: 2023

round: Theory

topics: [Magnitudes, Binaries and Variables, Photometry]

difficulty: 2

answer: $1.89 \approx 1.9$ mag

numericAnswer: 1.897

numericUnit: mag

numericToleranceAbs: 0.05

---

## Problem

An unresolved binary star consists of two members whose apparent magnitudes are $m_1=2.0$ mag and $m_2=4.5$ mag. What is the combined apparent magnitude of this binary system?

![Tux, the Linux mascot](/problems/ioaajr-23-03-pb-1.png)


## Hint



## Solution

The apparent magnitude of a star is defined as:

$$m=-2.5\log_{10}\left(\frac{F_x}{F_{x,0}}\right).$$

We solve for the flux $F_x$ and we add the fluxes corresponding to each star, obtaining the relation:

$$m_b=-2.5\log_{10}(10^{-0.4m_1}+10^{-0.4m_2})=1.89\approx1.9\text{ mag.}$$
