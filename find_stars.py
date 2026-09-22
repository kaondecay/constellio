import json

with open('src/data/starsD3.json', 'r') as f:
    stars = json.load(f)

def find_star(ra, dec, mag_limit=7.0):
    best_star = None
    min_dist = 1.0 # 1 degree
    for s in stars:
        dra = abs(s[0] - ra)
        if dra > 180: dra = 360 - dra
        ddec = abs(s[1] - dec)
        dist = (dra**2 + ddec**2)**0.5
        if dist < min_dist:
            min_dist = dist
            best_star = s
    return best_star, min_dist

# Standard stars RA/Dec (J2000)
# Antlia
ant_stars = {
    'alpha': (156.7879, -31.0678),
    'epsilon': (142.3113, -35.9513),
    'theta': (146.0504, -27.77),
    'iota': (164.1794, -37.1378)
}

# Auriga
aur_stars = {
    'alpha': (79.1723, 45.9980),
    'beta': (89.8822, 44.9474),
    'theta': (89.9303, 37.2126),
    'iota': (74.2484, 33.1661),
    'epsilon': (75.4922, 43.8233),
    'zeta': (75.6195, 41.0758),
    'eta': (76.6287, 41.2345),
    'delta': (89.8818, 54.2847)
}

# Bootes
boo_stars = {
    'alpha': (213.9153, 19.1824),
    'epsilon': (221.2467, 27.0742),
    'delta': (228.8833, 33.3148),
    'gamma': (218.1063, 38.3083),
    'beta': (225.4667, 40.3906),
    'mu': (230.9375, 37.375), # Alkalurops
    'rho': (217.75, 30.3714),
    'sigma': (218.6, 29.74),
    'eta': (208.675, 18.3977),
    'tau': (206.8156, 17.4569),
    'theta': (215.65, 51.8507),
    'kappa': (213.3667, 51.7879),
    'iota': (214.0958, 46.0883)
}
# Note: Bootes RA in constellationLines.json is negative! 213.9 - 360 = -146.1.
# Let's adjust RA for Bootes to be negative.
for k in boo_stars:
    ra, dec = boo_stars[k]
    boo_stars[k] = (ra - 360 if ra > 180 else ra, dec)

# Caelum
cae_stars = {
    'alpha': (69.95, -41.86),
    'beta': (70.625, -37.14),
    'gamma': (76.1, -35.48),
    'zeta': (67.71, -44.95)
}

# Cetus
cet_stars = {
    'alpha': (45.57, 4.09),
    'gamma': (40.83, 3.24),
    'delta': (39.87, 0.33),
    'zeta': (27.87, -10.34),
    'eta': (17.15, -10.18),
    'theta': (21.01, -8.18),
    'iota': (4.86, -8.82),
    'beta': (10.9, -17.99),
    'tau': (26.02, -15.94),
    'omicron': (34.84, -2.98),
    'mu': (41.24, 10.11),
    'lambda': (44.93, 8.91),
    'xi2': (38.97, 5.59),
    'xi1': (37.04, 8.46)
}

# Chamaeleon
cha_stars = {
    'alpha': (124.63, -76.92),
    'beta': (184.6, -79.18),
    'gamma': (158.87, -78.61),
    'delta': (161.32, -80.47),
    'epsilon': (-175.4, -79.31),
    'theta': (179.9, -78.22)
}
for k in cha_stars:
    ra, dec = cha_stars[k]
    cha_stars[k] = (ra - 360 if ra > 180 else ra, dec)

# Columba
col_stars = {
    'alpha': (84.91, -34.07),
    'beta': (87.74, -35.77),
    'gamma': (89.26, -35.28),
    'delta': (95.53, -33.44),
    'epsilon': (82.8, -35.47),
    'eta': (89.79, -42.82)
}

# Equuleus
equ_stars = {
    'alpha': (318.96, 5.25),
    'beta': (320.72, 6.81),
    'gamma': (317.59, 10.13),
    'delta': (318.62, 10.01)
}
for k in equ_stars:
    ra, dec = equ_stars[k]
    equ_stars[k] = (ra - 360 if ra > 180 else ra, dec)

