---
name: Constellio
description: An astronomy olympiad archive, quiz and daily-puzzle site set inside a night observatory.
colors:
  sky-indigo: "oklch(0.115 0.04 258)"
  night-card: "oklch(0.145 0.032 265)"
  night-popover: "oklch(0.13 0.032 265)"
  night-raised: "oklch(0.19 0.035 265)"
  night-muted: "oklch(0.175 0.032 265)"
  parchment-white: "oklch(0.94 0.02 90)"
  dusk-grey: "oklch(0.68 0.03 260)"
  starlight-gold: "oklch(0.82 0.155 76)"
  starlight-gold-hero: "#ffc547"
  starlight-gold-bright: "oklch(0.93 0.15 78)"
  champagne: "#fef3c7"
  polar-blue: "oklch(0.86 0.07 227)"
  glacier-cyan: "oklch(0.78 0.12 200)"
  nebula-violet: "oklch(0.42 0.14 300)"
  flare-red: "oklch(0.62 0.22 25)"
  hairline: "oklch(1 0 0 / 0.08)"
  ink-on-gold: "oklch(0.16 0.04 265)"
typography:
  hero:
    fontFamily: "Sora Variable, Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.9rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Sora Variable, Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Sora Variable, Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  body-small:
    fontFamily: "Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  eyebrow:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.28em"
  mono-label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "10.5px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.22em"
  wordmark:
    fontFamily: "Madelyn, cursive"
    fontSize: "6.2rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  constellation:
    fontFamily: "Fraunces, ui-serif, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  gutter-mobile: "16px"
  gutter-desktop: "32px"
  stack: "24px"
  section: "32px"
  tap: "44px"
components:
  button-primary:
    backgroundColor: "rgba(255, 197, 71, 0.10)"
    textColor: "{colors.starlight-gold-hero}"
    typography: "{typography.body-small}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "rgba(255, 197, 71, 0.18)"
    textColor: "{colors.starlight-gold-hero}"
  button-champagne:
    backgroundColor: "rgba(254, 243, 199, 0.06)"
    textColor: "#fffbeb"
    typography: "{typography.body-small}"
    rounded: "{rounded.full}"
    padding: "8px 20px"
    height: "44px"
  button-ghost:
    backgroundColor: "rgba(255, 255, 255, 0.03)"
    textColor: "{colors.parchment-white}"
    typography: "{typography.body-small}"
    rounded: "{rounded.full}"
    padding: "12px 16px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.dusk-grey}"
    typography: "{typography.body-small}"
    rounded: "{rounded.full}"
    padding: "4px 16px"
    height: "44px"
  chip-active:
    backgroundColor: "rgba(254, 243, 199, 0.06)"
    textColor: "#fffbeb"
  input-line:
    backgroundColor: "transparent"
    textColor: "{colors.parchment-white}"
    typography: "{typography.body-small}"
    rounded: "0px"
    padding: "10px 0px"
    height: "44px"
  surface-card:
    backgroundColor: "rgba(255, 255, 255, 0.02)"
    textColor: "{colors.parchment-white}"
    rounded: "{rounded.2xl}"
  contest-badge:
    typography: "{typography.mono-label}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  nav-link:
    textColor: "{colors.dusk-grey}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  nav-link-active:
    textColor: "{colors.starlight-gold}"
---

# Design System: Constellio

## Overview

**Creative North Star: "The Night Observatory"**

Constellio is a dark dome at night. The room is a deep midnight-indigo sky with faint nebula haze at the edges, and stars that twinkle or breathe slowly. Inside it, the instruments are warm: actions, highlights and the brand mark glow in sodium-coloured **Starlight Gold**, the colour of city light on a night sky. The readouts are cold: counts, focus rings and the wordmark use icy **Polar Blue**. Text sits on the darkness in a warm parchment white. Nothing is lit unless it matters.

