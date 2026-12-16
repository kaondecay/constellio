---
id: ioaajr-26-11
title: A Detour through Two Elliptical Orbits
contest: IOAA-jr
year: 2026
round: Theory
topics: [Orbital Mechanics, Hohmann Transfer, Bi-Elliptic Transfer]
difficulty: 3
answer: $\Delta v_{H,1} = \sqrt{\frac{GM}{r_{1}}}\left(\sqrt{\frac{2\eta}{1+\eta}}-1\right)$; $\Delta v_{H,2} = \sqrt{\frac{GM}{\eta r_{1}}}\left(1-\sqrt{\frac{2}{1+\eta}}\right)$; $C_{H} = \sqrt{\frac{GM}{r_{1}}}\left(1-\frac{1}{\sqrt{\eta}}\right)\left(\sqrt{\frac{2}{1+\eta}}(1+\sqrt{\eta})-1\right)$, $t_{H} = \pi\sqrt{\frac{(1+\eta)^{3}r_{1}^{3}}{8GM}}$; $\Delta v_{B,1} = \sqrt{\frac{GM}{r_{1}}}\left(\sqrt{\frac{2\xi}{1+\xi}}-1\right)$, $\Delta V = \sqrt{\frac{GM}{\xi r_{1}}}\left(\sqrt{\frac{2\eta}{\eta+\xi}}-\sqrt{\frac{2}{1+\xi}}\right)$, $\Delta v_{B,2} = \sqrt{\frac{GM}{\eta r_{1}}}\left|\sqrt{\frac{2\xi}{\eta+\xi}}-1\right|$; $C_{B}$ expressions; $\xi = 20.000$ lowest cost (less than Hohmann); $\frac{t_{B}}{t_{H}} = 4.740$
---

## Problem

A spacecraft initially moves in a circular orbit of radius $r_{1}$ around a planet of mass $M$. It is to be transferred to a circular orbit of radius $r_{2}=\eta r_{1}$, where $\eta>1$. Two possible routes are considered.

1. **Hohmann Transfer**
- At point $A_{1}$, the spacecraft makes a tangential velocity change of magnitude $\Delta v_{H,1}$, entering a transfer elliptical orbit.
- It follows this orbit to its first apoapsis, point $A_{2}$, at distance $r_{2}$ from the planet.
- At $A_{2}$, it makes another tangential velocity change of magnitude $\Delta v_{H,2}$ to enter the final circular orbit.

![first-image](/problems/ioaajr-26-11-pb-1.png)

2. **Bi-Elliptic Transfer**
- At point $A_{1}$, the spacecraft makes a tangential velocity change of magnitude $\Delta v_{B,1}$, entering the first intermediate elliptical orbit.
- It follows this orbit to its first apoapsis, point $B$, at distance $R=\xi~r_{1}$ from the planet, where $\xi>1$.
- At $B$, it makes another tangential velocity change of magnitude $\Delta V$, entering the second intermediate elliptical orbit, which has $B$ as one of its apsides.
- It follows this orbit to its other apsis, point $A_{2}$, at distance $r_{2}$, where a final tangential velocity change of magnitude $\Delta v_{B,2}$ places it in the final circular orbit.

For an external bi-elliptic transfer, $r_{1}<r_{2}<R$. For an internal bi-elliptic transfer, $r_{1}<R<r_{2}$.

![first-image](/problems/ioaajr-26-11-pb-2.png)

Assume that all orbits are coplanar and traversed in the same direction. All impulses are instantaneous, the spacecraft mass is negligible, and the only force between impulses is the planet's gravity.

The total cost of a transfer is the sum of the magnitudes of the velocity changes produced by its impulses:
1. For the Hohmann transfer, $C_{H}=\Delta v_{H,1}+\Delta v_{H,2}$.
2. For the bi-elliptic transfer, $C_{B}=\Delta v_{B,1}+\Delta V+\Delta v_{B,2}$.

**11.1 The Hohmann Transfer**

(a) Determine the required speed change $\Delta v_{H,1}$ in terms of $M$, $r_{1}$, $\eta$, and fundamental constants.

(b) Determine the required speed change $\Delta v_{H,2}$ in terms of $M$, $r_{1}$, $\eta$, and fundamental constants.

(c) Determine the total cost $C_{H}$ and the transfer time $t_{H}$ in terms of $M$, $r_{1}$, $\eta$, and fundamental constants.

**11.2 The Bi-Elliptic Transfer**

(d) Determine the speed changes $\Delta v_{B,1}$, $\Delta V$, and $\Delta v_{B,2}$ in terms of $M$, $r_{1}$, $\eta$, $\xi$, and fundamental constants.

(e) Determine the total cost $C_{B}$ in terms of $M$, $r_{1}$, $\eta$, $\xi$, and fundamental constants for each case:
- $1<\xi<\eta$
- $\xi>\eta$.

Moreover, if $1<\xi<\eta$, show that
$$C_{B}=C_{H}(r_{1},R)+C_{H}(R,r_{2}),$$
where $C_{H}(a,b)$ is the total cost of a Hohmann transfer from radius $a$ to radius $b>a$.

