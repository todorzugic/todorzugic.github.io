# New Project Card: "Websites, Big and Small"

## Problem

The "Things I've built" section (`#projects` in `index.html`) currently has 7 project cards but none of them cover general client website work spanning hand-coded builds, WordPress, and Webflow — work already referenced in the Skills section (Frontend: HTML/CSS, WordPress, Webflow) and the Experience section (the Al Muhaka role: "Designed and built the company website from scratch").

## Goal

Add an 8th project card to `.projects-grid` covering this range of website work, with no changes to any of the 7 existing cards' content, and no layout changes beyond adding the new card's own grid rule.

## Content

Matching the existing project-card markup structure exactly (see `.project-card` instances already in `index.html`'s `#projects` section — `.project-num` with a two-digit number + `.project-type`, `.project-name`, `.project-desc`, `.project-tech` tags, `.project-highlight`):

- **Number:** `08`
- **Type:** `Web Design`
- **Name:** `Websites, Big and Small`
- **Description:** `Dozens of client websites built end-to-end — some hand-coded from scratch, others on WordPress or Webflow, depending on what the client needed and how much control they wanted after launch.`
- **Tech tags:** `HTML/CSS`, `JavaScript`, `WordPress`, `Webflow`, `PHP`
- **Highlight:** `Whatever the client needed — from a fully custom build to a CMS they could edit themselves.`

## Implementation

- `index.html`: append a new `<div class="project-card">...</div>` as the 8th (last) child inside `.projects-grid`, immediately after the existing 7th card (`Unity & C++ Games`), using the exact same inner markup pattern (`.project-num` > `<span>08</span><span class="project-type">Web Design</span>`, `.project-name`, `.project-desc` as a `<p>`, `.project-tech` with 5 `.tech-tag` spans, `.project-highlight`).
- `assets/css/style.css`: add `.project-card:nth-child(8){grid-column:span 12}` immediately after the existing `.project-card:nth-child(7){grid-column:span 4}` rule (currently the last of 7 such rules). This makes the new card a full-width row on its own below the existing 3 rows (which total 7+5, 5+7, 4+4+4 = 12 columns each).
- No changes to any of the 7 existing `.project-card` elements' content or their existing `grid-column` rules.
- No changes needed to the mobile `@media(max-width:960px)` block — it already has `.project-card:nth-child(n){grid-column:span 12}`, which generically covers the new 8th card too.

## Out of scope

- No changes to any other section (skills, experience, contact, etc.).
- No changes to the 7 existing project cards.
- No new CSS classes or layout patterns — reuses the existing `.project-card` styling entirely.

## Verification

- Open the site locally and visually confirm the new "Websites, Big and Small" card renders as a full-width row below the existing 7 cards, styled identically to them (same hover effect, tech tags, highlight box styling).
- Confirm the 7 existing cards are unchanged in content and layout.
- Confirm at a phone-width viewport the new card stacks the same way the others do (full width, already true at all widths given `span 12`).