Surfaces are glass held up to the sky, not cards stacked on a page. They are hairline borders around an almost transparent fill with a slight blur, so the starfield keeps showing through. Depth comes from light (glows, tinted fills, translucent rules), not from drop shadows. Data reads like an observing log: monospaced eyebrows, dates and ratings, underline-only fields, and answer rows marked by a thin coloured rule on the left.

The confirmed rejection is the **generic SaaS dashboard**: white cards, blue primary buttons, stock shadcn defaults and the purple-gradient AI look. The shadcn primitives in `src/components/ui/` are scaffolding. The site's own pill classes (home `goldPill`/`ghostPill`, `src/components/quiz/styles.ts`) define how controls look.

**Key Characteristics:**
- One dark theme only: there is no light mode and the `.dark` block is unused shadcn scaffolding.
- Warm gold for action and emphasis, cold blue for focus and data. They are never swapped.
- Glass surfaces with hairline borders, and glow instead of shadow.
- Three voices in type: geometric sans (Sora) for headings, humanist sans (Manrope) for reading, mono (JetBrains Mono) for the instrument layer.
- A script wordmark (Madelyn) and a serif (Fraunces) for constellation names, as rare ceremonial accents.
- Slow, ambient motion (twinkle, breathe, gold pulse) that switches off under reduced motion.

## Colors

A near-black indigo sky lit by two opposed temperatures: warm Starlight Gold for whatever you can act on, cold Polar Blue for whatever you read or focus. The canonical values are `oklch` in `src/styles.css`, and new colours must be written in `oklch` too.

### Primary
- **Starlight Gold** (`oklch(0.82 0.155 76)`, token `--primary`): primary actions, the active nav item, difficulty stars, the eyebrow tint (`text-primary/80`), `--ring`, and the glowing star mark.
- **Starlight Gold, hero** (`#ffc547`): the literal gold of the home hero's primary pill and the glowing second half of the headline. It is slightly warmer and brighter than the token. Use it for marketing-grade emphasis only.
- **Starlight Gold, bright** (`oklch(0.93 0.15 78)`, `--gold-bright`): the hottest point of a glow.
- **Champagne** (Tailwind `amber-100`/`amber-50`): the quiet in-app gold of quiz primary buttons, active chips and picked answers. It is a pale tint at 4–10% fill with a 30–55% border, so a gold action doesn't shout inside a working screen.

### Secondary
- **Polar Blue** (`oklch(0.86 0.07 227)`, `--baby-blue`): focus rings on custom controls, result counts, subtitles, the hover rule on answer rows, surface hover borders (at 35%), and the icy wordmark.
- **Glacier Cyan** (`oklch(0.78 0.12 200)`, `--accent`): the shadcn accent slot. It is used rarely; don't introduce it in new custom work.

### Tertiary
- **Nebula Violet** (`oklch(0.42 0.14 300)`, `--nebula`) and a warm amber haze appear **only** as low-opacity radial gradients in the sky (`.sky-base`), never on a component.
- **Contest colours** (`src/lib/contestStyle.ts`): IOAA red-300, IOAA Jr. orange-300, OJAA amber-200 and ONAA sky-300, each as text at 85%, a 7% fill and a 15% border. They are for identification only and are never used as an accent elsewhere.
- **Flare Red** (`oklch(0.62 0.22 25)`, `--destructive`): errors and destructive actions. A wrong quiz answer uses a softer `red-300` rule on a 5% red fill.

### Neutral
- **Sky Indigo** (`oklch(0.115 0.04 258)`): the page background, overlaid by the `Starfield` sky.
- **Night Card / Popover / Raised / Muted** (`oklch(0.145 0.032 265)`, `0.13`, `0.19`, `0.175`): solid surfaces where glass would hurt legibility, such as popovers, menus and secondary fills.
- **Parchment White** (`oklch(0.94 0.02 90)`): the main text. It is warm, never pure white.
- **Dusk Grey** (`oklch(0.68 0.03 260)`): secondary text, inactive nav, labels and placeholders (at 55–60%).
- **Hairline** (`oklch(1 0 0 / 0.08)`): every border and divider. It is translucent white, so it reads the same on every surface. Dividers inside lists drop to 6%.