(f) Prove that the Hohmann transfer has a lower cost than any internal bi-elliptic transfer.

(g) Now assume that $\eta=15.000$. Compute the ratio $\frac{C_{B}}{C_{H}}$ for $\xi=16.000$, $\xi=18.000$, and $\xi=20.000$. Which choice of $\xi$ has the lowest cost? Does the bi-elliptic transfer with this value of $\xi$ cost more or less than the Hohmann transfer?

(h) From part (g), let $t_{B}$ be the transfer time for the bi-elliptic transfer with the least cost among the three choices. Compute the ratio $\frac{t_{B}}{t_{H}}$, where $t_{H}$ is the transfer time of the Hohmann transfer.

## Hint

## Solution

(a) Note that the orbital speed $v_{1}$ of the inner circular orbit is
$$v_{1}=\sqrt{\frac{GM}{r_{1}}}.$$
The transfer ellipse has semi-major axis $a_{H}=\frac{r_{1}+r_{2}}{2}=\frac{1+\eta}{2}r_{1}$. Using the vis-viva equation at point $A_{1}$ immediately after the first impulse,
$$(v_{1}+\Delta v_{H,1})^{2}=GM\left(\frac{2}{r_{1}}-\frac{1}{a_{H}}\right)=\frac{GM}{r_{1}}\left(\frac{2\eta}{1+\eta}\right)$$
Consequently,
$$\Delta v_{H,1}=(v_{1}+\Delta v_{H,1})-v_{1}=\sqrt{\frac{GM}{r_{1}}}\left(\sqrt{\frac{2\eta}{1+\eta}}-1\right)$$

(b) The orbital speed $v_{2}$ of the outer circular orbit is
$$v_{2}=\sqrt{\frac{GM}{r_{2}}}=\sqrt{\frac{GM}{\eta r_{1}}}.$$
Using the vis-viva equation at point $A_{2}$ immediately before the second impulse, we get
$$(v_{2}-\Delta v_{H,2})^{2}=GM\left(\frac{2}{r_{2}}-\frac{1}{a_{H}}\right)=\frac{GM}{\eta~r_{1}}\left(\frac{2}{1+\eta}\right)$$
Hence,
$$\Delta v_{H,2}=v_{2}-(v_{2}-\Delta v_{H,2})=\sqrt{\frac{GM}{\eta r_{1}}}\left(1-\sqrt{\frac{2}{1+\eta}}\right)$$

(c) The total cost is
$$C_{H}=\Delta v_{H,1}+\Delta v_{H,2}=\sqrt{\frac{GM}{r_{1}}}\left(\left(\sqrt{\frac{2\eta}{1+\eta}}-1\right)+\frac{1}{\sqrt{\eta}}\left(1-\sqrt{\frac{2}{1+\eta}}\right)\right)$$
$$=\sqrt{\frac{GM}{r_{1}}}\left(\sqrt{\frac{2}{1+\eta}}\left(\sqrt{\eta}-\frac{1}{\sqrt{\eta}}\right)-\left(1-\frac{1}{\sqrt{\eta}}\right)\right)$$
$$=\sqrt{\frac{GM}{r_{1}}}\left(1-\frac{1}{\sqrt{\eta}}\right)\left(\sqrt{\frac{2}{1+\eta}}(1+\sqrt{\eta})-1\right)$$
The transfer time is half the period of the transfer elliptical orbit:
$$t_{H}=\frac{1}{2}\left(2\pi\sqrt{\frac{a_{H}^{3}}{GM}}\right)=\pi\sqrt{\frac{(1+\eta)^{3}r_{1}^{3}}{8GM}}$$

(d) For the first ellipse, the semi-major axis is $a_{B,1}=\frac{r_{1}+R}{2}=\frac{1+\xi}{2}r_{1}$. As before, by considering the first impulse, we obtain
$$(v_{1}+\Delta v_{B,1})^{2}=GM\left(\frac{2}{r_{1}}-\frac{1}{a_{B,1}}\right)=\frac{GM}{r_{1}}\left(\frac{2\xi}{1+\xi}\right).$$
Consequently,
$$\Delta v_{B,1}=\sqrt{\frac{GM}{r_{1}}}\left(\sqrt{\frac{2\xi}{1+\xi}}-1\right)$$
At the apoapsis of the first ellipse, the speed $V$ of the spacecraft is
$$V=\sqrt{GM\left(\frac{2}{R}-\frac{1}{a_{B,1}}\right)}=\sqrt{\frac{GM}{\xi r_{1}}}\sqrt{\frac{2}{1+\xi}}$$
For the second ellipse, the semi-major axis is $a_{B,2}=\frac{R+r_{2}}{2}=\frac{\eta+\xi}{2}r_{1}$. By considering the second impulse, we get
$$(V+\Delta V)^{2}=GM\left(\frac{2}{R}-\frac{1}{a_{B,2}}\right)=\frac{GM}{\xi~r_{1}}\left(\frac{2\eta}{\eta+\xi}\right)$$
That is,
$$\Delta V=\sqrt{\frac{GM}{\xi~r_{1}}}\left(\sqrt{\frac{2\eta}{\eta+\xi}}-\sqrt{\frac{2}{1+\xi}}\right)$$
By considering the third impulse, we get
$$(v_{2}\pm\Delta v_{B,2})^{2}=GM\left(\frac{2}{r_{2}}-\frac{1}{a_{B,2}}\right)=\frac{GM}{\eta~r_{1}}\left(\frac{2\xi}{\eta+\xi}\right)$$
where the sign in front of $\Delta v_{B,2}$ is
- negative if $1<\xi<\eta$
- positive if $\xi>\eta$.

