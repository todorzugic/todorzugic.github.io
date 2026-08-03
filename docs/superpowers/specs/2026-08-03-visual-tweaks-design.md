# Visual Tweaks: Font Swap, Favicon, Mobile Skills Grid

## Problem

Following the earlier structural restructure (index.html + assets/css/js/img), three visual issues remain on the live site:

1. The current heading font, Syne, has flat/"cut" stroke terminals that the user finds visually off.
2. There is no favicon — browser tabs show the generic default icon.
3. The "What I work with" skills section forces 6 skill cards into a 3-column grid on all screen sizes, including phones, where it looks cramped. Every other section (projects, experience, contact) already stacks to a single column below the site's existing 960px breakpoint, but `.skills-grid` was missed.

## Goal

Fix all three with pure visual/CSS/markup changes — no structural or behavioral changes beyond what's described below, no build tooling.

## Changes

### 1. Font swap: Syne → Orbitron

Chosen via a live visual comparison (three rounds of font candidates rendered side-by-side in a browser, narrowing from generic bold sans candidates to a hacker/sci-fi direction that matches the site's existing matrix-rain/terminal aesthetic). Orbitron was selected.

- `index.html`: update the Google Fonts `<link href="https://fonts.googleapis.com/css2?...">` to load `Orbitron:wght@700;800` instead of `Syne:wght@400;500;600;700;800`. Keep the existing `DM+Mono` and `DM+Sans` families in the same link, unchanged.
- `assets/css/style.css`: replace `font-family:'Syne',sans-serif` with `font-family:'Orbitron',sans-serif` in every rule that currently uses Syne:
  - `.nav-logo` (font-weight:800)
  - `.hero h1` (font-weight:800, letter-spacing:-3px)
  - `.section-title` (font-weight:800, letter-spacing:-2px)
  - `.skill-name` (font-weight:700, no letter-spacing override needed — none set beyond default)

    (Note: `.skill-name` in the current file has no explicit `letter-spacing`, only `.hero h1`, `.section-title`, `.project-name`, `.exp-role`, and `.contact-big` do — see below.)
  - `.project-name` (font-weight:800, letter-spacing:-.5px)
  - `.exp-role` (font-weight:700, letter-spacing:-.5px)
  - `.contact-big` (font-weight:800, letter-spacing:-3px)
- Orbitron is wider and more geometric than Syne. The negative `letter-spacing` values above were tuned for Syne and will likely look cramped or cause overlapping letterforms with Orbitron at the same values. Loosen each one during implementation (e.g. toward `0` or a smaller negative value) and verify visually in a browser — exact final values are an implementation-time judgment call per rule, checked against real rendered text, not fixed numbers decided in advance.
- No other properties (font-size, color, spacing, layout) change.

### 2. Favicon

- New file: `assets/img/favicon.svg` — a small square icon: background fill `#0a0a0a` (the site's `--bg` variable value), containing the text "TZ" in the accent green `#00e5a0` (the site's `--accent` value), set in the new Orbitron font at a bold weight. This mirrors the existing `.nav-logo` mark (`TZ` + accent-colored period) already in the nav bar, so the favicon matches the brand mark already on the page.
- `index.html`: add `<link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">` inside `<head>`, near the other font/meta links.

### 3. Skills grid mobile fix

- `assets/css/style.css`: inside the existing `@media(max-width:960px){...}` block, add `.skills-grid{grid-template-columns:1fr}` so the 6 skill cards stack to a single column below that breakpoint, consistent with how `.project-card`, `.exp-item`, and `.contact-inner` already collapse at the same breakpoint.
- No changes to the desktop (>960px) 3-column layout.

## Out of scope

- No changes to DM Sans (body) or DM Mono (labels/tags/nav) fonts.
- No changes to colors, layout structure, or JS behavior beyond the mobile grid reflow above.
- No build tooling introduced.

## Verification

- Open the site locally (static server) and visually confirm:
  - All 7 heading elements render in Orbitron, at a legible, non-overlapping letter-spacing, matching the site's dark/green aesthetic.
  - The browser tab shows the new favicon.
  - At a phone-width viewport (e.g. 375–430px) and at widths up to 960px, the skills grid shows one card per row with no cramping; above 960px it still shows 3 columns.
- No console errors (e.g. missing favicon file).