### Named Rules
**The Two Temperatures Rule.** Gold means "act or matters" and blue means "focus or data". A focus ring is blue, never gold, on custom controls, and a primary action is gold, never blue.

**The Translucent Hairline Rule.** Borders are white at 6–12% opacity (`white/[0.06]`, `[0.08]`, `[0.1]`, `[0.12]`), never a solid grey. A border that looks the same on the sky and on a card is correct.

**The Lit-Only-If-It-Matters Rule.** Glow (gold text-shadow or box-shadow) goes on at most one or two things per screen: the brand mark, the primary action, a live indicator. If everything glows, nothing does.

## Typography

**Display Font:** Sora Variable (with Manrope Variable and system sans as fallback). It is geometric, slightly technical and confident.
**Body Font:** Manrope Variable (with system sans as fallback). It is a humanist sans that stays readable in long solutions and the problem bank.
**Label/Mono Font:** JetBrains Mono (400, 500). It is the instrument layer: eyebrows, dates, years, ratings, counts and contest badges.
**Ceremonial:** Madelyn (script) for the word "Constellio" only, in nav, hero and sun emblem, with an icy glow. Fraunces (serif, 400/500) for constellation names inside the Constellio game only.

### Hierarchy
- **Hero** (Sora 600, 2.6rem → 3.4rem → 3.9rem, line-height 1.04, tracking −0.035em): the home headline only.
- **Headline** (Sora 600, 2.25rem on mobile → 3rem from md, tracking −0.03em): every page `<h1>` through `PageShell`.
- **Title** (Sora 600, 1.875–2.25rem, tracking −0.03em): section `<h2>`. All h1–h3 get −0.02em tracking by default.
- **Body** (Manrope 400, 1rem, line-height ~1.625, max width about 42rem for intros): statements, solutions and descriptions.
- **Body small** (Manrope, 0.8125–0.875rem): nav (13px), controls, list rows and answer choices.
- **Eyebrow** (JetBrains Mono, 11px, uppercase, tracking 0.28em, `utility eyebrow`): the section label above a title, usually in Starlight Gold at 80%.
- **Mono label** (JetBrains Mono, 10.5px, uppercase, tracking 0.2–0.22em): form labels, list numbering and badges. Use `tabular-nums` for figures.

### Named Rules
**The Instrument Layer Rule.** Every number a student compares (years, ratings, counts, problem numbers, timers) is set in JetBrains Mono. Prose is never set in mono.

**The One Script Rule.** Madelyn appears only as the Constellio wordmark. It is never used for a heading or a decoration.

## Layout

- **Page shell:** `PageShell` centres a column at `max-w-4xl` (56rem) for reading and `max-w-6xl` (72rem) when `wide` for grids. The home page and nav use `max-w-7xl`. Intros are capped at `max-w-2xl`, and short copy at `max-w-xl`.
- **Gutters:** 16px on mobile (`px-4`, the home page uses `px-5`) and 32px from md (`px-8`). Pages start 32–40px below the 64px (`h-16`) nav.
- **Rhythm:** the title block, then 32px (`mt-8`), then content stacked at 24px (`space-y-6`). Inside a list, rows are separated by hairlines, not gaps (`border-b border-white/[0.06]`, `py-3.5`–`py-5`).
- **Breakpoints:** Tailwind defaults (sm 640, md 768, lg 1024, xl 1280). The nav collapses to a sheet below `lg`. The sky switches to a phone composition below 768px.
- **Touch:** below `lg`, every tappable control is at least 44px tall (`min-h-11 lg:min-h-0`, the `TAP` constant). Desktop keeps compact sizes.
- **Density:** lists and filters are dense, like a log. Marketing sections breathe (`py-14`, `mt-14`).