Therefore,
$$\Delta v_{B,2}=\left|\sqrt{\frac{GM}{\eta r_{1}}}\sqrt{\frac{2\xi}{\eta+\xi}}-\sqrt{\frac{GM}{\eta r_{1}}}\right|=\sqrt{\frac{GM}{\eta r_{1}}}\left|\sqrt{\frac{2\xi}{\eta+\xi}}-1\right|$$

(e) Using $C_{B}=\Delta v_{B,1}+\Delta V+\Delta v_{B,2}$, we get
$$C_{B}=\sqrt{\frac{GM}{r_{1}}}\left(\left(\sqrt{\frac{2\xi}{1+\xi}}-1\right)+\frac{1}{\sqrt{\xi}}\left(\sqrt{\frac{2\eta}{\eta+\xi}}-\sqrt{\frac{2}{1+\xi}}\right)+\frac{1}{\sqrt{\eta}}\left|\sqrt{\frac{2\xi}{\eta+\xi}}-1\right|\right)$$
In other words,
- if $1<\xi<\eta$ then
$$C_{B}=\sqrt{\frac{GM}{r_{1}}}\left(\left(\sqrt{\frac{2\xi}{1+\xi}}-1\right)+\frac{1}{\sqrt{\xi}}\left(\sqrt{\frac{2\eta}{\eta+\xi}}-\sqrt{\frac{2}{1+\xi}}\right)+\frac{1}{\sqrt{\eta}}\left(1-\sqrt{\frac{2\xi}{\eta+\xi}}\right)\right)$$
- if $\xi>\eta$ then
$$C_{B}=\sqrt{\frac{GM}{r_{1}}}\left(\left(\sqrt{\frac{2\xi}{1+\xi}}-1\right)+\frac{1}{\sqrt{\xi}}\left(\sqrt{\frac{2\eta}{\eta+\xi}}-\sqrt{\frac{2}{1+\xi}}\right)+\frac{1}{\sqrt{\eta}}\left(\sqrt{\frac{2\xi}{\eta+\xi}}-1\right)\right)$$

Consequently, if $1<\xi<\eta$, then
$$C_{B}=\sqrt{\frac{GM}{r_{1}}}\left(\sqrt{\frac{2}{1+\xi}}\left(\sqrt{\xi}-\frac{1}{\sqrt{\xi}}\right)-\left(1-\frac{1}{\sqrt{\eta}}\right)+\sqrt{\frac{2}{\eta+\xi}}\left(\sqrt{\frac{\eta}{\xi}}-\sqrt{\frac{\xi}{\eta}}\right)\right).$$
Recall from question (c) that
$$C_{H}(a,b)=\sqrt{\frac{GM}{a}}\left(\sqrt{\frac{2}{1+(b/a)}}\left(\sqrt{\frac{b}{a}}-\frac{1}{\sqrt{b/a}}\right)-\left(1-\frac{1}{\sqrt{b/a}}\right)\right)$$
Since $\frac{R}{r_{1}}=\xi$, we obtain
$$C_{H}(r_{1},R)=\sqrt{\frac{GM}{r_{1}}}\left(\sqrt{\frac{2}{1+\xi}}\left(\sqrt{\xi}-\frac{1}{\sqrt{\xi}}\right)-\left(1-\frac{1}{\sqrt{\xi}}\right)\right).$$
Using $\frac{R}{r_{1}}=\xi$ and $\frac{r_{2}}{R}=\frac{(r_{2}/r_{1})}{(R/r_{1})}=\frac{\eta}{\xi}$, we get
$$C_{H}(R,r_{2})=\sqrt{\frac{GM}{\xi r_{1}}}\left(\sqrt{\frac{2}{1+(\eta/\xi)}}\left(\sqrt{\frac{\eta}{\xi}}-\frac{1}{\sqrt{\eta/\xi}}\right)-\left(1-\frac{1}{\sqrt{\eta/\xi}}\right)\right)$$
$$=\sqrt{\frac{GM}{r_{1}}}\left(\sqrt{\frac{2}{\eta+\xi}}\left(\sqrt{\frac{\eta}{\xi}}-\sqrt{\frac{\xi}{\eta}}\right)-\left(\frac{1}{\sqrt{\xi}}-\frac{1}{\sqrt{\eta}}\right)\right)$$
Consequently,
$$C_{H}(r_{1},R)+C_{H}(R,r_{2})$$
$$=\sqrt{\frac{GM}{r_{1}}}\left(\sqrt{\frac{2}{1+\xi}}\left(\sqrt{\xi}-\frac{1}{\sqrt{\xi}}\right)-\left(1-\frac{1}{\sqrt{\xi}}\right)+\sqrt{\frac{2}{\eta+\xi}}\left(\sqrt{\frac{\eta}{\xi}}-\sqrt{\frac{\xi}{\eta}}\right)-\left(\frac{1}{\sqrt{\xi}}-\frac{1}{\sqrt{\eta}}\right)\right)$$
$$=\sqrt{\frac{GM}{r_{1}}}\left(\sqrt{\frac{2}{1+\xi}}\left(\sqrt{\xi}-\frac{1}{\sqrt{\xi}}\right)-\left(1-\frac{1}{\sqrt{\eta}}\right)+\sqrt{\frac{2}{\eta+\xi}}\left(\sqrt{\frac{\eta}{\xi}}-\sqrt{\frac{\xi}{\eta}}\right)\right)=C_{B}.$$

