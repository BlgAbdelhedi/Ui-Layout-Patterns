# SPRINT.md — ui-layout-patterns
# Interactive CSS layout reference tool — Wildflowers Studio
# 10 patterns. One build session. ~2–3 hours.

---

## Overview

**Stack:** Vite + vanilla HTML/CSS/JS
**Skills:** `/frontend-design` + `/gsap-scrolltrigger`
**Deploy:** GitHub Pages or Vercel
**Estimated time:** 2–3 hours

---

## Kickoff Prompt

Paste this as your first message to Claude Code:

```
Build the ui-layout-patterns interactive CSS reference tool.
Read CLAUDE.md for full design system, shell layout, shimmer spec, and rules.
Read SPRINT.md for all 10 pattern demos, explanations, and key CSS.

Stack: Vite + vanilla HTML/CSS/JS
Skills: /frontend-design + /gsap-scrolltrigger

Design: light background #fafafa, grey shimmer blocks on all placeholders,
Wildflowers amber #f59e0b as 10% accent only.
DM Sans for UI text. JetBrains Mono for code.

Shell: topbar (logo + counter + code toggle + menu),
full-height demo area, bottom nav with prev/next arrows.
Arrow keys also navigate. Pattern slide transitions via GSAP.
Code view splits demo left / code right on toggle.
Pattern menu drawer slides in from right.

Build all 10 patterns in full. Each pattern is self-contained.
```

---

## Pre-Build Checklist

- [ ] `CLAUDE.md` in project root
- [ ] `SPRINT.md` in project root
- [ ] Vite initialized: `npm create vite@latest . -- --template vanilla`
- [ ] Fonts confirmed: DM Sans + JetBrains Mono (Google Fonts CDN)
- [ ] GSAP installed: `npm install gsap`

---

## Phase 1 — Project Setup

- [ ] Vite vanilla project initialized
- [ ] GSAP installed
- [ ] Google Fonts imported in `base.css`
- [ ] CSS variables set from CLAUDE.md design system
- [ ] Shimmer animation defined in `shimmer.css`
- [ ] Shell layout built: topbar + demo area + bottom nav
- [ ] `patterns.js` data structure scaffolded (array of 10 pattern objects)
- [ ] `renderer.js` renders active pattern into demo area
- [ ] `transitions.js` GSAP slide logic wired
- [ ] `codeview.js` toggle split view wired
- [ ] Keyboard arrow navigation wired in `main.js`
- [ ] Pattern menu drawer wired

### Pattern data structure
```javascript
// src/patterns.js
export const patterns = [
  {
    id: 1,
    name: 'Holy Grail Layout',
    concept: 'grid-template-areas',
    explanation: `...`, // from SPRINT.md per pattern
    keyCSS: `...`,      // from SPRINT.md per pattern
    demoClass: 'demo-holy-grail',
  },
  // ... 9 more
]
```

---

## Phase 2 — All 10 Patterns

---

### Pattern 01 — Holy Grail Layout
**CSS concept:** `grid-template-areas` + named regions

**Demo layout:**
```
┌────────────────────────────────┐
│  HEADER  (amber shimmer, h-16) │
├───────┬────────────────┬───────┤
│       │                │       │
│  NAV  │     MAIN       │ ASIDE │
│ w-48  │   (flex-1)     │  w-48 │
│       │                │       │
├───────┴────────────────┴───────┤
│  FOOTER  (amber shimmer, h-12) │
└────────────────────────────────┘
```

Demo spec:
- Outer container: `min-height: 100%`, fills demo area
- HEADER: amber shimmer block, h-16, label "HEADER" centered muted
- NAV: grey shimmer, w-48, label "NAV" muted
- MAIN: grey shimmer, flex-1, label "MAIN" muted
- ASIDE: grey shimmer, w-48, label "ASIDE" muted
- FOOTER: amber shimmer block, h-12, label "FOOTER" centered muted
- Only ONE amber element (header or footer — pick one, not both)

**Explanation (≤80 words):**
The Holy Grail is the classic full-page layout: header, footer, two sidebars, and a main content area that fills remaining space. `grid-template-areas` makes this declarative — you draw the layout as ASCII and the browser follows. The key is `grid-template-rows: auto 1fr auto` — the middle row stretches to fill available height while header and footer take only what they need.

