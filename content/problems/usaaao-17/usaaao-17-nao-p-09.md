---
id: usaaao-17-nao-p-09
title: Galactic structure from the 21 cm line
contest: USAAAO
year: 2017
round: NAO
topics: [Galaxies, Spectroscopy]
difficulty: 5
answer: iii) X = A, Y = C, Z = B, iv) $V(R) = V_{r,max} + V_0R/R_0$, v) $R = R_0\sin l\,\frac{V(R)}{V_r+V_0\sin l}$, vi) $d = R_0\cos l \pm\sqrt{R^2-R_0^2\sin^2 l}$
---
## Problem
The Milky Way is virtually optically thin to 21 cm radiation, which makes this wavelength band a good tool to study the Galactic structure. Spectroscopy is used to measure the velocity distribution of clouds along a line of sight in the galaxy. In this problem, you can assume all motions are circular about the center of the galaxy. Assume the galactic longitude, $l$, takes values between 0 and 90 degrees.

(i) In a couple of sentences (2-3), explain what is the physical mechanism that causes the emission of the 21.11 cm photons.

(ii) Explain how spectroscopy can be used to determine the radial velocity along the line of sight (1-2 sentences).

(iii) Match the clouds A, B, C to the X, Y, Z peaks. The two figures of the original paper are not reproduced here; they are described as follows. Three clouds lie along one line of sight from the Solar system. Cloud A is the farthest, on the same circular orbit about the Galactic centre as the Sun. Clouds B and C are inside that orbit; C is nearer to the Sun and much larger than B, and B is nearer to the point where the line of sight passes closest to the centre. The spectrum of photon count against wavelength shows three peaks: X at about 21.110 cm, Y (the tallest) at about 21.115 cm, and Z (the smallest) at about 21.117 cm.

(iv) Describe the procedure and show the calculations by which you can determine the galactic rotation curve. By "galactic rotation curve" we mean the rotational speed of the galaxy $V(R)$ as a function of the distance from its center, $R$. You can consider your known variables to be $V_{r,max}$ (the maximum radial velocity along the line of sight), $R_0$ (distance from Sun to center of Galaxy), $V_0$ (the orbital velocity of the Sun around the Galactic center), and $l$, the galactic longitude.

(v) From here on, you can consider that we know the galactic rotation curve $V(R)$ from previous studies of 21 cm radiation. A new study now looks at a dense molecular cloud, and studies its $^{13}$CO emission. Stars are expected to form in molecular clouds of spiral galaxies, and as a result, molecular clouds can be used to trace the spiral structure of the Milky Way. Measuring the rotation curve was key to understanding the gas distribution in the Galaxy, since it was then possible to relate the spectroscopically observed radial velocity of a cloud to its galactocentric radius and distance. For a given cloud with galactic longitude $l$ and radial velocity $V_r$, there is a unique solution for its galactocentric radius $R$. Find $R$ as a function of $R_0$, $V_0$, $V(R)$, and $V_r$. You can consider $V(R)$ is known in this case even though $R$ is not known, coming from the studies of the galactic rotation curve that have determined the speed of the cloud at other points. The line of sight from the Sun at longitude $l$ crosses the circle of radius $R$ at a near point and a far point, on either side of the tangent point.

(vi) Find the solution of the distance to the cloud $d$ as a function of the galactocentric radius of the cloud $R$, galactic longitude $l$, and galactocentric radius of Sun $R_0$.

## Solution
(i) The line comes from the hyperfine transition of neutral hydrogen: the electron spin flips from parallel to antiparallel to the proton spin, releasing a low-energy photon of wavelength about 21 cm. (The official solution only refers to a reference page.)

(ii) Differential Galactic rotation gives each cloud a velocity relative to us, which Doppler shifts its line. The measured wavelength shift is converted to radial velocity with the Doppler formula.

(iii) Cloud A is at the same orbital radius as the Sun, so it has no velocity along the line of sight and no shift. Clouds B and C, closer to the centre, have positive radial velocities and are redshifted. C is much larger than B, so its line is stronger. Hence X = A, Y = C, Z = B.

(iv) With $\alpha$ the angle between the cloud's velocity and the line of sight,

$$V_r = V(R)\cos\alpha - V_0\sin l, \qquad R\cos\alpha = R_0\sin l$$

$$V_t = V(R)\sin\alpha - V_0\cos l, \qquad R\sin\alpha = R_0\cos l - d$$

The distance $d$ is unknown, but the radial velocity is maximal at the tangent point, where $\alpha = 0$, $d = R_0\cos l$ and $R = R_0\sin l$. Measuring $V_{r,max}$ at each longitude gives

$$V(R) = V_{r,max} + V_0\sin l = V_{r,max} + V_0\,\frac{R}{R_0}$$

(v) From the same equations, $V_r = V(R)R_0\sin l/R - V_0\sin l$, so

$$R = R_0\sin l\,\frac{V(R)}{V_r + V_0\sin l}$$

(vi) Eliminating $\alpha$,

$$d = R_0\cos l \pm\sqrt{R^2 - R_0^2\sin^2 l}$$

There are two solutions, the near and far kinematic distances, which share the same radial velocity. They coincide at the tangent point, where the radial velocity is maximal.