Alternatively, from Figure 11.2B, we note that the internal bi-elliptic transfer (from $A_{1}$ to $A_{2}$ via $B$) consists of two Hohmann transfers:
(a) The first Hohmann transfer starts at $A_{1}$ and ends at $B$, with the first speed boost $\Delta v_{B,1}$ at $A_{1}$ and the second speed boost $\Delta V_{H,1}$ at $B$;
(b) The second Hohmann transfer starts at $B$ and ends at $A_{2}$ with the first speed boost $\Delta V_{H,2}$ at $B$ and the second speed boost $\Delta v_{B,2}$ at $A_{2}$.

The speed boosts at $B$ by the two Hohmann transfers are made in the same tangential direction. Moreover, we must have
$$\Delta V=\Delta V_{H,1}+\Delta V_{H,2}.$$
Since
$$C_{H}(r_{1},R)=\Delta v_{B,1}+\Delta V_{H,1}\text{ and }C_{H}(R,r_{2})=\Delta V_{H,2}+\Delta v_{B,2}$$
it follows immediately that
$$C_{H}(r_{1},R)+C_{H}(R,r_{2})=\Delta v_{B,1}+\Delta V_{H,1}+\Delta V_{H,2}+\Delta v_{B,2}=C_{B},$$
as desired.

(f) From question (e), we get
$$C_{B}=\sqrt{\frac{GM}{r_{1}}}\left(\sqrt{\frac{2}{1+\xi}}\left(\sqrt{\xi}-\frac{1}{\sqrt{\xi}}\right)-\left(1-\frac{1}{\sqrt{\eta}}\right)+\sqrt{\frac{2}{\eta+\xi}}\left(\sqrt{\frac{\eta}{\xi}}-\sqrt{\frac{\xi}{\eta}}\right)\right).$$
Recall that $C_{H}=\sqrt{\frac{GM}{r_{1}}}\left(\sqrt{\frac{2}{1+\eta}}\left(\sqrt{\eta}-\frac{1}{\sqrt{\eta}}\right)-\left(1-\frac{1}{\sqrt{\eta}}\right)\right)$. Hence,
$$\frac{C_{B}-C_{H}}{\sqrt{\frac{GM}{r_{1}}}}=\sqrt{\frac{2}{\eta+\xi}}\left(\sqrt{\frac{\eta}{\xi}}-\sqrt{\frac{\xi}{\eta}}\right)-\sqrt{\frac{2}{1+\eta}}\left(\sqrt{\eta}-\frac{1}{\sqrt{\eta}}\right)+\sqrt{\frac{2}{1+\xi}}\left(\sqrt{\xi}-\frac{1}{\sqrt{\xi}}\right)$$
$$=\sqrt{\frac{2}{\eta+\xi}}\frac{\eta-\xi}{\sqrt{\eta\xi}}-\sqrt{\frac{2\eta}{1+\eta}}\left(1-\frac{1}{\eta}\right)+\sqrt{\frac{2\xi}{1+\xi}}\left(1-\frac{1}{\xi}\right)$$
We want to show that $C_{B}>C_{H}$, which is equivalent to $\frac{C_{B}-C_{H}}{\sqrt{\frac{GM}{r_{1}}}}>0$. In other words, we need to establish the following inequality:
$$\frac{C_{B}-C_{H}}{\sqrt{\frac{GM}{r_{1}}}}=\sqrt{\frac{2}{\eta+\xi}}\frac{\eta-\xi}{\sqrt{\eta\xi}}-\sqrt{\frac{2\eta}{1+\eta}}\left(1-\frac{1}{\eta}\right)+\sqrt{\frac{2\xi}{1+\xi}}\left(1-\frac{1}{\xi}\right)>0 \quad (11.3)$$

**Solution 1.**