## Elevation & Depth

Constellio is **flat glass lit from within**. Depth comes from translucency (2–8% white fills over the starfield, `backdrop-blur`), hairline borders and glow. Dark drop shadows are reserved for things that float above the page: menus and dialogs.

**Shadow vocabulary:**
- **Gold halo** (`0 0 24px rgba(255,197,71,0.16)`): the hero primary pill.
- **Champagne halo** (`0 0 24px -12px oklch(0.93 0.07 88 / 0.55)`): quiz primary buttons.
- **Point glow** (`0 0 8px var(--gold-glow)` / `0 0 8px var(--baby-blue-glow)`): small status dots and markers.
- **Mark pulse** (`drop-shadow(0 0 3px → 7px var(--gold-glow-soft → --gold-glow))`, 3.2s): the CelestialMark.
- **Floating menu** (`0 24px 48px -16px rgba(0,0,0,0.7)`): nav dropdowns, on `bg-background/95` with `backdrop-blur-xl`.
- **Modal** (`0 32px 80px -24px rgba(0,0,0,0.8)`): the large overlay panel.
- **Inset hairline** (`inset 0 0 0 1px rgba(255,255,255,0.04)`): the sliding thumb of the en/ro toggle.

**The Glow-Not-Shadow Rule.** Anything resting on the page is lifted by light, not by darkness. A black drop shadow is allowed only on a layer that truly floats (menu, dialog, popover).

## Shapes

- **Pills everywhere you click:** buttons, chips, filters, search, badges, nav links and the language toggle are fully rounded (9999px, the most common radius in the codebase).
- **Surfaces:** glass cards use 16px (`surface` → `--radius-2xl`). Dropdown menus use 12px. Hover rows inside lists use 8px.
- **Base radius:** `--radius` is 8px, with sm 4px and md 6px for small shadcn primitives and tooltips.
- **Rules as shape:** answer choices and log rows are marked by a 1–2px vertical rule on the left (`before:` pseudo-element), not a box.
- **Fields:** the signature input is underline-only (a 1px bottom border), like a line in an observing log. The problem-bank search is the one exception: a pill field.

## Components

### Buttons
*Pills of light: tinted glass, never a solid fill.*
- **Primary, hero** (`goldPill`, home): a full pill with a 50% `#ffc547` border, a 10% gold fill, gold semibold 14px text and a soft gold halo. Padding is 12px × 24px. Hover: border 80%, fill 18%. Focus: a 2px gold ring offset from the background. It may carry a tilted yellow sticker badge (`#ffe03a` on `#1a1300`).
- **Primary, in-app** (`btnPrimary`, quiz): a champagne pill with an `amber-100/30` border, a 6% fill and `amber-50` text. Padding is 8px × 20px, with a 44px minimum height on touch screens. Hover: border 55%, fill 10%. Focus: a 2px `amber-100/60` ring. Disabled: 40% opacity.
- **Ghost** (`ghostPill`, `btnGhost`): a hairline pill (`white/[0.1]` or `sky-200/15`) with a 3% fill and parchment text at 85–90%. Hover brightens the border to 25–40%. Focus: a 2px Polar Blue ring.
- **Text and link buttons:** Dusk Grey or Polar Blue text that underlines on hover (offset 4px), with a Polar Blue focus ring.
- Arrow icons (lucide `ArrowRight`, 16px) nudge 2px right on hover.

### Chips and filters
*Quiet until chosen.* Pills with a hairline border and Dusk Grey text. Active: a champagne border at 40%, a 6% fill and `amber-50` text. Problem-bank filter toggles and the "clear" pill use Starlight Gold at 50% border and 10% fill, with mono 11px uppercase text.

### Contest badge
*Identification, not decoration.* A pill with 2px × 8px padding, mono 10.5px text and the contest's own tint (text 85%, fill 7%, border 15%), followed by the year at 75% opacity. Filters pair it with an 8px dot in the same hue.