**Key CSS:**
```css
.layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "nav    main   aside"
    "footer footer footer";
  grid-template-rows: auto 1fr auto;
  grid-template-columns: 200px 1fr 200px;
  min-height: 100vh;
}
.header { grid-area: header; }
.nav    { grid-area: nav; }
.main   { grid-area: main; }
.aside  { grid-area: aside; }
.footer { grid-area: footer; }
```

---

### Pattern 02 — Card Masonry
**CSS concept:** `columns` + `break-inside: avoid`

**Demo layout:**
9 shimmer cards in 3 columns, varying heights:
```
Col 1        Col 2        Col 3
┌────────┐   ┌────────┐   ┌────────┐
│  80px  │   │ 140px  │   │ 100px  │
└────────┘   │        │   └────────┘
┌────────┐   │        │   ┌────────┐  ← amber shimmer
│ 160px  │   └────────┘   │ 130px  │
│        │   ┌────────┐   │        │
│        │   │  90px  │   └────────┘
└────────┘   └────────┘   ┌────────┐
┌────────┐   ┌────────┐   │  85px  │
│ 110px  │   │ 150px  │   └────────┘
└────────┘   └────────┘
```

Demo spec:
- Container: `columns: 3`, `column-gap: 1rem`, padding 1rem
- 9 cards, varying heights as listed above
- Card 5 (mid-left): amber shimmer — the ONE accent
- All other cards: grey shimmer
- Cards have `break-inside: avoid`, `margin-bottom: 1rem`
- No card labels — the varied heights tell the story

**Explanation (≤80 words):**
CSS Columns is the original masonry layout — no JavaScript needed. Cards flow top-to-bottom, left-to-right, filling each column before the next. `break-inside: avoid` prevents a card splitting across columns. The tradeoff: items flow down, not across, so you can't control row order. For true across-first masonry, use `grid-template-rows: masonry` (still experimental) or JavaScript. For most use cases, CSS columns is the correct answer.

**Key CSS:**
```css
.masonry {
  columns: 3;
  column-gap: 1rem;
}
.card {
  break-inside: avoid;
  margin-bottom: 1rem;
}
```

---

### Pattern 03 — Sidebar + Scrollable Content
**CSS concept:** `flex` + `overflow-y: auto` + `flex-shrink: 0`

**Demo layout:**
```
┌──────────┬──────────────────────────┐
│          │  ░░░░░░░░░░░░░░░░░░░░░  │
│ ◆ item 1 │  ░░░░░░░░░░░░░░░░░░  ↑  │
│   item 2 │  ░░░░░░░░░░░░░░░░░░░░░  │
│   item 3 │  ░░░░░░░░░░░░░░░░░░░  ↕ │
│   item 4 │  ░░░░░░░░░░░░░░░░░░░░░  │
│   item 5 │  ░░░░░░░░░░░░░░░░░░░  ↓  │
│          │                          │
└──────────┴──────────────────────────┘
  fixed       scrolls independently
```

Demo spec:
- Outer: `display: flex`, `height: 100%`
- Sidebar: w-48, `flex-shrink: 0`, `overflow-y: auto`, grey bg
- 5 nav items in sidebar: grey shimmer pills, h-8, gap-2
- Item 1: amber shimmer (active state) — ONE accent
- Main: `flex: 1`, `overflow-y: auto`
- Main content: 8 grey shimmer blocks of varying heights — enough to require scrolling
- Scrollbar visible on main only, not sidebar
- Vertical divider: `1px solid var(--border)`

**Explanation (≤80 words):**
The sidebar + scrollable content pattern is fundamental to application layouts. The flex container takes full height. `flex-shrink: 0` on the sidebar prevents compression when content grows. `overflow-y: auto` on the main area creates an independent scroll context. The critical mistake: putting `overflow: hidden` on the parent — this breaks child scroll. Both areas can scroll independently, or only the main area, depending on sidebar content length.