Set $x := \sqrt{\frac{2\eta}{1+\eta}} = \sqrt{2\left(1-\frac{1}{1+\eta}\right)}$ and $y := \sqrt{\frac{2\xi}{1+\xi}} = \sqrt{2\left(1-\frac{1}{1+\xi}\right)}$.
Because $1<\xi<\eta$, it follows that
$$1<y<x<\sqrt{2}.$$
Since $\eta=\frac{x^{2}}{2-x^{2}}$ and $\xi=\frac{y^{2}}{2-y^{2}}$, we obtain
$$\frac{C_{B}-C_{H}}{\sqrt{\frac{GM}{r_{1}}}}=\frac{1}{\sqrt{x^{2}+y^{2}-x^{2}y^{2}}}\left(\frac{2x^{2}-2y^{2}}{xy}\right)-\left(\frac{2x^{2}-2}{x}\right)+\left(\frac{2y^{2}-2}{y}\right)$$
$$=2\left(\frac{x-y}{xy}\right)\left(\frac{x+y}{\sqrt{x^{2}+y^{2}-x^{2}y^{2}}}-(1+xy)\right)$$
$$=2\left(\frac{x-y}{xy}\right)\left(\frac{x+y}{\sqrt{1-(x^{2}-1)(y^{2}-1)}}-(1+xy)\right)$$
As $1<y<x<\sqrt{2}$, we get $x-y>0$. Therefore, in order to prove (11.3), it suffices to show that
$$\frac{x+y}{\sqrt{1-(x^{2}-1)(y^{2}-1)}}>1+xy.$$
This is equivalent to
$$1-\left(\frac{x+y}{1+xy}\right)^{2}<(x^{2}-1)(y^{2}-1)$$
This is clearly true as
$$1-\left(\frac{x+y}{1+xy}\right)^{2}=\left(1-\frac{x+y}{1+xy}\right)\left(1+\frac{x+y}{1+xy}\right)$$
$$=\left(\frac{(x-1)(y-1)}{1+xy}\right)\left(\frac{(x+1)(y+1)}{1+xy}\right)$$
$$=\frac{(x^{2}-1)(y^{2}-1)}{(1+xy)^{2}}$$
$$<(x^{2}-1)(y^{2}-1).$$
Consequently, the Hohmann transfer results in lower cost if $1<\xi<\eta$.

**Solution 2.**

Let
$$H(a,b):=\sqrt{\frac{2}{a+b}}\left(\sqrt{\frac{b}{a}}-\sqrt{\frac{a}{b}}\right)$$
Using this definition, the cost difference can be expressed as
$$\frac{C_{B}-C_{H}}{\sqrt{\frac{GM}{r_{1}}}}=H(1,\xi)+H(\xi,\eta)-H(1,\eta)$$
Let $u = 1$, $v=\frac{1}{\xi}$ and $w=\frac{1}{\eta}$. Since $1<\xi<\eta$, we have $u>v>w>0$. For any variables $\alpha=\frac{1}{a}$ and $\beta=\frac{1}{b}$, we can rewrite $H(a,b)$ in terms of their inverses:
$$H(a,b)=\sqrt{\frac{2}{\frac{1}{\alpha}+\frac{1}{\beta}}}\left(\sqrt{\frac{\alpha}{\beta}}-\sqrt{\frac{\beta}{\alpha}}\right)$$
$$=\sqrt{\frac{2\alpha\beta}{\alpha+\beta}}\left(\frac{\alpha-\beta}{\sqrt{\alpha\beta}}\right)$$
$$=\sqrt{2}\frac{\alpha-\beta}{\sqrt{\alpha+\beta}}$$
Therefore, the condition (11.3) is equivalent to $H(1,\xi)+H(\xi,\eta)>H(1,\eta)$ which can be rewritten as
$$\frac{u-v}{\sqrt{u+v}}+\frac{v-w}{\sqrt{v+w}}>\frac{u-w}{\sqrt{u+w}}$$
Substituting $u-w=(u-v)+(v-w)$ into the right-hand side and regrouping the terms, we obtain
$$\frac{v-w}{\sqrt{v+w}}-\frac{v-w}{\sqrt{u+w}}>\frac{u-v}{\sqrt{u+w}}-\frac{u-v}{\sqrt{u+v}}$$
or equivalently,
$$(v-w)\left(\frac{1}{\sqrt{v+w}}-\frac{1}{\sqrt{u+w}}\right)>(u-v)\left(\frac{1}{\sqrt{u+w}}-\frac{1}{\sqrt{u+v}}\right)$$
Combining the fractions inside the parentheses and multiplying both sides by $\sqrt{u+w}$, we get
$$(v-w)\frac{\sqrt{u+w}-\sqrt{v+w}}{\sqrt{v+w}}>(u-v)\frac{\sqrt{u+v}-\sqrt{u+w}}{\sqrt{u+v}}$$
Rationalizing the numerators on both sides yields
$$\frac{(v-w)(u-v)}{\sqrt{v+w}(\sqrt{u+w}+\sqrt{v+w})}>\frac{(u-v)(v-w)}{\sqrt{u+v}(\sqrt{u+v}+\sqrt{u+w})}$$
Since $u>v>w$, the product $(u-v)(v-w)$ is strictly positive. Dividing both sides by this product leaves
$$\frac{1}{\sqrt{v+w}(\sqrt{u+w}+\sqrt{v+w})}>\frac{1}{\sqrt{u+v}(\sqrt{u+v}+\sqrt{u+w})}$$
Since $u>v>w$, we have
$$\sqrt{v+w} < \sqrt{u+v}$$
and
$$\sqrt{u+w}+\sqrt{v+w}<\sqrt{u+w}+\sqrt{u+v}$$
Therefore, the denominator on the left-hand side is strictly smaller than the denominator on the right-hand side, so the desired inequality follows. Therefore,
$$C_{B}>C_{H}\text{ for }1<\xi<\eta,$$
so the Hohmann transfer has lower cost than every internal bi-elliptic transfer.

