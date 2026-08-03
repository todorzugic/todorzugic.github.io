# Visual Tweaks Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Swap the site's heading font from Syne to Orbitron, add a "TZ" monogram favicon, and fix the skills-grid layout so it stacks to one column on phones instead of staying at a cramped 3 columns.

**Architecture:** Pure static HTML/CSS/SVG edits to the existing files (`index.html`, `assets/css/style.css`) plus one new small SVG asset (`assets/img/favicon.svg`). No build tool, no JS changes.

**Tech Stack:** Plain HTML5, CSS3, hand-written SVG. Google Fonts (Orbitron) via the existing `<link>` tag pattern.

## Global Constraints

- No visual/behavioral changes beyond what's described in each task (per spec's "Out of scope").
- No changes to DM Sans (body) or DM Mono (labels/tags/nav) fonts.
- No build tooling introduced.
- Site variables in `assets/css/style.css:1`: `--bg:#0a0a0a`, `--accent:#00e5a0`.
- Existing mobile breakpoint is `@media(max-width:960px)` in `assets/css/style.css` (currently one `@media` block, containing rules for `nav`, `.nav-links`, `.hero`, `.hero-right`, `section`, `.project-card:nth-child(n)`, `.exp-item`, `.contact-inner`, `footer`).

---

### Task 1: Swap heading font from Syne to Orbitron

**Files:**
- Modify: `index.html:9` (Google Fonts `<link>`)
- Modify: `assets/css/style.css` (7 rules: `.nav-logo`, `.hero h1`, `.section-title`, `.skill-name`, `.project-name`, `.exp-role`, `.contact-big`)

**Interfaces:**
- Consumes: nothing from other tasks in this plan.
- Produces: every element that previously rendered in `'Syne'` now renders in `'Orbitron'`. Task 2 (favicon) reuses the `Orbitron` font family loaded here to render its "TZ" text, so it depends on this task's Google Fonts `<link>` change being in place first.

- [ ] **Step 1: Update the Google Fonts link in index.html**

Current line 9 of `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap" rel="stylesheet">
```

Replace with (only the `Syne:wght@...` segment changes to `Orbitron:wght@700;800` — the two weights actually used, see Step 2 — everything else on the line is unchanged):

```html
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap" rel="stylesheet">
```

- [ ] **Step 2: Verify the link change**

Run: `Select-String -Path index.html -Pattern "Syne"` — expect no matches.
Run: `Select-String -Path index.html -Pattern "Orbitron"` — expect one match, on the font `<link>` line.

- [ ] **Step 3: Replace font-family in the 7 CSS rules**

In `assets/css/style.css`, these are the exact current rules (grep for `Syne` to find them if line numbers have shifted):

```css
.nav-logo{font-family:'Syne',sans-serif;font-weight:800;font-size:18px;letter-spacing:-.5px;color:var(--text);text-decoration:none}
.hero h1{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(52px,8vw,88px);line-height:.95;letter-spacing:-3px;margin-bottom:28px;opacity:0;animation:fadeUp .6s ease forwards .2s}
.section-title{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(32px,5vw,52px);letter-spacing:-2px;line-height:1.05;margin-bottom:60px}
.skill-name{font-family:'Syne',sans-serif;font-weight:700;font-size:19px;margin-bottom:16px;letter-spacing:-.5px}
.project-name{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(20px,2.5vw,28px);letter-spacing:-.5px;line-height:1.1;margin-bottom:14px}
.exp-role{font-family:'Syne',sans-serif;font-weight:700;font-size:20px;letter-spacing:-.5px;margin-bottom:6px}
.contact-big{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(40px,6vw,72px);letter-spacing:-3px;line-height:.95;margin-bottom:32px}
```

Replace each `font-family:'Syne',sans-serif` with `font-family:'Orbitron',sans-serif`, and loosen the negative `letter-spacing` values since Orbitron is wider and more geometric than Syne. Use these starting values (verify visually in Step 5 and adjust further if any text still looks cramped or overlapping):