**Key CSS:**
```css
.app {
  display: flex;
  height: 100vh;
}
.sidebar {
  width: 240px;
  flex-shrink: 0;
  overflow-y: auto;
}
.main {
  flex: 1;
  overflow-y: auto;
}
```

---

### Pattern 04 — Sticky Header + Scrollable Body
**CSS concept:** `position: sticky` + scroll container context

**Demo layout:**
```
┌────────────────────────────────────┐  ← amber shimmer header, STUCK
│  ◆ HEADER — stays here always      │
├────────────────────────────────────┤
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  ↑
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  ↕  │
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  scrolling
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  ↕  │  content
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  below
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  ↓
└────────────────────────────────────┘
```

Demo spec:
- Demo panel itself is the scroll container (`overflow-y: auto`, fixed height)
- Header: amber shimmer, h-14, `position: sticky`, `top: 0`, `z-index: 10`
- Header label: "STICKY HEADER" in muted DM Sans
- Body: 10 grey shimmer blocks, each h-16, gap-3, enough total height to scroll
- Header visibly stays pinned as shimmer blocks scroll under it
- Shadow appears on header on scroll: `box-shadow: 0 2px 8px rgba(0,0,0,0.08)`

**Explanation (≤80 words):**
Sticky positioning is scroll-container-aware — an element sticks relative to its nearest scrollable ancestor. The most common bug: sticky not working because a parent has `overflow: hidden` or `overflow: auto`, which breaks the scroll context. Fix: remove overflow from the sticky element's ancestors. `position: sticky; top: 0` is almost always correct for headers. Adding a shadow on scroll (`box-shadow` via JS scroll event) reinforces the elevation metaphor.

**Key CSS:**
```css
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  /* parent must NOT have overflow: hidden */
}
/* Add shadow on scroll via JS: */
.header.scrolled {
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}
```

---

### Pattern 05 — Split Screen Hero
**CSS concept:** `grid-template-columns: 1fr 1fr` + `min-height: 100vh`

**Demo layout:**
```
┌──────────────────┬──────────────────┐
│                  │                  │
│  IMAGE HALF      │  CONTENT HALF    │
│  amber shimmer   │  grey shimmer    │
│  (full height)   │  headline block  │
│                  │  3 body lines    │
│                  │  CTA button      │
│                  │                  │
└──────────────────┴──────────────────┘
```

Demo spec:
- Outer: `display: grid`, `grid-template-columns: 1fr 1fr`, `min-height: 100%`
- Left half: amber shimmer block filling full height — the ONE accent
- Right half: white/surface bg, flex column centered, padding 2rem
  - Headline shimmer: h-8, w-3/4, grey
  - 3 body line shimmers: h-4, varying widths (100%, 90%, 70%), grey
  - CTA shimmer: h-10, w-36, grey, border-radius 6px
- Dividing line between halves: `1px solid var(--border)`
- Labels: "IMAGE" on left (muted, centered), "CONTENT" label above headline (muted, small)

**Explanation (≤80 words):**
The split screen hero gives equal visual weight to image and text. `grid-template-columns: 1fr 1fr` divides space exactly. The image half usually uses `object-fit: cover` to fill without distortion. The text half uses flexbox internally for vertical centering. On mobile, stack with `grid-template-columns: 1fr` and move the image above text. The split works best when both halves have strong visual contrast — color or texture on one, negative space on the other.

**Key CSS:**
```css
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
}
.image-half img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
@media (max-width: 768px) {
  .hero {
    grid-template-columns: 1fr;
  }
}
```

---

### Pattern 06 — Centered Everything
**CSS concept:** `display: grid` + `place-items: center`

**Demo layout:**
```
┌────────────────────────────────────┐
│                                    │
│                                    │
│          ┌──────────────┐          │
│          │  grey        │          │
│          │  shimmer     │          │
│          │  card        │          │
│          │  ◆ amber     │          │
│          │  button      │          │
│          └──────────────┘          │
│                                    │
│                                    │
└────────────────────────────────────┘
```

