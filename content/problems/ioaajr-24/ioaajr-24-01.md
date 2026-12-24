---

id: ioaajr-24-01

title: Telescope Limiting Distance with Extinction

contest: IOAA-jr

year: 2024

round: Theory

topics: [Instruments, Magnitudes, Galaxies]

difficulty: 3

answer: $d_0 = 29\text{ kpc}$; $d_{\text{ISM}} = 18.73\text{ kpc}$
numericParts: [{"label": {"en": "1. Maximum distance without extinction", "ro": "1. Distanța maximă fără extincție"}, "value": 28.5, "unit": "kpc", "tolerance": 0.05}, {"label": {"en": "2. Maximum distance with extinction", "ro": "2. Distanța maximă cu extincție"}, "value": 18.6, "unit": "kpc", "tolerance": 0.04}]

---



## Problem



A student used a telescope of diameter ($D$) $100\text{ cm}$, to observe a distant star whose absolute magnitude is $-0.5$. If we consider the limiting magnitude of the eye as $6$ and the diameter of the pupil ($d$) to be $7\text{ mm}$, then answer the following questions:

1. If no interstellar medium (ISM) is present, find the maximum distance to which student can detect this star.
2. In reality, an ISM of extinction factor $0.05\text{ mag/kpc}$ is present between the star and the Earth. Find the maximum distance to which the student can detect the star.

Note: When an equation cannot be solved analytically, we use iterative methods to find an approximate numerical solution. As an example, suppose you want to find out the value of $x=x_{\text{fin}}$ for which $x_{\text{fin}}=f(x_{\text{fin}})$, we start with some value $x=x_{0}$ and proceed as follows:
• Step 1: Find $f(x_{0})$ and call it $x_{1}$.
• Step 2: Find $f(x_{1})$ and call it $x_{2}$.
• Step 3: Find $f(x_{2})$ and call it $x_{3}$.
Keep repeating this iteration process till $x_{n}$ is almost same as $x_{n-1}$. That is your desired $x_{\text{fin}}$ value.



## Hint







## Solution



1. We know $m_{t}-m_{e}=-2.5\log(\frac{F_{t}}{F_{e}})$
since, $F \propto D^{2}$ so $m_{t}-m_{e}=5\log(1000/7)$
$m_{t}=10.8+6$
$m_{t}=16.8$

Now we know $m=M+5\log(\frac{r}{10\text{pc}})$
$\frac{r}{10}=10^{3.454}$
So $r=29\text{Kpc}$ is the maximum distance till which student can detect the star using telescope.

2. $m^{\prime}=m+A$ thus $m^{\prime}=16.8+\alpha r$
Now since, $m^{\prime}=M+5\log(\frac{r}{10\text{pc}})$
$16.8+0.00005*r=-0.5+5\log(r)-5$
$r=10^{4.46-0.00001r}$

This equation can't be solve analytically.
So, if we do the iteration for this, taking initial value from previous result of $29\text{Kpc}$, which is good approximation.
Then, we get $r=18.73\text{KPc}.$

---
