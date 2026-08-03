# Project Restructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Split the single 396-line `index.html` (inline CSS, inline base64 avatar image, inline JS) into a conventional static-site file structure (`index.html` + `assets/css/style.css` + `assets/js/main.js` + `assets/img/avatar.png`) with zero visual or behavioral change.

**Architecture:** Pure static HTML/CSS/JS, no build tool. `index.html` stays at the repo root (required for GitHub Pages user sites) and references the new `assets/` files via relative paths.

**Tech Stack:** Plain HTML5, CSS3, vanilla JS (Canvas API). No npm, no bundler.

## Global Constraints

- No visual, behavioral, or content changes to the rendered page (per spec's "Out of scope").
- No build tooling, bundler, or framework introduced (per spec's "Out of scope" and user's choice of plain static files).
- `index.html` must remain at the repo root so GitHub Pages continues to serve it directly.
- Every extraction must be byte-for-byte identical content moved, not rewritten — this is a structural refactor only.

---

### Task 1: Extract the avatar image from base64 into a real file

**Files:**
- Create: `assets/img/avatar.png`
- Modify: `index.html:164` (the `<img class="avatar-img" src="data:image/png;base64,...">` tag)

**Interfaces:**
- Produces: `assets/img/avatar.png`, referenced from `index.html` as `assets/img/avatar.png`. Later tasks (2, 3) do not depend on this file's contents, only on `index.html` continuing to load correctly.

- [ ] **Step 1: Extract the base64 payload to a real PNG file**

Run this to pull the base64 data out of line 164 and decode it (PowerShell, since this is a Windows environment):

```powershell
$line = Get-Content "index.html" -Raw
$match = [regex]::Match($line, 'src="data:image/png;base64,([^"]+)"')
$bytes = [Convert]::FromBase64String($match.Groups[1].Value)
New-Item -ItemType Directory -Force -Path "assets/img" | Out-Null
[IO.File]::WriteAllBytes("assets/img/avatar.png", $bytes)
```

- [ ] **Step 2: Verify the extracted file is a valid PNG matching the original**

Run: `Get-ChildItem assets/img/avatar.png` — confirm it exists and has a non-zero size (expect roughly 60KB, since base64 inflates size ~33%).

Then open `assets/img/avatar.png` with the Read tool (image preview) and confirm it shows Todor's avatar image (a pixel-art style portrait), not a broken/corrupt image.

- [ ] **Step 3: Replace the inline data URI with a reference to the new file**

In `index.html`, replace:

```html
<img class="avatar-img" src="data:image/png;base64,iVBORw0KGgo...(long string)...==" alt="Todor Zugic">
```

with:

```html
<img class="avatar-img" src="assets/img/avatar.png" alt="Todor Zugic">
```

- [ ] **Step 4: Verify the line is gone and the file shrank**

Run: `Select-String -Path index.html -Pattern "base64"` — expect no matches.
Run: `(Get-Item index.html).Length` — expect roughly 33KB now (down from ~115KB), since the ~82KB base64 line is gone.

- [ ] **Step 5: Commit**

```bash
git add index.html assets/img/avatar.png
git commit -m "Extract inline base64 avatar image to assets/img/avatar.png"
```

---

### Task 2: Extract inline CSS into `assets/css/style.css`

**Files:**
- Create: `assets/css/style.css`
- Modify: `index.html` (the `<style>...</style>` block in `<head>`, currently lines 10-126)

**Interfaces:**
- Consumes: nothing from Task 1.
- Produces: `assets/css/style.css`, linked from `index.html` via `<link rel="stylesheet" href="assets/css/style.css">`. Task 3 does not depend on this.

- [ ] **Step 1: Copy the CSS block verbatim into the new file**

Read `index.html` lines 11-125 (everything between `<style>` and `</style>`, i.e. excluding the tags themselves) and write that exact content to `assets/css/style.css`. Do not reformat, rename, or "clean up" any rule — this must be a pure move.

- [ ] **Step 2: Replace the `<style>` block with a `<link>` tag**

In `index.html`, replace the entire block:

```html
<style>
:root{--bg:#0a0a0a; ... (full contents) ... }
</style>
```

with:

```html
<link rel="stylesheet" href="assets/css/style.css">
```

- [ ] **Step 3: Verify no `<style>` tag remains and the stylesheet link is present**

Run: `Select-String -Path index.html -Pattern "<style>"` — expect no matches.
Run: `Select-String -Path index.html -Pattern "assets/css/style.css"` — expect one match.

- [ ] **Step 4: Verify the extracted CSS file matches the original content**

Run: `(Get-Content assets/css/style.css | Measure-Object -Line).Lines` — expect ~115 lines, matching the original `<style>` block's line count.

- [ ] **Step 5: Commit**

```bash
git add index.html assets/css/style.css
git commit -m "Extract inline styles to assets/css/style.css"
```

---

### Task 3: Extract inline JS into `assets/js/main.js`

**Files:**
- Create: `assets/js/main.js`
- Modify: `index.html` (the `<script>...</script>` block before `</body>`, currently lines 250-394)

**Interfaces:**
- Consumes: nothing from Tasks 1-2.
- Produces: `assets/js/main.js`, linked from `index.html` via `<script src="assets/js/main.js"></script>`.

- [ ] **Step 1: Copy the JS block verbatim into the new file**

Read `index.html` lines 251-393 (everything between `<script>` and `</script>`, excluding the tags) and write that exact content to `assets/js/main.js`. This includes the mouse-gradient handler, the `IntersectionObserver` scroll-reveal, the matrix-rain canvas animation, and the background grid-surge canvas animation. Do not alter any logic.

- [ ] **Step 2: Replace the `<script>` block with a `<script src>` tag**

In `index.html`, replace the entire block:

```html
<script>
  // Mouse gradient on project cards
  ... (full contents) ...
</script>
```

with:

```html
<script src="assets/js/main.js"></script>
```

- [ ] **Step 3: Verify no inline `<script>` block remains and the src reference is present**

Run: `Select-String -Path index.html -Pattern "<script>"` — expect no matches (only `<script src="assets/js/main.js">` should remain).
Run: `Select-String -Path index.html -Pattern "assets/js/main.js"` — expect one match.

- [ ] **Step 4: Verify the extracted JS file matches the original content**

Run: `(Get-Content assets/js/main.js | Measure-Object -Line).Lines` — expect ~143 lines, matching the original `<script>` block's line count.

- [ ] **Step 5: Commit**

```bash
git add index.html assets/js/main.js
git commit -m "Extract inline script to assets/js/main.js"
```

---

### Task 4: Add `.gitignore`, update `README.md`, and verify the full page

**Files:**
- Create: `.gitignore`
- Modify: `README.md`

**Interfaces:**
- Consumes: the fully-split `index.html` + `assets/` tree from Tasks 1-3.
- Produces: final verified state of the repo — no later tasks depend on this.

- [ ] **Step 1: Create `.gitignore`**

Write to `.gitignore`:

```
.DS_Store
Thumbs.db
```

- [ ] **Step 2: Update `README.md`**

Current content is:

```markdown
# todorzugic.github.io
Personal portfolio - Software Developer & IT Expert. Python, full-stack, data pipelines, game dev.
```

Replace with:

```markdown
# todorzugic.github.io

Personal portfolio - Software Developer & IT Expert. Python, full-stack, data pipelines, game dev.

## Structure

Static site, no build step — served directly by GitHub Pages.

```
index.html          Page markup
assets/css/         Stylesheet
assets/js/          Page scripts (canvas animations, scroll reveal)
assets/img/         Images
```

To preview locally, serve the directory root with any static file server (e.g. `python -m http.server`) and open `index.html`.
```

- [ ] **Step 3: Verify the full page renders identically to before the refactor**

Start a local static server from the repo root:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/` in a browser (or use the claude-in-chrome tools) and confirm:
- The page loads with no broken image and no console errors (check via browser dev tools console).
- Fonts, colors, and layout match the original (dark background, green accent, Syne/DM Sans/DM Mono fonts).
- The avatar image displays inside the bordered "matrix window" on the right of the hero section.
- The pixelated matrix-rain animation plays inside that window.
- The background grid-surge line animation plays behind the whole page.
- Hovering over project cards shows the mouse-following gradient.
- Scrolling reveals skill/project/experience cards with a fade-up transition.
- All nav links (`#skills`, `#projects`, `#experience`, `#contact`) and contact links (email, phone, GitHub, LinkedIn) are present and point to the same targets as before.

Stop the server afterward (Ctrl+C).

- [ ] **Step 4: Final repo structure check**

Run: `Get-ChildItem -Recurse -Name | Sort-Object` from the repo root (excluding `.git`) — expect:

```
.gitignore
README.md
assets
assets/css
assets/css/style.css
assets/img
assets/img/avatar.png
assets/js
assets/js/main.js
docs
docs/superpowers
docs/superpowers/plans
docs/superpowers/plans/2026-08-03-project-restructure.md
docs/superpowers/specs
docs/superpowers/specs/2026-08-03-project-restructure-design.md
index.html
```

- [ ] **Step 5: Commit**

```bash
git add .gitignore README.md
git commit -m "Add .gitignore and document site structure in README"
```

---

## Self-Review Notes

- **Spec coverage:** Task 1 covers the avatar extraction, Task 2 covers CSS, Task 3 covers JS, Task 4 covers README/.gitignore and end-to-end verification — all sections of the design doc are covered.
- **No placeholders:** every step names exact files/paths and gives runnable commands or exact text to write; no "add appropriate X" language.
- **Type/name consistency:** `assets/css/style.css`, `assets/js/main.js`, `assets/img/avatar.png` are named identically everywhere they're referenced (index.html links, task files, verification steps, README).