Demo spec:
- Outer container: `display: grid`, `place-items: center`, `min-height: 100%`
- Maximum negative space — outer bg is `var(--bg-primary)` #fafafa, nothing else
- Center card: white surface bg, border `var(--border)`, border-radius 8px, padding 2rem, w-64
  - Headline shimmer: h-6, w-40, grey
  - 2 body line shimmers: h-4, w-full + w-3/4, grey
  - Amber shimmer button: h-10, w-32 — the ONE accent
- Subtle amber dot at exact visual center (4px circle, amber, `position: absolute`)

**Explanation (≤80 words):**
`place-items: center` is shorthand for `align-items: center; justify-items: center` on a grid container. One line achieves perfect centering regardless of content size — the historical pain point of CSS. The old approaches: negative margins, absolute positioning with `transform: translate(-50%, -50%)`, table-cell tricks — all obsolete. For full-page centering: `display: grid; place-items: center; min-height: 100vh`. For centering inside a component: same rules, any height.

**Key CSS:**
```css
.center {
  display: grid;
  place-items: center;
  min-height: 100vh;
}
/* That's it. */
```

---

### Pattern 07 — Intrinsic Responsive Grid
**CSS concept:** `repeat(auto-fill, minmax())` — no media queries

**Demo layout:**
```
Wide viewport (shows 4 cols):
┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐
│       │ │       │ │ amber │ │       │
└───────┘ └───────┘ └───────┘ └───────┘
┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐
│       │ │       │ │       │ │       │
└───────┘ └───────┘ └───────┘ └───────┘
```

Demo spec:
- 8 shimmer cards, all same height h-24
- Grid: `grid-template-columns: repeat(auto-fill, minmax(160px, 1fr))`, `gap: 1rem`
- Padding: 1rem
- Card 3: amber shimmer — ONE accent
- All others: grey shimmer
- Live column count displayed: small muted label top-right of demo: "4 columns"
  (updated via ResizeObserver: `Math.floor(containerWidth / 176)`)
- Resize note label: "resize window to see columns reflow" — DM Sans 11px muted italic

**Explanation (≤80 words):**
`repeat(auto-fill, minmax(200px, 1fr))` is the most powerful single line of CSS grid. Fill as many columns as fit, each at least 200px wide, splitting remaining space equally. Zero media queries. `auto-fill` creates columns as needed, leaving empty tracks at the end. `auto-fit` collapses empty tracks, stretching items to fill. For most card grids, `auto-fill` is correct — it prevents cards from stretching too wide when few items remain.

**Key CSS:**
```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}
/* No media queries needed.
   The grid responds to container width intrinsically. */
```

---

### Pattern 08 — Overlapping Cards
**CSS concept:** Grid explicit placement + `z-index` elevation stack

**Demo layout:**
```
                  ┌──────────────┐
              ┌───┤  Card 3      │  z-index: 3
          ┌───┤   │  amber shimmer  highest shadow
          │Card 2 │              │
      ┌───┤   │   └──────────────┘
      │Card 1 └───┘
      │   │  z-index: 2  mid shadow
      └───┘
  z-index: 1  base shadow
```

Demo spec:
- Container: `display: grid`, `grid-template-columns: 1fr`, padding 2rem
- All 3 cards share `grid-row: 1` (same grid cell)
- Card 1 (base): grey shimmer, no offset, `z-index: 1`, `box-shadow: 0 2px 8px rgba(0,0,0,0.08)`
- Card 2 (mid): grey shimmer, `margin-left: 32px`, `margin-top: 32px`, `z-index: 2`, `box-shadow: 0 4px 16px rgba(0,0,0,0.12)`
- Card 3 (top): amber shimmer, `margin-left: 64px`, `margin-top: 64px`, `z-index: 3`, `box-shadow: 0 8px 24px rgba(0,0,0,0.16)` — ONE accent
- Each card: w-48, h-32, border-radius 8px, border `var(--border)`
- Label on each: "z-index: 1/2/3" in muted DM Sans

**Explanation (≤80 words):**
CSS Grid lets multiple items occupy the same grid area — unlike flexbox which prevents overlap. Assign items to the same `grid-row` and `grid-column`, then use `z-index` for stacking order. Offsets via `margin` or `transform: translate()` create the visual separation. Incrementing `box-shadow` blur and offset with each elevation level communicates depth hierarchy. The same technique works for layered UI surfaces: drawers behind modals, tooltips above content, etc.

