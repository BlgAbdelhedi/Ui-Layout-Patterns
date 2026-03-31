# ui-layout-patterns
# Interactive CSS layout pattern reference tool — Wildflowers Studio
# 10 patterns. Light background. Grey shimmer. Wildflowers amber accent.
# Stack: Vite + vanilla HTML/CSS/JS

---

## Read First

Before every session read this file fully.
Full pattern specs and explanations are in SPRINT.md.

---

## Installed Skills

### Load every session
```
/frontend-design        → run before any UI work
```

### Load for animation/interaction work
```
/gsap-scrolltrigger     → pattern transitions if using GSAP
/motion-framer          → alternative for transitions in React variant
```

### Load for code quality pass
```
vercel-labs/web-design-guidelines   → accessibility + UX correctness audit
bencium-controlled-ux-designer      → consistency and systematic design check
```

### Install commands (run once)
```bash
/plugin marketplace add greensock/gsap-skills
/plugin install vercel-web-design-guidelines
npx skills add bencium/bencium-claude-code-design-skill
```

### Why these skills for this project
- `frontend-design` → prevents generic output, enforces the amber/grey system
- `web-design-guidelines` → this is a developer reference tool, accessibility matters
- `bencium-controlled-ux-designer` → controlled mode fits this project (systematic, not creative chaos)
- `gsap-scrolltrigger` → pattern slide transitions between pages

---

## Design System

### Colors
```css
:root {
  /* Backgrounds */
  --bg-primary:     #fafafa;   /* warm off-white page bg */
  --bg-surface:     #ffffff;   /* card / panel bg */
  --bg-code:        #f8fafc;   /* code block bg */

  /* Borders */
  --border:         #e8e8e8;   /* default border */
  --border-strong:  #d1d5db;   /* stronger border */

  /* Text */
  --text-primary:   #1a1a1a;   /* main text */
  --text-muted:     #6b7280;   /* labels, descriptions */
  --text-code:      #374151;   /* code text */

  /* Wildflowers Amber — 10% of visual space, no more */
  --amber:          #f59e0b;   /* primary amber */
  --amber-light:    #fef3c7;   /* amber tint / bg */
  --amber-dark:     #d97706;   /* amber hover / dark */

  /* Shimmer blocks */
  --shimmer-base:   #e5e7eb;   /* grey block base */
  --shimmer-highlight: #f3f4f6; /* shimmer sweep color */
}
```

### Typography
```css
/* Display / UI */
font-family: 'DM Sans', sans-serif;
/* Weights: 400 (body), 500 (labels), 600 (headings) */

/* Code blocks */
font-family: 'JetBrains Mono', monospace;
/* Weights: 400 (code), 500 (keywords) */

/* Import */
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
```

### Amber usage rule
Amber appears on exactly these elements — nowhere else:
- Active pattern indicator in topbar counter
- Arrow navigation buttons (border + hover fill)
- One accent block per pattern demo (never more than one)
- Active/hover states on nav items
- Code keyword highlights in code view
- The ◆ logo mark

If you find yourself adding amber to more than 10% of visible elements — remove it.

---

## Shimmer Animation

Apply to ALL grey placeholder blocks in pattern demos:

```css
.shimmer {
  background: linear-gradient(
    90deg,
    var(--shimmer-base) 25%,
    var(--shimmer-highlight) 50%,
    var(--shimmer-base) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 2s infinite linear;
  border-radius: 4px;
}

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Amber shimmer variant — for accent blocks only */
.shimmer-amber {
  background: linear-gradient(
    90deg,
    var(--amber-light) 25%,
    #fde68a 50%,
    var(--amber-light) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 2s infinite linear;
}
```

All shimmer blocks are `aria-hidden="true"` — they are decorative.

---

## Layout Shell

```
┌─────────────────────────────────────────────────────┐
│  ◆ ui-layout-patterns        [3 / 10]  [</> ☰]     │  h-12, border-bottom
├─────────────────────────────────────────────────────┤
│                                                     │
│              Pattern Demo Area                      │
│              flex-1, overflow hidden                │
│                                                     │
├─────────────────────────────────────────────────────┤
│  ←   Holy Grail Layout — grid-template-areas   →   │  h-14, border-top
└─────────────────────────────────────────────────────┘
```

### Topbar
- Left: amber ◆ mark + "ui-layout-patterns" in DM Sans 500
- Center: nothing (spacer)
- Right: pattern counter `[3 / 10]` in amber — DM Sans 600, then `[</>]` code toggle button, then `[☰]` pattern menu button

### Pattern Demo Area
- Takes all remaining height between topbar and bottom nav
- Overflow hidden — patterns slide within this container
- Pattern content fills this area fully

### Bottom Nav
- Left: `← PREV` — amber outlined button, arrow icon
- Center: current pattern name (DM Sans 600) + CSS concept tag (DM Sans 400 muted, small)
- Right: `NEXT →` — amber filled button, arrow icon
- Keyboard: ← → arrow keys also navigate

---

## Pattern Transitions

Between patterns:

