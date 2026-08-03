# New Project Card: "Websites, Big and Small" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an 8th project card ("Websites, Big and Small") to the "Things I've built" section, as a full-width row below the existing 7 cards.

**Architecture:** Pure static HTML/CSS edit — append one `.project-card` div to the existing `.projects-grid` in `index.html`, and add one new CSS rule in `assets/css/style.css`. No JS, no build tool, no changes to any existing card.

**Tech Stack:** Plain HTML5, CSS3 (existing grid layout system already used by the other 7 cards).

## Global Constraints

- No changes to any of the 7 existing `.project-card` elements' content or their existing `grid-column` rules.
- No changes to any other section of the page (skills, experience, contact, etc.).
- No new CSS classes — reuse `.project-card`, `.project-num`, `.project-type`, `.project-name`, `.project-desc`, `.project-tech`, `.tech-tag`, `.project-highlight` exactly as the existing 7 cards use them.
- No changes needed to the mobile `@media(max-width:960px)` block — it already has `.project-card:nth-child(n){grid-column:span 12}`, which generically covers the new 8th card.

---

### Task 1: Add the 8th project card

**Files:**
- Modify: `index.html` (append inside `.projects-grid`, after the 7th `.project-card`)
- Modify: `assets/css/style.css` (append one rule after `.project-card:nth-child(7)`)

**Interfaces:**
- Consumes: nothing from elsewhere in the codebase — pure content addition following the existing 7-card pattern.
- Produces: an 8th `.project-card` in the DOM order, styled via the new `.project-card:nth-child(8){grid-column:span 12}` rule. Nothing else depends on this.

- [ ] **Step 1: Locate the 7th (last) project card in index.html**

Current exact content (find via grep for `project-card"><div class="project-num"><span>07` if the line number has shifted):

```html
    <div class="project-card"><div class="project-num"><span>07</span><span class="project-type">Game Dev</span></div><div class="project-name">Unity & C++ Games</div><p class="project-desc">Multiple Unity games shipped concept-to-deployment for clients. Additional games in C++ with SFML using ECS architecture.</p><div class="project-tech"><span class="tech-tag">Unity</span><span class="tech-tag">C#</span><span class="tech-tag">C++</span><span class="tech-tag">SFML</span><span class="tech-tag">ECS</span></div><div class="project-highlight">Multiple genres, multiple clients, always shipped.</div></div>
```

- [ ] **Step 2: Insert the 8th card immediately after it**

Add this new line right after the 7th card's line, still inside the `.projects-grid` div (before its closing `</div>`):

```html
    <div class="project-card"><div class="project-num"><span>08</span><span class="project-type">Web Design</span></div><div class="project-name">Websites, Big and Small</div><p class="project-desc">Dozens of client websites built end-to-end — some hand-coded from scratch, others on WordPress or Webflow, depending on what the client needed and how much control they wanted after launch.</p><div class="project-tech"><span class="tech-tag">HTML/CSS</span><span class="tech-tag">JavaScript</span><span class="tech-tag">WordPress</span><span class="tech-tag">Webflow</span><span class="tech-tag">PHP</span></div><div class="project-highlight">Whatever the client needed — from a fully custom build to a CMS they could edit themselves.</div></div>
```

- [ ] **Step 3: Verify the HTML insertion**

Run: `Select-String -Path index.html -Pattern "Websites, Big and Small"` — expect one match.
Run: `(Select-String -Path index.html -Pattern 'class="project-card"').Matches.Count` — expect 8 (was 7 before this change).
Run: `Select-String -Path index.html -Pattern "<span>08</span>"` — expect one match.

- [ ] **Step 4: Add the CSS grid rule**

In `assets/css/style.css`, find the existing last rule of this kind (find via grep for `project-card:nth-child(7)` if the line number has shifted):

```css
.project-card:nth-child(7){grid-column:span 4}
```

Add this new line immediately after it:

```css
.project-card:nth-child(8){grid-column:span 12}
```

- [ ] **Step 5: Verify the CSS addition**

Run: `Select-String -Path assets/css/style.css -Pattern "project-card:nth-child\(8\)"` — expect one match, with value `grid-column:span 12`.
Run: `Select-String -Path assets/css/style.css -Pattern "project-card:nth-child\(7\)"` — expect one match, unchanged (`grid-column:span 4`).

- [ ] **Step 6: Visually verify in a browser**

Start a local static server from the repo root (`python -m http.server 8000`) and open `http://localhost:8000/`. Confirm:
- The "Websites, Big and Small" card appears as a full-width row directly below the existing 7 cards (which form 3 rows above it), styled identically to the others (same border, hover background change, hover gradient effect, tech tag styling, highlight box with the left accent border).
- The 5 tech tags (HTML/CSS, JavaScript, WordPress, Webflow, PHP) display correctly.
- The 7 existing cards are visually unchanged.
- At a phone-width viewport (e.g. 390px), the new card still displays full-width with no layout issues, same as the other cards at that width.
- No console errors.

Stop the server afterward (Ctrl+C).

- [ ] **Step 7: Commit**

```bash
git add index.html assets/css/style.css
git commit -m "Add Websites, Big and Small project card"
```

---

## Self-Review Notes

- **Spec coverage:** the single task covers both the HTML content addition and the CSS grid rule from the spec — the spec's entire "Implementation" section maps to this one task.
- **No placeholders:** exact HTML/CSS strings are given for both the anchor content (7th card) and the new content (8th card and CSS rule), with runnable verification commands.
- **Type/name consistency:** `.project-card:nth-child(8)` matches the 8th card being the 8th child in DOM order (7 existing + 1 new, appended, not inserted elsewhere), and `span 12` matches the "new full-width row" decision from the spec.