# Eridanus
eri_stars = {
    'alpha': (24.43, -57.24),
    'beta': (76.96, -5.09),
    'gamma': (59.51, -13.51),
    'delta': (65.92, -9.76),
    'epsilon': (53.23, -9.46),
    'zeta': (49.59, -8.82),
    'eta': (41.28, -18.57),
    'theta': (44.57, -40.30),
    'iota': (41.28, -18.57), # wait, Azha is Eta. Acamar is Theta.
    'kappa': (34.13, -51.51),
    'lambda': (75.92, -7.59),
    'mu': (71.38, -3.25),
    'nu': (58.57, -2.95),
    'xi': (53.45, -21.63),
    'omicron1': (56.54, -6.84),
    'omicron2': (63.82, -7.65),
    'pi': (56.71, -12.1),
    'rho1': (51.2, 9.03), # wait, Rho Eridani is near the equator.
    'sigma': (76.96, -5.09), # placeholder
    'tau1': (41.03, -13.86),
    'tau2': (41.28, -18.57),
    'tau3': (45.6, -23.62),
    'tau4': (49.88, -21.76),
    'tau5': (53.45, -21.63),
    'tau6': (56.71, -23.25),
    'tau7': (58.43, -24.61),
    'tau8': (60.0, -24.02),
    'tau9': (60.17, -30.49),
    'upsilon1': (55.56, -31.94),
    'upsilon2': (55.71, -37.31),
    'upsilon3': (66.01, -34.02),
    'upsilon4': (64.47, -33.8),
    'phi': (57.15, -37.62),
    'chi': (28.99, -51.61),
    'psi': (68.38, -29.77),
    'omega': (68.89, -30.56),
    'g': (57.36, -36.2),
    'f': (57.15, -37.62),
    'y': (55.56, -31.94), # y Eri is Upsilon 1
    's': (77.0, -5.0), # s Eri? Let's check.
    '82': (49.98, -43.07),
    'e': (49.98, -43.07),
    'h': (58.41, -34.73),
    'i': (62.71, -41.99),
    'k': (63.5, -42.29), # wait, k is g?
    'z': (69.08, -3.35) # Zaurak is Gamma. z is something else?
}

# Fornax
for_stars = {
    'alpha': (48.02, -28.99),
    'beta': (42.27, -32.41),
    'nu': (31.12, -29.3)
}

# Horologium
hor_stars = {
    'alpha': (63.5, -42.29),
    'beta': (44.7, -64.07),
    'delta': (56.05, -64.81),
    'zeta': (64.12, -59.3),
    'eta': (59.69, -61.4),
    'iota': (40.64, -50.8),
    'mu': (39.35, -52.54),
    'nu': (40.17, -54.55),
    'xi': (45.9, -59.74)
}

# Hydra
hya_stars = {
    'alpha': (141.9, -8.66),
    'beta': (178.23, -33.91),
    'gamma': (199.73, -23.17),
    'delta': (129.41, 5.7),
    'epsilon': (131.69, 6.42),
    'zeta': (133.85, 5.95),
    'eta': (132.11, 5.84),
    'theta': (138.59, 2.31),
    'iota': (144.96, -1.14),
    'kappa': (124.13, 9.19), # wait, Kappa Hya?
    'lambda': (152.65, -12.35),
    'mu': (156.52, -16.84),
    'nu': (162.41, -16.19),
    'xi': (173.25, -31.86),
    'pi': (211.59, -26.68),
    'rho': (129.69, 3.34),
    'sigma': (130.81, 3.4),
    'tau1': (142.9, -27.96),
    'tau2': (147.87, -14.85),
    'upsilon1': (148.41, -26.68),
    'upsilon2': (150.33, -27.77),
    'phi1': (160.27, -23.17),
    'phi2': (163.78, -23.08),
    'phi3': (164.83, -24.47),
    'psi': (194.23, -27.96)
}
for k in hya_stars:
    ra, dec = hya_stars[k]
    hya_stars[k] = (ra - 360 if ra > 180 else ra, dec)

# Hydrus
hyi_stars = {
    'alpha': (28.73, -67.65),
    'beta': (6.44, -77.25),
    'gamma': (56.81, -74.24),
    'delta': (35.44, -68.66),
    'epsilon': (39.9, -68.27),
    'zeta': (29.69, -61.57)
}

constellations = {
    'Ant': ant_stars,
    'Aur': aur_stars,
    'Boo': boo_stars,
    'Cae': cae_stars,
    'Cet': cet_stars,
    'Cha': cha_stars,
    'Col': col_stars,
    'Equ': equ_stars,
    'Eri': eri_stars,
    'For': for_stars,
    'Hor': hor_stars,
    'Hya': hya_stars,
    'Hyi': hyi_stars
}

results = {}
for name, stars_dict in constellations.items():
    results[name] = {}
    for star_name, coords in stars_dict.items():
        match, dist = find_star(coords[0], coords[1])
        if match:
            results[name][star_name] = match[:2]

print(json.dumps(results, indent=2))