```css
.nav-logo{font-family:'Orbitron',sans-serif;font-weight:800;font-size:18px;letter-spacing:0;color:var(--text);text-decoration:none}
.hero h1{font-family:'Orbitron',sans-serif;font-weight:800;font-size:clamp(52px,8vw,88px);line-height:.95;letter-spacing:-1px;margin-bottom:28px;opacity:0;animation:fadeUp .6s ease forwards .2s}
.section-title{font-family:'Orbitron',sans-serif;font-weight:800;font-size:clamp(32px,5vw,52px);letter-spacing:-.5px;line-height:1.05;margin-bottom:60px}
.skill-name{font-family:'Orbitron',sans-serif;font-weight:700;font-size:19px;margin-bottom:16px;letter-spacing:0}
.project-name{font-family:'Orbitron',sans-serif;font-weight:800;font-size:clamp(20px,2.5vw,28px);letter-spacing:0;line-height:1.1;margin-bottom:14px}
.exp-role{font-family:'Orbitron',sans-serif;font-weight:700;font-size:20px;letter-spacing:0;margin-bottom:6px}
.contact-big{font-family:'Orbitron',sans-serif;font-weight:800;font-size:clamp(40px,6vw,72px);letter-spacing:-1px;line-height:.95;margin-bottom:32px}
```