**Solution 3.**

Let $\eta:=\tan^{2}\alpha$ and $\xi:=\tan^{2}\beta$, where $\frac{\pi}{2}>\alpha>\beta>\frac{\pi}{4}$. Then,
$$\frac{C_{B}-C_{H}}{\sqrt{\frac{GM}{r_{1}}}}=\sqrt{\frac{2}{\tan^{2}\alpha+\tan^{2}\beta}}\left(\frac{\tan\alpha}{\tan\beta}-\frac{\tan\beta}{\tan\alpha}\right)-\sqrt{2}\sin\alpha(1-\cot^{2}\alpha)+\sqrt{2}\sin\beta(1-\cot^{2}\beta)$$
$$=\sqrt{\frac{2}{\cot^{2}\beta+\cot^{2}\alpha}}(\cot^{2}\beta-\cot^{2}\alpha)-\sqrt{2}\left(\frac{1-\cot^{2}\alpha}{\sqrt{1+\cot^{2}\alpha}}\right)+\sqrt{2}\left(\frac{1-\cot^{2}\beta}{\sqrt{1+\cot^{2}\beta}}\right)$$
Since $1-\cot^{2}\alpha=(\cot^{2}\beta-\cot^{2}\alpha)+(1-\cot^{2}\beta)$, we obtain
$$\frac{C_{B}-C_{H}}{\sqrt{\frac{2GM}{r_{1}}}}=\frac{\cot^{2}\beta-\cot^{2}\alpha}{\sqrt{\cot^{2}\beta+\cot^{2}\alpha}}-\frac{\cot^{2}\beta-\cot^{2}\alpha}{\sqrt{1+\cot^{2}\alpha}}-\frac{1-\cot^{2}\beta}{\sqrt{1+\cot^{2}\alpha}}+\frac{1-\cot^{2}\beta}{\sqrt{1+\cot^{2}\beta}}$$
$$=(\cot^{2}\beta-\cot^{2}\alpha)\left(\frac{1}{\sqrt{\cot^{2}\beta+\cot^{2}\alpha}}-\frac{1}{\sqrt{1+\cot^{2}\alpha}}\right)$$
$$+(1-\cot^{2}\beta)\left(\frac{1}{\sqrt{1+\cot^{2}\beta}}-\frac{1}{\sqrt{1+\cot^{2}\alpha}}\right)$$
That is,
$$\frac{C_{B}-C_{H}}{\sqrt{\frac{2GM}{r_{1}}}}=\frac{\cot^{2}\beta-\cot^{2}\alpha}{\sqrt{1+\cot^{2}\alpha}}\left(\frac{1-\cot^{2}\beta}{\sqrt{\cot^{2}\beta+\cot^{2}\alpha}(\sqrt{\cot^{2}\beta+\cot^{2}\alpha}+\sqrt{1+\cot^{2}\alpha})}\right)$$
$$+\frac{1-\cot^{2}\beta}{\sqrt{1+\cot^{2}\alpha}}\left(\frac{\cot^{2}\alpha-\cot^{2}\beta}{\sqrt{1+\cot^{2}\beta}(\sqrt{1+\cot^{2}\beta}+\sqrt{1+\cot^{2}\alpha})}\right)$$
$$=\frac{(\cot^{2}\beta-\cot^{2}\alpha)(1-\cot^{2}\beta)}{\sqrt{1+\cot^{2}\alpha}}\left(\frac{1}{P}-\frac{1}{Q}\right)$$
where
$$P:=\sqrt{\cot^{2}\beta+\cot^{2}\alpha}(\sqrt{\cot^{2}\beta+\cot^{2}\alpha}+\sqrt{1+\cot^{2}\alpha})$$
and
$$Q:=\sqrt{1+\cot^{2}\beta}(\sqrt{1+\cot^{2}\beta}+\sqrt{1+\cot^{2}\alpha}).$$
Since $\frac{\pi}{2}>\alpha>\beta>\frac{\pi}{4}$, it follows that $0<\cot\alpha<\cot\beta<1$. That is,
$$\sqrt{\cot^{2}\beta+\cot^{2}\alpha}<\sqrt{1+\cot^{2}\beta}.$$
Thus, $0<P<Q$, whence
$$\frac{1}{P}-\frac{1}{Q}>0.$$
Note also that $\cot^{2}\beta-\cot^{2}\alpha>0$ and $1-\cot^{2}\beta>0$. Therefore, the required inequality (11.3) holds.

**Solution 4.**

