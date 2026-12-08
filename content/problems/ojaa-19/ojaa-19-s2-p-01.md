---
id: ojaa-19-s2-p-01
title: Separarea satelitului și mișcarea navetei spațiale
contest: OJAA
year: 2019
round: Seniori 2
topics: [Celestial Mechanics, Energy Conservation]
difficulty: 4
answer: v = \sqrt{\frac{kM_P}{3R_P}}, v_1 = \sqrt{\frac{2kM_P}{3R_P}}, v_2 = 2\sqrt{\frac{kM_P}{15R_P}}
---

## Problem

Un satelit cuplat la o navetă spațială evoluează în jurul Pământului pe o orbită circulară cu raza $r=3R_P$ unde $R_P$ este raza Pământului. La un moment dat satelitul se desprinde de naveta spațială, ieșind din câmpul gravitațional al Pământului către o altă planetă. Naveta spațială va evolua în continuare ca urmare a desprinderii satelitului pe o orbită în formă de elipsă, având distanța minimă față de Pământ de $2R_P$. Calculați viteza sistemului satelit-navetă $v$, viteza satelitului pe noua traiectorie de evadare $v_1$ și viteza navetei spațiale la părăsirea acesteia de către satelit $v_2$.

## Solution

Pentru mișcarea inițială pe cerc, viteza sistemului este:
$$ v = \sqrt{\frac{k M_P}{3 R_P}} $$
Viteza minimă de evadare a satelitului care va descrie o orbită parabolică se determină din conservarea energiei:
$$ \frac{m v_1^2}{2} - \frac{k m M_P}{3 R_P} = 0 \implies v_1 = \sqrt{\frac{2 k M_P}{3 R_P}} $$
Pentru naveta spațială care trece pe o elipsă cu perigeul la $2R_P$, aplicăm conservarea energiei și a momentului cinetic între punctul de separare ($3R_P$) și perigeu ($2R_P$):
$$ \frac{m_2 v_2^2}{2} - \frac{k m_2 M_P}{3 R_P} = \frac{m_2 u^2}{2} - \frac{k m_2 M_P}{2 R_P} $$
Din conservarea momentului cinetic ($v_2 \cdot 3R_P = u \cdot 2R_P \implies u = \frac{3}{2} v_2$):
$$ v_2 = 2\sqrt{\frac{k M_P}{15 R_P}} $$