**Key CSS:**
```css
.stack {
  display: grid;
  grid-template-columns: 1fr;
}
/* All cards share grid-row: 1 */
.card-1 { grid-row: 1; z-index: 1; }
.card-2 { grid-row: 1; z-index: 2;
          margin-left: 32px; margin-top: 32px; }
.card-3 { grid-row: 1; z-index: 3;
          margin-left: 64px; margin-top: 64px; }
```

---

### Pattern 09 — Full-Bleed in Constrained Layout
**CSS concept:** `100vw` + `translateX(-50%)` escape technique

**Demo layout:**
```
  ┌─────────────────────┐    ← constrained content col, max-w-xl centered
  │  ░░░░░░░░░░░░░░░░░  │    grey shimmer content block
  │  ░░░░░░░░░░░░░░░░░  │    grey shimmer content block
  └─────────────────────┘
┌────────────────────────────┐  ← amber shimmer BREAKS OUT full width
│  FULL BLEED ELEMENT        │     ONE accent, amber shimmer
└────────────────────────────┘
  ┌─────────────────────┐    ← back to constrained
  │  ░░░░░░░░░░░░░░░░░  │
  │  ░░░░░░░░░░░░░░░░░  │
  └─────────────────────┘
```

Demo spec:
- Outer wrapper: full width of demo panel
- Content column: `max-width: 480px`, `margin: 0 auto`, padding 1.5rem
- 2 grey shimmer blocks above full-bleed, 2 below — each h-12
- Full-bleed element: amber shimmer, h-20, centered label "FULL BLEED — escapes constraint"
  - Positioned with: `width: 100vw; position: relative; left: 50%; transform: translateX(-50%)`
  - OR `margin-left: calc(50% - 50vw); width: 100vw`
- Vertical dashed lines on both sides of content column show the constraint boundary

**Explanation (≤80 words):**
Escaping a constrained layout without changing the DOM structure uses a coordinate trick. `width: 100vw; position: relative; left: 50%; transform: translateX(-50%)` calculates the distance from the element's center to the viewport center and compensates. The margin approach — `margin-left: calc(50% - 50vw)` — achieves the same result. Both require the constraint to be centered. Essential for editorial layouts where hero images or dividers need edge-to-edge treatment within a text column.

**Key CSS:**
```css
/* Method 1: transform */
.full-bleed {
  width: 100vw;
  position: relative;
  left: 50%;
  transform: translateX(-50%);
}

/* Method 2: negative margin */
.full-bleed {
  width: 100vw;
  margin-left: calc(50% - 50vw);
}
/* Both require centered parent constraint */
```

---

### Pattern 10 — Responsive Nav Without JS
**CSS concept:** checkbox hack + `:checked` pseudo-class + Flexbox

**Demo layout:**

Wide state (horizontal nav):
```
┌─────────────────────────────────────────┐  amber shimmer strip, h-14
│ ◆ LOGO   Home  About  Work  Contact  ☰ │
└─────────────────────────────────────────┘
```

Open state (after checkbox click):
```
┌─────────────────────────────────────────┐
│ ◆ LOGO                               ☰ │
├─────────────────────────────────────────┤
│ Home                                    │
│ About                                   │  amber left border on hover
│ Work                                    │
│ Contact                                 │
└─────────────────────────────────────────┘
```

Demo spec:
- Nav bar: `display: flex`, `align-items: center`, `justify-content: space-between`
- Amber shimmer strip at top of nav: h-1 (thin amber accent line at very top) — ONE accent
- Logo: grey shimmer pill, w-24
- Nav links (wide): 4 grey shimmer pills, h-8 in a flex row
- Hamburger label `☰`: grey shimmer circle, w-8 h-8
- Hidden checkbox: `display: none` but connected to hamburger via `for`/`id`
- On `:checked`: nav links switch from `display: flex` row to `display: flex` column, full width below bar
- Each nav item on open: grey shimmer pill h-10, full width, amber left border on hover
- Transition on open/close: `max-height` from 0 to auto OR `clip-path` animation

