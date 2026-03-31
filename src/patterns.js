export const patterns = [
  {
    id: 1,
    name: 'Holy Grail Layout',
    concept: 'grid-template-areas',
    explanation: `The Holy Grail is the classic full-page layout: header, footer, two sidebars, and a main content area that fills remaining space. <code>grid-template-areas</code> makes this declarative — you draw the layout as ASCII and the browser follows. The key is <code>grid-template-rows: auto 1fr auto</code> — the middle row stretches to fill available height while header and footer take only what they need.`,
    keyCSS: `.layout {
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
.footer { grid-area: footer; }`,
    demoClass: 'demo-holy-grail',
  },
  {
    id: 2,
    name: 'Card Masonry',
    concept: 'columns + break-inside: avoid',
    explanation: `CSS Columns is the original masonry layout — no JavaScript needed. Cards flow top-to-bottom, left-to-right, filling each column before the next. <code>break-inside: avoid</code> prevents a card splitting across columns. The tradeoff: items flow down, not across, so you can't control row order. For true across-first masonry, use <code>grid-template-rows: masonry</code> (still experimental) or JavaScript. For most use cases, CSS columns is the correct answer.`,
    keyCSS: `.masonry {
  columns: 3;
  column-gap: 1rem;
}
.card {
  break-inside: avoid;
  margin-bottom: 1rem;
}`,
    demoClass: 'demo-masonry',
  },
  {
    id: 3,
    name: 'Sidebar + Scrollable Content',
    concept: 'flex + overflow-y: auto + flex-shrink: 0',
    explanation: `The sidebar + scrollable content pattern is fundamental to application layouts. The flex container takes full height. <code>flex-shrink: 0</code> on the sidebar prevents compression when content grows. <code>overflow-y: auto</code> on the main area creates an independent scroll context. The critical mistake: putting <code>overflow: hidden</code> on the parent — this breaks child scroll. Both areas can scroll independently, or only the main area, depending on sidebar content length.`,
    keyCSS: `.app {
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
}`,
    demoClass: 'demo-sidebar',
  },
  {
    id: 4,
    name: 'Sticky Header + Scrollable Body',
    concept: 'position: sticky + scroll container context',
    explanation: `Sticky positioning is scroll-container-aware — an element sticks relative to its nearest scrollable ancestor. The most common bug: sticky not working because a parent has <code>overflow: hidden</code> or <code>overflow: auto</code>, which breaks the scroll context. Fix: remove overflow from the sticky element's ancestors. <code>position: sticky; top: 0</code> is almost always correct for headers. Adding a shadow on scroll reinforces the elevation metaphor.`,
    keyCSS: `.header {
  position: sticky;
  top: 0;
  z-index: 10;
  /* parent must NOT have overflow: hidden */
}
/* Add shadow on scroll via JS: */
.header.scrolled {
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}`,
    demoClass: 'demo-sticky',
  },
  {
    id: 5,
    name: 'Split Screen Hero',
    concept: 'grid-template-columns: 1fr 1fr',
    explanation: `The split screen hero gives equal visual weight to image and text. <code>grid-template-columns: 1fr 1fr</code> divides space exactly. The image half usually uses <code>object-fit: cover</code> to fill without distortion. The text half uses flexbox internally for vertical centering. On mobile, stack with <code>grid-template-columns: 1fr</code>. The split works best when both halves have strong visual contrast — color or texture on one, negative space on the other.`,
    keyCSS: `.hero {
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
}`,
    demoClass: 'demo-split',
  },
  {
    id: 6,
    name: 'Centered Everything',
    concept: 'display: grid + place-items: center',
    explanation: `<code>place-items: center</code> is shorthand for <code>align-items: center; justify-items: center</code> on a grid container. One line achieves perfect centering regardless of content size — the historical pain point of CSS. The old approaches: negative margins, absolute positioning with <code>transform: translate(-50%, -50%)</code>, table-cell tricks — all obsolete. For full-page centering: <code>display: grid; place-items: center; min-height: 100vh</code>.`,
    keyCSS: `.center {
  display: grid;
  place-items: center;
  min-height: 100vh;
}
/* That's it. */`,
    demoClass: 'demo-centered',
  },
  {
    id: 7,
    name: 'Intrinsic Responsive Grid',
    concept: 'repeat(auto-fill, minmax())',
    explanation: `<code>repeat(auto-fill, minmax(200px, 1fr))</code> is the most powerful single line of CSS grid. Fill as many columns as fit, each at least 200px wide, splitting remaining space equally. Zero media queries. <code>auto-fill</code> creates columns as needed, leaving empty tracks at the end. <code>auto-fit</code> collapses empty tracks, stretching items to fill. For most card grids, <code>auto-fill</code> is correct — it prevents cards from stretching too wide when few items remain.`,
    keyCSS: `.grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}
/* No media queries needed.
   The grid responds to container width
   intrinsically. */`,
    demoClass: 'demo-intrinsic',
  },
  {
    id: 8,
    name: 'Overlapping Cards',
    concept: 'grid explicit placement + z-index',
    explanation: `CSS Grid lets multiple items occupy the same grid area — unlike flexbox which prevents overlap. Assign items to the same <code>grid-row</code> and <code>grid-column</code>, then use <code>z-index</code> for stacking order. Offsets via <code>margin</code> or <code>transform: translate()</code> create visual separation. Incrementing <code>box-shadow</code> blur and offset with each elevation level communicates depth hierarchy. Same technique for drawers, modals, tooltips.`,
    keyCSS: `.stack {
  display: grid;
  grid-template-columns: 1fr;
}
/* All cards share grid-row: 1 */
.card-1 { grid-row: 1; z-index: 1; }
.card-2 {
  grid-row: 1; z-index: 2;
  margin-left: 32px; margin-top: 32px;
}
.card-3 {
  grid-row: 1; z-index: 3;
  margin-left: 64px; margin-top: 64px;
}`,
    demoClass: 'demo-overlap',
  },
  {
    id: 9,
    name: 'Full-Bleed in Constrained Layout',
    concept: '100vw + translateX(-50%) escape',
    explanation: `Escaping a constrained layout without changing the DOM structure uses a coordinate trick. <code>width: 100vw; position: relative; left: 50%; transform: translateX(-50%)</code> calculates the distance from the element's center to the viewport center and compensates. The margin approach — <code>margin-left: calc(50% - 50vw)</code> — achieves the same result. Both require the constraint to be centered. Essential for editorial layouts where hero images or dividers need edge-to-edge treatment.`,
    keyCSS: `/* Method 1: transform */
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
/* Both require centered parent constraint */`,
    demoClass: 'demo-fullbleed',
  },
  {
    id: 10,
    name: 'Responsive Nav Without JS',
    concept: 'checkbox hack + :checked pseudo-class',
    explanation: `The checkbox hack connects a <code>&lt;label&gt;</code> and a hidden <code>&lt;input type="checkbox"&gt;</code> via <code>for</code>/<code>id</code>. Clicking the label toggles checkbox state. CSS <code>:checked</code> detects this and shows the nav — zero JavaScript. Transitions on <code>max-height</code> or <code>clip-path</code> add animation. Accessibility note: the hidden checkbox needs visually-hidden styling, not <code>display: none</code>. In production, JavaScript with <code>aria-expanded</code> is preferable — but knowing this signals deep CSS fluency.`,
    keyCSS: `#nav-toggle {
  /* visually hidden, not display:none */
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
}`,
    demoClass: 'demo-nav-njs',
  },
]