### Difficulty stars
Five lucide stars at 13px with a 1.6 stroke. Filled stars are Starlight Gold at 80%, empty ones Dusk Grey at 35%. A hover tooltip gives the label (Very easy … Very hard).

### Inputs
*A line in an observing log.* `inputLine`: no box, a 1px bottom border at `white/[0.12]`, 10px vertical padding, and a placeholder at 55%. Focus turns the line Polar Blue at 70%, with no ring. Labels use the mono label style above the line.

### Answer rows (signature)
`choiceRow`: a full-width row with a hairline bottom border and a 1px rule on the left that is the only state signal. Idle: hover adds a 2.5% fill and a Polar Blue rule at 50%. Picked: a champagne fill and rule. Correct: a 2px `amber-200` rule. Wrong: a 2px `red-300` rule on a 5% red fill.

### Cards and surfaces
`surface`: a 16px radius, a 1px hairline border, a 2% white fill and a 6px backdrop blur. `surface-hover`: the border turns Polar Blue at 35% and the fill rises to 4% (150ms). Lists in the problem bank are not cards: they are hairline-divided rows with an 8px-radius hover fill at 2.5%.

### Navigation
*Floating over the sky.* The nav is 64px tall with a CelestialMark (gold, pulsing) and the Madelyn wordmark. Links are 13px Manrope pills (6px × 12px): inactive in Dusk Grey at 80%, active in Starlight Gold. Dropdowns open on hover or focus (fade plus a 4px rise, 200ms) into a 12px-radius panel on `background/95` with a blur, hairline dividers and the floating-menu shadow. Below `lg`, a 44px round button opens a sheet with numbered mono links. The en/ro toggle is a mono pill with a sliding inset thumb.

### Starfield (signature)
The `Starfield` component is the backdrop of every page. A layered `.sky-base` (an indigo gradient, an amber nebula low left and a violet one high right) sits under a vignette. Sharp stars twinkle (about 5s) and soft stars breathe (about 11s). On phones, the nebulae move inward and brighten. Text always sits on the dark centre.

## Do's and Don'ts

### Do:
- **Do** write every new colour in `oklch` and register it in `@theme inline` as `src/styles.css` instructs.
- **Do** make clickable controls pills (9999px), with a translucent fill (3–10%) and a translucent border.
- **Do** use Starlight Gold (`oklch(0.82 0.155 76)`) or Champagne for primary actions and Polar Blue (`oklch(0.86 0.07 227)`) for focus rings and data highlights.
- **Do** set eyebrows, dates, years, ratings and counts in JetBrains Mono, using the `eyebrow` utility (11px, 0.28em, uppercase) for section labels.
- **Do** separate list rows with `white/[0.06]` hairlines instead of gaps or card boxes.
- **Do** keep tappable controls at least 44px tall below `lg` (`min-h-11 lg:min-h-0`).
- **Do** put every page inside `PageShell` over the `Starfield`, so the sky stays continuous.
- **Do** pair every ambient animation with a `prefers-reduced-motion: reduce` opt-out.

### Don't:
- **Don't** build a generic SaaS dashboard look: no white or light cards, no solid blue primary buttons, no stock shadcn `Button` defaults in routes, and no purple-gradient AI styling.
- **Don't** add a light theme or rely on the unused `.dark` block.
- **Don't** use solid grey borders or opaque card backgrounds over the sky. Use the translucent hairline and glass `surface`.
- **Don't** use dark drop shadows on resting elements. Lift them with glow, and keep black shadows for menus, popovers and dialogs.
- **Don't** use pure white (`#fff`) for body text. Use Parchment White.
- **Don't** use Madelyn anywhere but the Constellio wordmark, or Fraunces outside the game's constellation names.
- **Don't** use contest colours (red, orange, amber, sky) as general accents. They identify contests only.
- **Don't** make more than one or two elements glow on a screen.