```javascript
// Next pattern: current slides LEFT out, new slides in from RIGHT
// Prev pattern: current slides RIGHT out, new slides in from LEFT

// GSAP implementation:
gsap.to(currentPattern, {
  x: direction === 'next' ? '-100%' : '100%',
  opacity: 0,
  duration: 0.3,
  ease: 'power2.in',
  onComplete: () => {
    // swap pattern
    gsap.fromTo(newPattern,
      { x: direction === 'next' ? '100%' : '-100%', opacity: 0 },
      { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }
    )
  }
})
```

---

## Code View

Toggle with `</>` button in topbar.

```
┌──────────────────────┬──────────────────────┐
│                      │                      │
│   Live Demo          │   Code               │
│   (left half)        │   (right half)       │
│                      │   JetBrains Mono     │
│                      │   syntax highlighted │
│                      │   amber keywords     │
└──────────────────────┴──────────────────────┘
```

Code panel:
- Background: `#f8fafc`
- Border-left: `1px solid var(--border)`
- Copy button: top-right of code panel, amber on hover
- Syntax highlight: property names in `--text-primary`, values in amber, comments in `--text-muted`
- Only show the KEY CSS for that pattern — not the full file

---

## Pattern Menu

`☰` button opens a slide-in panel from the right (240px):

```
┌──────────────────────┐
│ Patterns          ✕  │
├──────────────────────┤
│ 01  Holy Grail       │  ← amber dot if current
│ 02  Card Masonry     │
│ 03  Sidebar Scroll   │
│ 04  Sticky Header    │
│ 05  Split Screen     │
│ 06  Centered         │
│ 07  Intrinsic Grid   │
│ 08  Overlapping Cards│
│ 09  Full Bleed       │
│ 10  Nav No JS        │
└──────────────────────┘
```

Click any item to jump directly to that pattern.
Current pattern: amber left border + amber dot.

---

## Pattern Demo Guidelines

Every pattern demo must:
- Fill the full demo area (height and width)
- Show realistic proportions (not toy-sized)
- Use ONLY shimmer blocks as content placeholders
- Label each region (DM Sans, 11px, muted, uppercase, tracked)
- Have exactly ONE amber accent element
- Show the layout concept clearly — it's a teaching tool

Every pattern demo must NOT:
- Use real images or text content
- Have more than one amber element
- Be too small to read the layout structure
- Require scrolling within the demo (layout fits the panel)

---

## Explanation Panel

Below each demo (or in a drawer on mobile):

```
┌─────────────────────────────────┐
│ Pattern name          CSS concept tag  │
│                                  │
│ [explanation text — 3–5 sentences,     │
│  DM Sans 400, 15px, --text-primary]   │
│                                  │
│ [key css block — JetBrains Mono,       │
│  amber keyword highlights,             │
│  copy button]                          │
└─────────────────────────────────┘
```

Explanation text comes from SPRINT.md per pattern.
Keep it under 80 words — developer reference, not a tutorial.

---

## Accessibility Requirements
(from web-design-guidelines skill)

- All interactive elements keyboard-navigable
- Arrow key navigation announced to screen readers: `aria-live="polite"` on pattern counter
- Shimmer blocks: `aria-hidden="true"` and `role="presentation"`
- Pattern region labels: visible text, not just visual
- Code blocks: `<pre><code>` with language class
- Color contrast: amber `#f59e0b` on white passes AA at 14px bold
- Focus styles: amber outline on all interactive elements
- `prefers-reduced-motion`: disable shimmer animation and slide transitions

---

## File Structure

```
ui-layout-patterns/
├── CLAUDE.md
├── SPRINT.md
├── index.html
├── src/
│   ├── main.js         ← entry, GSAP init, keyboard nav
│   ├── patterns.js     ← pattern data (name, concept, explanation, css)
│   ├── renderer.js     ← renders current pattern demo
│   ├── transitions.js  ← GSAP slide transitions
│   └── codeview.js     ← code panel toggle + syntax highlight
├── styles/
│   ├── base.css        ← variables, reset, typography
│   ├── shimmer.css     ← shimmer animation
│   ├── layout.css      ← shell layout (topbar, demo area, bottom nav)
│   ├── patterns.css    ← per-pattern demo styles
│   └── codeview.css    ← code panel styles
└── README.md
```

---

## Kickoff Prompt

```
Build the ui-layout-patterns interactive reference tool.
Read CLAUDE.md for the full design system, layout shell, and rules.
Read SPRINT.md for all 10 pattern specs, demos, and explanations.
Skills: /frontend-design + /gsap-scrolltrigger
Light background #fafafa. Grey shimmer blocks. Wildflowers amber #f59e0b as 10% accent.
Arrow navigation between 10 patterns. Code view toggle.
DM Sans for UI. JetBrains Mono for code. Clean, premium developer tool aesthetic.
```

---

## Iteration Prompts

```
"amber is appearing on too many elements — reduce to one accent per pattern"
"shimmer animation feels too fast, slow to 2.5s"
"the pattern transition slide feels abrupt, add opacity fade alongside the x translate"
"code panel syntax highlighting — amber on property values, muted on comments"
"the explanation text is too long on pattern 07, trim to under 80 words"
"keyboard arrow navigation not working — check event listener scope"
"pattern 09 full-bleed demo needs more negative space to show the escape clearly"
```
