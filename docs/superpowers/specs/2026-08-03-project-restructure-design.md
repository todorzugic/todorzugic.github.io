# Project Restructure Design

## Problem

The repo (`todorzugic.github.io`, a GitHub Pages personal portfolio) currently consists of a single 396-line `index.html` containing inline `<style>` (~116 lines), an inline base64-encoded avatar image (one ~82KB line), the page markup, and inline `<script>` (~145 lines) with canvas animations. This is hard to read, edit, or diff, and mixes unrelated concerns (styling, behavior, content, binary data) into one file.

## Goal

Reorganize into a conventional static-site file structure with no functional or visual changes — same site, same behavior, just split into readable, purpose-specific files. No build tool is introduced; GitHub Pages continues to serve `index.html` directly from the repo root.

## Structure

```
/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── img/
│       └── avatar.png
├── README.md
└── .gitignore
```

- `index.html`: markup only. `<style>` block replaced with `<link rel="stylesheet" href="assets/css/style.css">` in `<head>`. `<script>` block replaced with `<script src="assets/js/main.js"></script>` before `</body>`. The inline `<img src="data:image/png;base64,...">` (or equivalent CSS/HTML embedding) replaced with a reference to `assets/img/avatar.png`.
- `assets/css/style.css`: exact contents of the current `<style>` block, verbatim.
- `assets/js/main.js`: exact contents of the current `<script>` block, verbatim.
- `assets/img/avatar.png`: the base64 payload decoded to a real PNG file.
- `README.md`: keep existing description, optionally add a one-line note on the structure (e.g. "static site, no build step").
- `.gitignore`: standard OS-cruft entries (`.DS_Store`, `Thumbs.db`).

## Out of scope

- No visual, behavioral, or content changes to the site.
- No build tooling, bundler, or framework.
- No further feature changes — those come after this restructure, in a separate follow-up.

## Verification

- Open `index.html` in a browser (e.g. via a local static server or `file://`) and confirm the page renders identically: fonts, colors, avatar image, canvas animations (matrix rain + background grid surges), hover effects, and scroll-reveal all work as before.
- Confirm no console errors for missing assets.
