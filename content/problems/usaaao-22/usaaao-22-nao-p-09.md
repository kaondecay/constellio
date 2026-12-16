---
id: usaaao-22-nao-p-09
title: A vertical wall sundial and its equinox line
contest: USAAAO
year: 2022
round: NAO
topics: [Spherical astronomy, Time]
difficulty: 5
answer: a) top: winter solstice, middle: equinoxes, bottom: summer solstice, b) $\delta = 0$, e) Southwest-Northeast
---

## Problem

While on a walk in Princeton University, Leo stumbled upon the following sundial, mounted on the southern wall of a building:

![Vertical sundial on the wall of Fisher Hall with hour lines and three curves](/problems/usaaao-22-nao-p-09-sundial.png)

Figure 1: Picture taken by Leo Yao, December 2020.

He was familiar with the lines pointing outwards from the center, marking off time of day. However, he also noticed the three curves crossing the other lines. After a bit of thought, he realized these curves marked off the path of the shadow on the equinoxes and solstices.

(a) For each of the two equinoxes and solstices, match the day to the curve (top, middle, bottom) denoting the path of the shadow on that day. (No explanation needed)

(b) For the days corresponding to the middle curve, what is the declination of the Sun on those days? Assume the length of the day is small compared to the length of the year. (No explanation needed)

He then noticed that the middle curve seemed to be a straight line, and started thinking about if this is the case. He first considered a simpler system: a stick mounted vertically on a flat surface, casting a shadow on flat ground.

(c) Consider the shadow of the tip of the stick, which might possibly trace a straight line over the course of the day. Explain why, if this happens, it can only happen on a day when the Sun's declination is that determined above. (This part can be solved independently, or as part of your solution for the next part.)

(d) Prove that, for the Sun's declination determined above, the shadow of the tip of the stick traces a straight line over the course of the day. Any method is acceptable, as long as it is presented clearly and rigorously. For example, one possible method might involve: determining the orientation of the line and explaining why it must be in this orientation; determining the length of the shadow for a given position of the Sun in alt-az coordinates; deriving a relation between altitude and azimuth given that the tip of the shadow is on the line; determining a constant quantity and showing that it is constant over all positions of the Sun that day. If you skipped the previous part, make sure your proof also shows the inverse.

After figuring out the simpler case, Leo realized that he could easily generalize it to the sundial mounted on the wall. He then started thinking about other ways the model and the sundial on the wall differed, and thought about the orientation of the center line, noticing that it was not perfectly horizontal, but instead slanted.

(e) Based on the picture and the orientation of the center line, does the wall run perfectly East-West, or does it run Northeast-Southwest or Southeast-Northwest? Explanation needed for credit. Assume the wall is perfectly vertical. This part can be solved independently of the previous two parts.

## Solution

**(a)** On a vertical south wall a higher Sun casts a longer shadow downward. So the top curve is the winter solstice (the visible shadow in this December picture is near it), the bottom curve is the summer solstice and the middle curve corresponds to both equinoxes.

**(b)** $\delta = 0$.

**(c)** The Sun's daily path is symmetric about the meridian, so the line would have to run exactly East-West, at a finite distance from the stick (the shadow at noon is finite). At sunset the shadow becomes infinitely long. If the Sun does not set exactly due West, the far shadow has a growing North-South component, which contradicts the line being at a finite distance. Sunset due West means $\delta = 0$.

**(d)** Place the tip of the stick at the centre of the celestial sphere. With $\delta = 0$ the Sun moves on a great circle, so all the rays through the tip lie in one plane (the plane of the celestial equator). The shadow of the tip is the intersection of that plane with the ground, which is a straight line. The same argument holds for a wall or any other plane.

Analytically: let $a$ be the azimuth minus $90^\circ$, $h$ the altitude and $\phi$ the latitude. The northward distance of the shadow tip for a stick of length $h_0$ is $h_0\sin a/\tan h$. The coordinate transformation is $\sin\delta = \sin\phi\sin h - \cos\phi\cos h\sin a$, so

$$\frac{\sin a}{\tan h} = \tan\phi - \frac{\sin\delta}{\cos\phi\,\sin h}$$

This is constant during the day (equal to $\tan\phi$) only if $\delta = 0$.

**(e)** On the equinox, consider two Sun positions equidistant from noon: the altitudes are equal and the azimuths symmetric about South. The shadow line in the picture drops toward the right (East), whereas it would be horizontal on a wall running exactly East-West. This means the left (West) end of the wall juts out toward the observer, so the wall runs Southwest-Northeast. (The real Fisher Hall is indeed oriented this way.)

Problem adapted and extended from Roberto Boczko and Lucas Carrit Delgado Pinheiro.