Let
$$f_{\eta}(\xi):=\sqrt{\frac{2}{\eta+\xi}}\left(\sqrt{\frac{\eta}{\xi}}-\sqrt{\frac{\xi}{\eta}}\right)-\sqrt{\frac{2}{1+\eta}}\left(\sqrt{\eta}-\frac{1}{\sqrt{\eta}}\right)+\sqrt{\frac{2}{1+\xi}}\left(\sqrt{\xi}-\frac{1}{\sqrt{\xi}}\right)$$
for all $\xi\in[1,\eta]$. Differentiating with respect to $\xi$, we obtain
$$f_{\eta}^{\prime}(\xi)=\frac{\sqrt{2}}{2\xi^{3/2}}\left(\frac{3\xi+1}{(1+\xi)^{3/2}}-\frac{\sqrt{\eta}(\eta+3\xi)}{(\eta+\xi)^{3/2}}\right)$$
Since all quantities involved are positive, the sign of $f_{\eta}^{\prime}(\xi)$ is the same as the sign of $g_{\eta}(\xi)-1$ where
$$g_{\eta}(\xi):=\frac{(3\xi+1)(\eta+\xi)^{3/2}}{\sqrt{\eta}(1+\xi)^{3/2}(\eta+3\xi)}$$
Now,
$$\frac{g_{\eta}^{\prime}(\xi)}{g_{\eta}(\xi)}=\frac{3}{3\xi+1}+\frac{3}{2}\left(\frac{1}{\eta+\xi}\right)-\frac{3}{2}\left(\frac{1}{1+\xi}\right)-\frac{3}{\eta+3\xi}$$
$$=\frac{3(\eta-1)}{(\eta+3\xi)(3\xi+1)}-\frac{3(\eta-1)}{2(\eta+\xi)(1+\xi)}$$
$$=\frac{3(\eta-1)(2(\eta+\xi)(1+\xi)-(\eta+3\xi)(3\xi+1))}{2(\eta+\xi)(\eta+3\xi)(1+\xi)(3\xi+1)}$$
$$=-\frac{3(\eta-1)(\eta\xi-\eta+7\xi^{2}+\xi)}{2(\eta+\xi)(\eta+3\xi)(1+\xi)(3\xi+1)}$$
For $1<\xi<\eta$, every factor in the denominator is positive, and
$$\eta\xi-\eta+7\xi^{2}+\xi=\eta(\xi-1)+7\xi^{2}+\xi>0.$$
Hence, $g_{\eta}^{\prime}(\xi)<0$ so $g$ is strictly decreasing on $(1,\eta)$. Moreover,
$$(g_{\eta}(1))^{2}-1=\frac{(\eta-1)^{2}(\eta+2)}{\eta(\eta+3)^{2}}>0,\text{ and }(g_{\eta}(\eta))^{2}-1=-\frac{(\eta-1)^{2}(2\eta+1)}{2(1+\eta)^{3}}<0.$$
Due to continuity of $g_{\eta}$ on $[1,\infty)$, the intermediate value theorem concludes that there is a unique $\xi_{0}\in(1,\eta)$ such that $g_{\eta}(\xi_{0})=1$. Thus,
- if $1<\xi<\xi_{0}$, then $f_{\eta}^{\prime}(\xi)>0$;
- if $\xi_{0}<\xi<\eta$ then $f_{\eta}^{\prime}(\xi)<0$.

Hence, $f_{\eta}$ increases and then decreases on $(1, \eta)$. Since $f_{\eta}(1)=0$ and $f_{\eta}(\eta)=0$, it follows that
$$f_{\eta}(\xi)>0\text{ for }1<\xi<\eta.$$
Therefore,
$$C_{B}>C_{H}\text{ for }1<\xi<\eta,$$
so the Hohmann transfer has lower cost than every internal bi-elliptic transfer.

**Solution 5.**

Suppose that $1<\xi<\eta$. Let $v_{R}$ denote the speed of a spacecraft in a circular orbit of radius $R$. Then
$$v_{1}=\sqrt{\frac{GM}{r_{1}}},\quad v_{R}=\sqrt{\frac{GM}{R}},\quad\text{and}\quad v_{2}=\sqrt{\frac{GM}{r_{2}}}$$
so that
$$v_{1}>v_{R}>v_{2}.$$
In terms of total cost, an internal bi-elliptic transfer can be regarded as two successive Hohmann transfers, first from $r_{1}$ to $R$, and then from $R$ to $r_{2}$. Indeed, the circularization impulse of the first Hohmann transfer and the departure impulse of the second Hohmann transfer at $R$ are both prograde, so the sum of their magnitudes is precisely $\Delta V$. Hence,
$$C_{B}=C_{H}(r_{1},R)+C_{H}(R,r_{2}),$$
where $C_{H}(a,b)$ denotes the cost of the Hohmann transfer from a radius $a>0$ to another radius $b>a$.

