# Refine the site-wide star field

## Changes
- Soften the current orange-gold accent slightly across stars, orbit labels, and navigation text.
- Rebalance the Home star distribution so stars remain visible throughout the center while staying modestly denser near the edges.
- Remove rectangular-looking star artifacts while preserving the current overall size range.
- Add a shared, deterministic star field to every non-Home page with an even distribution and consistent pattern.
- Keep page content and the Daily Puzzle readable above the decorative stars.

## Technical details
- Extract the star rendering into a reusable component with `home` and `uniform` variants.
- Use deterministic positions to prevent the pattern changing between visits or pages.
- Apply the uniform variant through shared page layouts and the Daily Puzzle screen.
- Verify desktop and mobile rendering, including the puzzle controls and empty pages.
