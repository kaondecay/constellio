# Refine the Constellio home and navigation

## What will change

- Rework the home starfield so it contains more stars, keeps their size capped, leaves the centre sparse, and becomes progressively denser toward the edges.
- Shift the gold used by the stars, orbiting page names, and top navigation links toward a brighter, warmer orange-gold while preserving the dark celestial-blue setting.
- Set the top navigation page names in Alice, while keeping the Constellio wordmark in Madelyn.
- Turn the three-star artwork you supplied into a transparent icon and replace the circular mark beside the top-left Constellio title.

## Technical details

- Update the deterministic star generator in `src/routes/index.tsx` with edge-weighted placement, a larger star count, and a lower maximum size.
- Centralize the warmer gold and star tones in `src/styles.css`, add the Alice font, and use those semantic colors in the home and navigation.
- Create a transparent PNG from the uploaded artwork, store it through the project asset flow, and render it responsively in `src/components/SiteNav.tsx`.
- Check the home at desktop and mobile widths, then confirm the site builds without errors.
