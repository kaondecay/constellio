---
id: usaaao-26-nao-p-09
title: Spin-down of neutron stars and the braking index
contest: USAAAO
year: 2026
round: NAO
topics: [Stellar physics, Radiation]
difficulty: 5
answer: $n = \Omega\ddot\Omega/\dot\Omega^2$; accretion $n = 8/5$ or $2$; gravitational waves $n = 5$; magnetic dipole $n_0 = 3$
---
## Problem
In this question we look in detail at several elements of neutron star dynamics and energy loss. While understanding the internal nature of a neutron star requires quantum chromodynamics and general relativity, other properties, such as the rotation rate, are far more elementary to model. Over time a neutron star's rotation slowly decreases due to factors such as energy loss and mass accretion, and by measuring these changes astronomers can infer the physics of the star and its environment. Neglect more complex behavior (QED, QCD and GR corrections) and assume Newtonian mechanics holds unless otherwise stated.

Let $\Omega(t)$ be the star's angular velocity around its axis. In several scenarios $\dot\Omega\propto -\Omega^n$, where $n$ is the braking index. Dots denote time derivatives.

(a) (i) Express $n$ in terms of $\Omega$, $\dot\Omega$, and $\ddot\Omega$.

(ii) If $n>1$, then $\Omega(t)\propto t^{-\alpha}$ for some $\alpha$. Compute $\alpha$ in terms of $n$.

(iii) What type of curve does $\Omega(t)$ trace if $n=1$?

The following mechanisms are to be treated as independent of each other (do not combine them until part (d)(v)).

(b) Consider a primitive model of mass accretion. Let $M$ be the star's mass and $R$ its radius. The accretion rate $\dot M$ is constant and the infalling matter has no initial angular momentum about the rotation axis. Assume (slightly unrealistically) that the star is a uniformly dense sphere.

(i) Write down the angular momentum $L$ of the star in terms of $M$, $R$ and $\Omega$, up to a numerical constant. Use the fact that $L$ stays constant in (ii) and (iii).

(ii) Assume that the density $\rho$ stays constant as the star accretes. Calculate $n$.

(iii) Frontier QCD simulations suggest that instead $R$ stays roughly constant as $M$ changes. Treating this as exact, calculate the new value of $n$.

(c) Next consider gravitational wave emission. To leading order it is caused by oscillations in the mass quadrupole moment, which measures the deviation from spherical symmetry. The traceless quadrupole moment is

$$
Q_{ij} = \int\rho(\mathbf r)\left(r_ir_j - \tfrac13 r^2\delta_{ij}\right)d^3r
$$

where $\mathbf r$ is measured from the center of the star, $i,j\in\{x,y,z\}$ label coordinate axes, and $\delta_{ij}=1$ if $i=j$ and 0 otherwise. Integrals are over all space. Model the star as a rotating ellipsoid that deviates very slightly from a sphere.

![Rotating ellipsoid with body axes](/problems/usaaao-26-nao-p-09-ellipsoid.png)

A fixed $xyz$ system is used for reference, relative to which the star rotates at angular speed $\Omega$. The star has body symmetry axes $x'$, $y'$ and $z'=z$, and by their definition

