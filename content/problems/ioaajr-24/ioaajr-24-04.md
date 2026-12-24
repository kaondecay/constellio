---

id: ioaajr-24-04

title: Distance to a Cepheid Variable

contest: IOAA-jr

year: 2024

round: Theory

topics: [Magnitudes, Distance Ladder, Binaries and Variables]

difficulty: 3

answer: $M = -6.25\log P - 1.5$; $d_{\text{var}} = 29.92\text{ Mpc}$

numericParts: [{"label": {"en": "2. Distance to the Cepheid", "ro": "2. Distanța până la cefeidă"}, "value": 29.9, "unit": "Mpc"}]

---



## Problem



In Cosmology, Cepheid variables are called standard candles as they can be used to estimate distances. Edwin Hubble used these standard candles to settle the Shapley-Curtis debate by measuring the distance to the Andromeda Galaxy. Cepheid variables are variable stars whose brightness vary periodically. Henrietta Leavitt discovered the relation between the periodicity and average luminosity of these stars, and this relation can be used to derive the equation linking Absolute magnitude and Period. For Cepheid variables, Luminosity($L$) varies with Period($P$) as $L\propto P^{2.5}$, where $P$ is in days.

1. Find the relation between Absolute Magnitude ($M$) and $P$ for this type of variable stars.
2. You might notice that it is a linear equation between $M$ and a function of $P$. If the unknown constant of the given equation is $-1.5\text{ mag}$, then find the distance to the given Cepheid Variable.

![something](/problems/ioaajr-24-04-pb-1.png)

## Hint







## Solution



1. $L\propto P^{2.5}\rightarrow L=KP^{2.5}$, taking log on both side then

$$\log L=\log K+2.5\log P$$

$$\log L=\log F+\log 4+\log \pi+2\log r$$

$$m_{1}-m_{2}=-2.5\log\left(\frac{F_{1}}{F_{2}}\right)$$

For ease of calculation we can use Vega as reference star and $m$ be apparent magnitude of cepheid variable then

$$\frac{-m}{2.5}=\log F_{1}-\log F_{o}$$

$$m=M+5\log\left(\frac{r}{10\text{pc}}\right)$$

Solving these equation we get,

$$M=-6.25\log P+C$$

where $C=-2.5(\log K-\log 4-\log F_{o}-\log \pi)+5\log 10$

2. So for above equation of magnitude luminosity relation $C=-1.5$, we suppose, $m$ is the average magnitude for luminosity, $\frac{1}{2}(L_{\max}+L_{\min})$. 

Now

$$m-m_{\text{ref}}=-2.5\log\left(\frac{\frac{1}{2}(L_{1}+L_{2})}{L_{\text{ref}}}\right)$$

$$m-m_{\text{ref}}=2.5\log 2-2.5\log\left(\frac{L_{1}+L_{2}}{L_{\text{ref}}}\right)$$

$$m=m_{\text{ref}}+2.5\log 2-2.5\log\left(\frac{L_{1}+L_{2}}{L_{\text{ref}}}\right)$$

$$\frac{L_{\text{tot}}}{L_{\text{ref}}}=\left(\frac{L_{1}+L_{2}}{L_{\text{ref}}}\right)=\left(\frac{L_{1}}{L_{\text{ref}}}+\frac{L_{2}}{L_{\text{ref}}}\right)=(10^{-0.4m_{1}}+10^{-0.4m_{2}})10^{0.4m_{\text{ref}}}$$

Now substituting the values,

$$m=2.5\cdot \log 2-2.5\cdot \log(10^{-\frac{2}{5}m_{1}}+10^{-\frac{2}{5}m_{2}})$$

From graph $m_{\max}=28$ and $m_{\min}=22$ thus $m=22.75$ and period is 20 days.

So, using the Absolute magnitude relation with period we obtained above we can write $M=-9.63$

Substitute the value in this equation

$$m=M+5\log\left(\frac{r}{10\text{pc}}\right)$$

we get, $r=29.92\text{ Mpc}$.

---