Note: `.skill-name`'s original `letter-spacing:-.5px` and the others' values are all loosened toward `0` here as a starting point — Orbitron has wide, fairly uniform letter widths (it's often set with zero or positive tracking), so `0` is a safe default. Tighter values (`-1px` on the two largest headings, `.hero h1` and `.contact-big`) are kept since those render at 40-88px where a little negative tracking still reads fine; verify this holds in Step 5.

- [ ] **Step 4: Verify no `Syne` references remain**

Run: `Select-String -Path assets/css/style.css -Pattern "Syne"` — expect no matches.
Run: `Select-String -Path assets/css/style.css -Pattern "Orbitron"` — expect 7 matches (one per rule above).

- [ ] **Step 5: Visually verify in a browser**

Start a local static server from the repo root (`python -m http.server 8000`) and open `http://localhost:8000/`. Confirm:
- The hero name ("Todor Zugic."), nav logo ("TZ."), section titles ("What I work with", "Things I've built", etc.), skill card names, project names, experience roles, and the "Let's work together." contact heading all render in Orbitron.
- No letters visually overlap or touch at any of the affected sizes (18px nav logo up to 88px hero heading). If any do, reduce that rule's `letter-spacing` magnitude further (move it closer to `0` or positive) and re-check.
- No console errors related to the font (e.g. 404 on the Google Fonts URL).

Stop the server afterward (Ctrl+C).

- [ ] **Step 6: Commit**

```bash
git add index.html assets/css/style.css
git commit -m "Swap heading font from Syne to Orbitron"
```

---

### Task 2: Add a "TZ" monogram favicon

**Files:**
- Create: `assets/img/favicon.svg`
- Modify: `index.html` (add a `<link rel="icon">` in `<head>`)

**Interfaces:**
- Consumes: the Orbitron font now loaded via Google Fonts (Task 1) — the favicon SVG references `font-family="Orbitron"` for its text, matching the nav logo's font.
- Produces: `assets/img/favicon.svg`, referenced from `index.html` via `<link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">`. No later task depends on this.

- [ ] **Step 1: Create the favicon SVG**

Write this exact content to `assets/img/favicon.svg`:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" fill="#0a0a0a"/>
  <text x="32" y="40" font-family="Orbitron, sans-serif" font-weight="800" font-size="26" fill="#00e5a0" text-anchor="middle">TZ</text>
</svg>
```

This mirrors the existing nav-bar mark (`<a class="nav-logo">TZ<span>.</span></a>` in `index.html`, styled dark background with the accent-green "TZ") at favicon scale. SVG favicons render as static vector art by the browser — they do not depend on the page's own Google Fonts `<link>` being loaded, since browsers fall back to a default sans-serif for the `<text>` element if "Orbitron" isn't available in that context. This is expected and acceptable at 64x64 icon size (the two-letter monogram stays legible in any sans-serif fallback).

- [ ] **Step 2: Add the favicon link to index.html**

In `index.html`, inside `<head>`, add this line right after `<meta name="viewport" ...>` and before the `<title>` tag (or immediately after `<title>` — placement among the `<head>` metadata tags doesn't matter, just keep it inside `<head>`):

```html
<link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
```

- [ ] **Step 3: Verify the file and link**

Run: `Test-Path assets/img/favicon.svg` (PowerShell) — expect `True`.
Run: `Select-String -Path index.html -Pattern "favicon"` — expect one match.

- [ ] **Step 4: Visually verify in a browser**

With the local static server still running (or restarted: `python -m http.server 8000`), open `http://localhost:8000/` and confirm the browser tab shows the new dark-square "TZ" icon instead of the generic default. Check the browser console for a 404 on `assets/img/favicon.svg` — there should be none.

- [ ] **Step 5: Commit**

```bash
git add assets/img/favicon.svg index.html
git commit -m "Add TZ monogram favicon"
```

---

### Task 3: Fix skills grid to stack on mobile

**Files:**
- Modify: `assets/css/style.css` (the existing `@media(max-width:960px){...}` block)

**Interfaces:**
- Consumes: nothing from Tasks 1-2.
- Produces: `.skills-grid` behavior below 960px viewport width. No later task depends on this.

- [ ] **Step 1: Locate the current media query**

Find this line in `assets/css/style.css` (grep for `@media` to find it if it has shifted):

```css
@media(max-width:960px){nav{padding:16px 24px}.nav-links{display:none}.hero{grid-template-columns:1fr;padding:100px 24px 80px}.hero-right{display:none}section{padding:60px 24px}.project-card:nth-child(n){grid-column:span 12}.exp-item{grid-template-columns:1fr;gap:16px}.contact-inner{grid-template-columns:1fr;gap:40px}footer{padding:20px 24px;flex-direction:column;gap:12px;text-align:center}}
```

- [ ] **Step 2: Add `.skills-grid` to the media query**

Replace it with (only the new `.skills-grid{grid-template-columns:1fr}` clause is added, inserted after `.hero-right{display:none}` and before `section{padding:60px 24px}` — everything else on the line is unchanged):

```css
@media(max-width:960px){nav{padding:16px 24px}.nav-links{display:none}.hero{grid-template-columns:1fr;padding:100px 24px 80px}.hero-right{display:none}.skills-grid{grid-template-columns:1fr}section{padding:60px 24px}.project-card:nth-child(n){grid-column:span 12}.exp-item{grid-template-columns:1fr;gap:16px}.contact-inner{grid-template-columns:1fr;gap:40px}footer{padding:20px 24px;flex-direction:column;gap:12px;text-align:center}}
```

- [ ] **Step 3: Verify the change**

Run: `Select-String -Path assets/css/style.css -Pattern "\.skills-grid\{grid-template-columns:1fr\}"` — expect one match, inside the `@media(max-width:960px)` line.

Confirm the desktop rule is untouched — run: `Select-String -Path assets/css/style.css -Pattern "\.skills-grid\{display:grid"` — expect one match, still `grid-template-columns:repeat(3,1fr)` (the non-media rule), unchanged.

- [ ] **Step 4: Visually verify in a browser at a phone viewport**

With the local static server running, open `http://localhost:8000/` in a browser and use dev tools to set the viewport to a phone width (e.g. 390x844) or resize the window below 960px wide. Confirm:
- The 6 skill cards in the "What I work with" section stack in a single column, full width, one per row — no cramping, all skill tags wrap normally within each card.
- Resizing back above 960px restores the original 3-column grid.
- Every other section that was already responsive (projects, experience, contact, footer) still behaves as before — this change should not affect them.

- [ ] **Step 5: Commit**

```bash
git add assets/css/style.css
git commit -m "Stack skills grid to 1 column below 960px"
```

---

## Self-Review Notes

- **Spec coverage:** Task 1 covers the font swap (spec section 1), Task 2 covers the favicon (spec section 2), Task 3 covers the skills grid mobile fix (spec section 3). All three spec sections have a corresponding task.
- **No placeholders:** every step gives exact file paths, exact current/replacement text, and runnable verification commands.
- **Type/name consistency:** `assets/img/favicon.svg` is named identically in Task 2's file creation, index.html link, and verification steps. The `--bg`/`--accent` hex values (`#0a0a0a`/`#00e5a0`) used in the favicon match the values already defined in `assets/css/style.css:1`, copied verbatim rather than re-derived.