$$
\int\rho(\mathbf r')\,r'_ir'_j\,d^3r' = I_i\delta_{ij}
$$

The problem calls $I_x$, $I_y$, $I_z$ the moments of inertia about the body axes, and all cross terms vanish. Let $I_x>I_y$. The coordinates are related by

$$
x = x'\cos\Omega t - y'\sin\Omega t, \qquad y = x'\sin\Omega t + y'\cos\Omega t, \qquad z = z'
$$

Assume $\Omega$ is constant until part (v).

(i) Calculate all the terms $Q_{ij}$ in terms of the body axis moments and trigonometric functions of $\Omega t$. For example,

$$
Q_{xz} = \int\rho(\mathbf r')(x'\cos\Omega t - y'\sin\Omega t)z'\,d^3r' = 0
$$

since both integrals vanish.

(ii) Calculate the second time derivatives $d^2Q_{ij}/dt^2$ and indicate which are nonzero.

Gravitational wave detectors measure the strain $h = \Delta L/L$. Ignoring viewing angle, polarization and light travel time, take

$$
h_{ij}(t) = \frac{2G}{c^4d}\frac{d^2Q_{ij}}{dt^2}
$$

where $d$ is the distance to the star.

(iii) Calculate the amplitude $h_0$ and angular frequency $\Omega_{GW}$ of the oscillations in $h_{xx}$. Express your answers in terms of $I_z$, $\epsilon = (I_x-I_y)/I_z$, $\Omega$, the distance $d$ and fundamental constants.

(iv) According to general relativity the radiated power is

$$
P = \frac{G}{5c^5}\sum_{ij}\left(\frac{d^3Q_{ij}}{dt^3}\right)^2
$$

where the sum runs over all 9 pairs $i,j$. Calculate $P$ in terms of $I_z$, $\epsilon$, $\Omega$ and fundamental constants.

(v) The gravitational wave power comes purely from the rotational energy $E = \tfrac12 I_z\Omega^2$. Assuming the mass, radius and moments stay constant, find $\dot\Omega$ in terms of $\Omega$, $I_z$, $\epsilon$ and fundamental constants, and extract $n$.

(vi) As the star slowly loses rotational energy, the oscillations of $h$ change in both period and amplitude. Sketch $h_{xx}(t)$ showing these changes, exaggerated so that they are visible over several periods.

(d) Finally consider magnetic dipole radiation, the main source of energy loss in pulsars. Let the magnetic dipole moment $\boldsymbol\mu$ be inclined at $\chi\in(0,\pi/2)$ to the rotation axis (the $z$ axis).

![Inclined magnetic dipole on a rotating star](/problems/usaaao-26-nao-p-09-dipole.png)

In components,

$$
\boldsymbol\mu(t) = \mu(\sin\chi\cos\Omega t,\ \sin\chi\sin\Omega t,\ \cos\chi)
$$

(i) Calculate $\ddot{\boldsymbol\mu}(t)$ in component form and evaluate its magnitude.

(ii) By the Larmor formula the radiated power is

$$
P = \frac{\mu_0}{6\pi c^3}|\ddot{\boldsymbol\mu}|^2
$$

This power comes from the rotational energy $E = \tfrac12 I_z\Omega^2$ with constant $I_z$. Calculate $\dot\Omega$ and hence $n$ (call this value $n_0$).

(iii) Neutron stars are sometimes observed to have values of $n$ that differ significantly from $n_0$. Using the same expression for $P = -\dot E$, now let $\mu$ and $\chi$ have small nonzero rates of change. Using (a)(i), find the new $n$ in terms of $\Omega$, $\dot\Omega$, $\mu$, $\dot\mu$, $\chi$, $\dot\chi$ and fundamental constants. The mass, radius and composition of the star stay constant.

(iv) Suppose $\mu(t)\propto e^{-t/\tau_B}$. Rewrite your expression for $n$ in terms of $\Omega$, $\dot\Omega$, $\tau_B$, $\chi$, $\dot\chi$ and constants.

(v) The Crab Pulsar has a long-term average braking index $n_{obs} = 2.51\pm0.01$. Starting from $n=n_0$ (remember $\dot\Omega<0$ and $\chi\in(0,\pi/2)$), state whether each of the following makes $n$ deviate toward $n_{obs}$, away from it, or not at all: (A) a gradual increase in the inclination $\chi$; (B) a gradual decrease in the dipole moment $\mu$; (C) gradual accretion from a nearby star (use (b)(iii)); (D) significant gravitational wave emission (use (c)).

## Solution
(a) (i) Differentiating $\dot\Omega = -k\Omega^n$ gives $\ddot\Omega/\dot\Omega = n\dot\Omega/\Omega$, so

$$
n = \frac{\Omega\ddot\Omega}{\dot\Omega^2}
$$

(ii) $\dot\Omega\propto t^{-1-\alpha}$ and $\Omega^n\propto t^{-n\alpha}$, so $1+\alpha = n\alpha$ and $\alpha = 1/(n-1)$.

(iii) For $n=1$, $\dot\Omega = -k\Omega$, so $\Omega = \Omega_0e^{-kt}$, an exponential decay.

(b) (i) $L = I\Omega\propto MR^2\Omega$.

(ii) With $\rho$ constant, $R\propto M^{1/3}$, so $\Omega\propto M^{-5/3}$. Choosing the time origin so that $M\propto t$ gives $\Omega\propto t^{-5/3}$ and $\dot\Omega\propto t^{-8/3}\propto\Omega^{8/5}$, so $n = 8/5$.

(iii) Now $\Omega\propto M^{-1}\propto t^{-1}$, so $\dot\Omega\propto\Omega^2$ and $n=2$.

(c) (i) The terms $Q_{xz}$, $Q_{zx}$, $Q_{yz}$, $Q_{zy}$ vanish. The others are

$$
Q_{xx} = I_x\cos^2\Omega t + I_y\sin^2\Omega t - \frac{I_x+I_y+I_z}{3}
$$

$$
Q_{yy} = I_y\cos^2\Omega t + I_x\sin^2\Omega t - \frac{I_x+I_y+I_z}{3}
$$

$$
Q_{zz} = \frac{2I_z-I_x-I_y}{3}, \qquad Q_{xy} = Q_{yx} = (I_x-I_y)\sin\Omega t\cos\Omega t
$$

(ii) Using double angle identities,

$$
\ddot Q_{xx} = -\ddot Q_{yy} = -2\Omega^2(I_x-I_y)\cos 2\Omega t
$$

$$
\ddot Q_{xy} = \ddot Q_{yx} = -2\Omega^2(I_x-I_y)\sin 2\Omega t
$$

and all other components vanish.

(iii)

$$
h_{xx} = -\frac{4G\Omega^2}{c^4d}I_z\epsilon\cos 2\Omega t
$$

so $h_0 = 4G\Omega^2I_z\epsilon/(c^4d)$ and $\Omega_{GW} = 2\Omega$. (The official solution writes a sine here, which does not affect the amplitude or frequency.)

(iv)

$$
\dddot Q_{xx} = -\dddot Q_{yy} = 4\Omega^3(I_x-I_y)\sin 2\Omega t, \qquad \dddot Q_{xy} = \dddot Q_{yx} = -4\Omega^3(I_x-I_y)\cos 2\Omega t
$$

so

$$
P = \frac{32G}{5c^5}\Omega^6I_z^2\epsilon^2
$$

(v) From $P = -I_z\Omega\dot\Omega$,

$$
\dot\Omega = -\frac{32G}{5c^5}I_z\epsilon^2\Omega^5
$$

so $n=5$.

(vi) As $\Omega$ decreases, the amplitude ($\propto\Omega^2$) falls and the period ($\propto1/\Omega$) grows:

![Sketch of the decaying and slowing gravitational wave signal](/problems/usaaao-26-nao-p-09-gw.png)

(d) (i)

$$
\ddot{\boldsymbol\mu} = -\mu\Omega^2\sin\chi\,(\cos\Omega t,\ \sin\Omega t,\ 0), \qquad |\ddot{\boldsymbol\mu}| = \mu\Omega^2\sin\chi
$$

(ii)

$$
\dot\Omega = -\frac{\mu_0}{6\pi c^3I_z}\mu^2\Omega^3\sin^2\chi
$$

so $n_0 = 3$.

(iii) Differentiating again,

$$
\ddot\Omega = \dot\Omega\left(\frac{2\dot\mu}{\mu}+\frac{3\dot\Omega}{\Omega}+2\dot\chi\cot\chi\right)
$$

so

$$
n = 3 + \frac{2\Omega}{\dot\Omega}\left(\frac{\dot\mu}{\mu}+\dot\chi\cot\chi\right)
$$

(iv) With $\dot\mu/\mu = -1/\tau_B$,

$$
n = 3 + \frac{2\Omega}{\dot\Omega}\left(\dot\chi\cot\chi - \frac{1}{\tau_B}\right)
$$

(v) Since $n_{obs}<n_0$ and $\dot\Omega<0$, $n$ moves toward $n_{obs}$ when $\dot\mu/\mu + \dot\chi\cot\chi>0$. Therefore (A) moves toward and (B) moves away. (C) Pure accretion gives $n=2$, so it moves toward. (D) Pure gravitational wave emission gives $n=5$, so it moves away.