**Explanation (≤80 words):**
The checkbox hack connects a `<label>` and a hidden `<input type="checkbox">` via `for`/`id`. Clicking the label toggles checkbox state. CSS `:checked` detects this and shows the nav — zero JavaScript. Transitions on `max-height` or `clip-path` add animation. Accessibility note: the hidden checkbox needs `visually-hidden` styling, not `display: none`, and the label needs `aria-label`. In production, JavaScript with `aria-expanded` is preferable. But knowing this technique signals deep CSS fluency.

**Key CSS:**
```css
#nav-toggle { /* visually hidden, not display:none */
  position: absolute;
  opacity: 0;
  width: 0; height: 0;
}
.nav-links {
  display: none;
}
#nav-toggle:checked ~ .nav-links {
  display: flex;
  flex-direction: column;
  width: 100%;
}
label[for="nav-toggle"] {
  cursor: pointer;
}
```

---

## Phase 3 — Interaction + Polish

- [ ] Pattern slide transitions work: NEXT slides left out + right in, PREV slides right out + left in
- [ ] Keyboard ← → navigation works globally
- [ ] Code view toggle splits demo / code correctly
- [ ] Code panel shows correct key CSS per pattern
- [ ] Copy button copies code to clipboard, shows "Copied!" for 1.5s
- [ ] Pattern menu drawer opens/closes with slide animation
- [ ] Active pattern in menu has amber dot + left border
- [ ] Pattern counter updates on every navigation
- [ ] Bottom nav pattern name updates on every navigation
- [ ] `prefers-reduced-motion`: transitions instant, shimmer static

## Phase 4 — Accessibility Pass
(run `/vercel-web-design-guidelines` skill)

- [ ] All buttons have accessible labels
- [ ] Shimmer blocks: `aria-hidden="true"` + `role="presentation"`
- [ ] Pattern counter: `aria-live="polite"` announces on change
- [ ] Keyboard focus: amber outline visible on all interactive elements
- [ ] Hamburger label: `aria-label="Toggle navigation"`
- [ ] Code blocks: `<pre><code class="language-css">`
- [ ] Color contrast passes AA on all text

## Phase 5 — Deploy

- [ ] `vite.config.js` base path set for GitHub Pages if needed
- [ ] `npm run build` passes with no errors
- [ ] Test on mobile 375px — bottom nav readable, patterns legible
- [ ] Test keyboard nav — arrows work from start to end
- [ ] README.md written (see below)
- [ ] Deployed ✓ URL: _______________

---

## README.md Content

```md
# ui-layout-patterns

An interactive CSS layout reference tool. 10 fundamental layout patterns,
each with a live shimmer demo, explanation, and copyable key CSS.

Navigate with arrow buttons or keyboard ← → keys.
Toggle code view with </> to see the CSS alongside the demo.

## Patterns

01. Holy Grail Layout — grid-template-areas
02. Card Masonry — columns + break-inside
03. Sidebar + Scrollable Content — flex + overflow
04. Sticky Header — position sticky
05. Split Screen Hero — grid 1fr 1fr
06. Centered Everything — place-items center
07. Intrinsic Responsive Grid — auto-fill minmax
08. Overlapping Cards — grid explicit placement
09. Full-Bleed in Constrained Layout — 100vw escape
10. Responsive Nav Without JS — checkbox hack

## Stack

Vite + vanilla HTML/CSS/JS + GSAP

## Run locally

npm install
npm run dev
```

---

## Acceptance Criteria

- [ ] All 10 patterns render correctly with shimmer blocks
- [ ] Every pattern has exactly ONE amber accent element
- [ ] Shimmer animation runs on all grey blocks
- [ ] Arrow navigation works (buttons + keyboard)
- [ ] Pattern transitions are smooth GSAP slides
- [ ] Code view toggles correctly per pattern
- [ ] Copy button works
- [ ] Pattern menu opens/closes
- [ ] Pattern counter and name update on navigation
- [ ] No white flash between pattern transitions
- [ ] Deployed and live
- [ ] Amber is strictly ≤10% of visible elements on any given pattern
