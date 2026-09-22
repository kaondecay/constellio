# Home screen: Constellio orbit

Replace the current text-and-cards home page with a single centred scene: the word
**Constellio** in the middle, six section links slowly orbiting around it, over a quiet
starfield.

## What you get

- The name Constellio centred on the screen, large and calm.
- Six orbiting labels — Daily Puzzle, Resources, Problem bank, Our contest, AstroNews,
  Meet the team — drifting slowly around the name on elliptical paths.
- Hovering a label brightens it (and dims the others slightly); clicking opens that page.
- A subtle starfield behind everything, plus a faint glow behind the name.
- The orbit pauses while you hover, so a moving label is easy to click.
- On phones the orbit shrinks; if the ring gets too tight, the six links fall back to a
  simple centred list so nothing overlaps.
- Motion is disabled for visitors who ask their system to reduce animation.

## About the PDF

Send the PDF and I will match its look for this screen: lettering style for the word
Constellio, colours, and how the orbit is arranged. Until it arrives I will use the
site's existing dark palette and display font, then adjust once I can see it. If the PDF
uses a font that is not freely available on the web, I will pick the closest free match
and tell you which one.

## Technical notes

- Rewrite `src/routes/index.tsx` as a full-viewport centred scene; keep the existing
  `head()` metadata.
- Keep the `SECTIONS` list (six entries, current `to` targets) as the orbit source.
- Positions computed from a single animation angle via `requestAnimationFrame`, each item
  offset by 60 degrees on an ellipse; render as `<Link>` elements absolutely positioned
  with a translate transform. Hover state sets a paused flag and a `hovered` index.
- Starfield: a lightweight CSS/canvas layer of static points with slow twinkle — no
  Three.js on this page.
- Colours from existing tokens in `src/styles.css` only; add new tokens there if the PDF
  needs them.
- `prefers-reduced-motion` freezes the orbit at its initial layout.