Consider a Hohmann transfer between two circular orbits whose circular speeds are $u$ and $v$, where $u>v$. Since the corresponding orbital radii are $\frac{GM}{u^{2}}$ and $\frac{GM}{v^{2}}$, the cost of the Hohmann transfer can be written as
$$C_{H}\left(\frac{GM}{u^{2}},\frac{GM}{v^{2}}\right)=(u-v)\left(\frac{\sqrt{2}(u+v)}{\sqrt{u^{2}+v^{2}}}-1\right)=(u-v)h\left(\frac{v}{u}\right),$$
where
$$h(x):=\frac{\sqrt{2}(1+x)}{\sqrt{1+x^{2}}}-1\quad\text{for }0<x<1.$$
Differentiating, we obtain
$$h^{\prime}(x)=\frac{\sqrt{2}(1-x)}{(1+x^{2})^{3/2}}>0\quad\text{for }0<x<1.$$
Thus, $h$ is strictly increasing on $(0,1)$.
Since $v_{1}>v_{R}>v_{2}$, we have $\frac{v_{R}}{v_{1}}>\frac{v_{2}}{v_{1}}$ and $\frac{v_{2}}{v_{R}}>\frac{v_{2}}{v_{1}}$. Therefore,
$$h\left(\frac{v_{R}}{v_{1}}\right)>h\left(\frac{v_{2}}{v_{1}}\right)\quad\text{and}\quad h\left(\frac{v_{2}}{v_{R}}\right)>h\left(\frac{v_{2}}{v_{1}}\right)$$
Consequently,
$$C_{B}=(v_{1}-v_{R})h\left(\frac{v_{R}}{v_{1}}\right)+(v_{R}-v_{2})h\left(\frac{v_{2}}{v_{R}}\right)$$
$$>(v_{1}-v_{R})h\left(\frac{v_{2}}{v_{1}}\right)+(v_{R}-v_{2})h\left(\frac{v_{2}}{v_{1}}\right)$$
$$=(v_{1}-v_{2})h\left(\frac{v_{2}}{v_{1}}\right)=C_{H}.$$
Hence, the Hohmann transfer has lower cost than every internal bi-elliptic transfer.

(g) Since $\eta=15.000$ and $\xi>\eta$ in all three cases, we use the expression for the cost of an external bi-elliptic transfer. For the Hohmann transfer,
$$C_{H}=\sqrt{\frac{GM}{r_{1}}}\left(\left(\sqrt{\frac{30}{16}}-1\right)+\frac{1}{\sqrt{15}}\left(1-\sqrt{\frac{2}{16}}\right)\right)\approx0.536~218\sqrt{\frac{GM}{r_{1}}}.$$
For the bi-elliptic transfer,
$$C_{B}=\sqrt{\frac{GM}{r_{1}}}\left(\left(\sqrt{\frac{2\xi}{1+\xi}}-1\right)+\frac{1}{\sqrt{\xi}}\left(\sqrt{\frac{30}{15+\xi}}-\sqrt{\frac{2}{1+\xi}}\right)+\frac{1}{\sqrt{15}}\left(\sqrt{\frac{2\xi}{15+\xi}}-1\right)\right)$$
- If $\xi=16.000$, then
$$C_{B}\approx0.536~306\sqrt{\frac{GM}{r_{1}}}\quad\text{or}\quad\frac{C_{B}}{C_{H}}\approx1.00016$$
- If $\xi=18.000$, then
$$C_{B}\approx0.536~237\sqrt{\frac{GM}{r_{1}}}\quad\text{or}\quad\frac{C_{B}}{C_{H}}\approx1.000~03$$
- If $\xi=20.000$ then
$$C_{B}\approx0.535972\sqrt{\frac{GM}{r_{1}}}\quad\text{or}\quad\frac{C_{B}}{C_{H}}\approx0.999~540$$

Therefore, among the three choices, $\xi=20.000$ requires the least cost, with $\frac{C_{B}}{C_{H}}<1$. Thus, when $\xi=20.000$ the bi-elliptic transfer incurs less cost than the Hohmann transfer.

(h) Recall from part (c) that
$$t_{H}=\pi\sqrt{\frac{r_{1}^{3}}{8GM}}(1+\eta)^{3/2}.$$
Since the bi-elliptic transfer can be considered as a composition of two Hohmann transfers (one from radius $r_{1}$ to $\xi r_{1}$, and the other from radius $R$ to $\frac{\eta}{\xi}R$), we get
$$t_{B}=\pi\sqrt{\frac{r_{1}^{3}}{8GM}}(1+\xi)^{3/2}+\pi\sqrt{\frac{R^{3}}{8GM}}\left(1+\frac{\eta}{\xi}\right)^{3/2}$$
Because $R=\xi r_{1}$ we obtain
$$t_{B}=\pi\sqrt{\frac{r_{1}^{3}}{8GM}}\left((1+\xi)^{3/2}+(\xi+\eta)^{3/2}\right).$$
Consequently,
$$\frac{t_{B}}{t_{H}}=\frac{(1+\xi)^{3/2}+(\xi+\eta)^{3/2}}{(1+\eta)^{3/2}}$$
For $\eta=15.000$ and $\xi=20.000$, we get
$$\frac{t_{B}}{t_{H}}=4.740.$$
