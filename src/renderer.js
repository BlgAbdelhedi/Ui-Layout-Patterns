/**
 * renderer.js — builds the HTML for each pattern demo
 */

const shimmer = (cls = '') =>
  `<div class="shimmer ${cls}" aria-hidden="true" role="presentation"></div>`

const shimmerAmber = (cls = '') =>
  `<div class="shimmer-amber ${cls}" aria-hidden="true" role="presentation"></div>`

const label = (text) =>
  `<span class="region-label">${text}</span>`

// ── Pattern demos ────────────────────────────────────────────

function demoHolyGrail() {
  return `
<div class="demo-holy-grail demo-container" style="height:100%">
  <div class="hg-header shimmer-amber" aria-hidden="true" role="presentation">
    ${label('Header')}
  </div>
  <div class="hg-nav shimmer" aria-hidden="true" role="presentation">
    ${label('Nav')}
  </div>
  <div class="hg-main shimmer" style="background:var(--bg-primary)" aria-hidden="true" role="presentation">
    ${label('Main')}
  </div>
  <div class="hg-aside shimmer" aria-hidden="true" role="presentation">
    ${label('Aside')}
  </div>
  <div class="hg-footer shimmer" aria-hidden="true" role="presentation">
    ${label('Footer')}
  </div>
</div>`
}

function demoMasonry() {
  // 9 cards — varying heights: 80, 140, 100, 160, 90, 130, 110, 150, 85
  const heights = [80, 140, 100, 160, 90, 130, 110, 150, 85]
  const amberIdx = 4  // card 5 (0-indexed 4) is amber
  const cards = heights.map((h, i) => {
    const cls = i === amberIdx ? 'shimmer-amber' : 'shimmer'
    return `<div class="masonry-card ${cls}" style="height:${h}px" aria-hidden="true" role="presentation"></div>`
  }).join('\n')
  return `<div class="demo-masonry demo-container">${cards}</div>`
}

function demoSidebar() {
  const navItems = [1, 2, 3, 4, 5].map((i) => {
    const cls = i === 1 ? 'sidebar-item shimmer-amber' : 'sidebar-item shimmer'
    return `<div class="${cls}" aria-hidden="true" role="presentation"></div>`
  }).join('\n')

  const contentBlocks = [1,2,3,4,5,6,7,8].map((i) => {
    const h = [80, 120, 64, 96, 80, 112, 72, 88][i - 1]
    return `<div class="sidebar-content-block shimmer" style="height:${h}px" aria-hidden="true" role="presentation"></div>`
  }).join('\n')

  return `
<div class="demo-sidebar demo-container">
  <aside class="sidebar-rail" aria-label="Navigation">
    ${navItems}
  </aside>
  <main class="sidebar-main" aria-label="Main content">
    ${contentBlocks}
  </main>
</div>`
}

function demoSticky() {
  const blocks = Array.from({ length: 10 }, (_, i) =>
    `<div class="sticky-block shimmer" aria-hidden="true" role="presentation"></div>`
  ).join('\n')

  return `
<div class="demo-sticky-wrapper demo-container" id="sticky-scroll-container">
  <header class="sticky-header shimmer-amber" id="sticky-demo-header" aria-hidden="true" role="presentation">
    ${label('Sticky Header')}
  </header>
  <div class="sticky-body">
    ${blocks}
  </div>
</div>`
}

function demoSplit() {
  return `
<div class="demo-split demo-container">
  <div class="split-image shimmer-amber" aria-hidden="true" role="presentation">
    <span class="split-label region-label">Image</span>
  </div>
  <div class="split-content">
    <span class="region-label split-content-label">Content</span>
    <div class="split-headline shimmer" aria-hidden="true" role="presentation"></div>
    <div class="split-body-line shimmer" style="width:100%" aria-hidden="true" role="presentation"></div>
    <div class="split-body-line shimmer" style="width:90%" aria-hidden="true" role="presentation"></div>
    <div class="split-body-line shimmer" style="width:70%" aria-hidden="true" role="presentation"></div>
    <div class="split-cta shimmer" aria-hidden="true" role="presentation"></div>
  </div>
</div>`
}

function demoCentered() {
  return `
<div class="demo-centered-outer demo-container">
  <div class="centered-dot" aria-hidden="true"></div>
  <div class="centered-card" role="region" aria-label="Centered card example">
    <div class="centered-headline shimmer" aria-hidden="true" role="presentation"></div>
    <div class="centered-body shimmer" style="width:100%" aria-hidden="true" role="presentation"></div>
    <div class="centered-body shimmer" style="width:75%" aria-hidden="true" role="presentation"></div>
    <div class="centered-btn shimmer-amber" aria-hidden="true" role="presentation"></div>
  </div>
</div>`
}

function demoIntrinsic() {
  const cards = Array.from({ length: 8 }, (_, i) => {
    const cls = i === 2 ? 'intrinsic-card shimmer-amber' : 'intrinsic-card shimmer'
    return `<div class="${cls}" aria-hidden="true" role="presentation"></div>`
  }).join('\n')

  return `
<div class="demo-intrinsic demo-container">
  <div class="intrinsic-meta">
    <span class="col-count-label region-label">resize window to see columns reflow</span>
    <span class="col-count-live" id="col-count-label" aria-live="polite">— columns</span>
  </div>
  <div class="intrinsic-grid" id="intrinsic-grid">
    ${cards}
  </div>
</div>`
}

function demoOverlap() {
  return `
<div class="demo-overlap demo-container">
  <div class="overlap-stack" aria-label="Overlapping cards with z-index stacking">
    <div class="overlap-card overlap-card-1 shimmer" aria-hidden="true" role="presentation">
      <span class="overlap-label">z-index: 1</span>
    </div>
    <div class="overlap-card overlap-card-2 shimmer" aria-hidden="true" role="presentation">
      <span class="overlap-label">z-index: 2</span>
    </div>
    <div class="overlap-card overlap-card-3 shimmer-amber" aria-hidden="true" role="presentation">
      <span class="overlap-label" style="color:var(--amber-dark)">z-index: 3</span>
    </div>
  </div>
</div>`
}

function demoFullbleed() {
  return `
<div class="demo-fullbleed-outer demo-container">
  <div class="fullbleed-constrained">
    <div class="fullbleed-dashes-left" aria-hidden="true"></div>
    <div class="fullbleed-dashes-right" aria-hidden="true"></div>
    <div class="fullbleed-content-block shimmer" aria-hidden="true" role="presentation"></div>
    <div class="fullbleed-content-block shimmer" aria-hidden="true" role="presentation"></div>
    <div class="fullbleed-element shimmer-amber" aria-hidden="true" role="presentation">
      <span class="fullbleed-element-label">Full Bleed — escapes constraint</span>
    </div>
    <div class="fullbleed-content-block shimmer" aria-hidden="true" role="presentation"></div>
    <div class="fullbleed-content-block shimmer" aria-hidden="true" role="presentation"></div>
  </div>
</div>`
}

function demoNavNoJS() {
  return `
<div class="demo-nav-njs demo-container">
  <nav class="nav-njs-bar" aria-label="Navigation demo">
    <div class="nav-amber-strip shimmer-amber" aria-hidden="true" role="presentation"></div>
    <div class="nav-logo-pill shimmer" aria-hidden="true" role="presentation"></div>
    <div class="nav-links-row" role="list">
      <div class="nav-link-pill shimmer" role="listitem" aria-hidden="true"></div>
      <div class="nav-link-pill shimmer" role="listitem" aria-hidden="true"></div>
      <div class="nav-link-pill shimmer" role="listitem" aria-hidden="true"></div>
      <div class="nav-link-pill shimmer" role="listitem" aria-hidden="true"></div>
    </div>
    <input type="checkbox" id="nav-toggle-demo" aria-label="Toggle navigation">
    <label for="nav-toggle-demo" class="nav-hamburger" aria-label="Toggle navigation menu">☰</label>
  </nav>
</div>`
}

// ── Demo factory map ──────────────────────────────────────────

const demoBuilders = {
  'demo-holy-grail': demoHolyGrail,
  'demo-masonry':    demoMasonry,
  'demo-sidebar':    demoSidebar,
  'demo-sticky':     demoSticky,
  'demo-split':      demoSplit,
  'demo-centered':   demoCentered,
  'demo-intrinsic':  demoIntrinsic,
  'demo-overlap':    demoOverlap,
  'demo-fullbleed':  demoFullbleed,
  'demo-nav-njs':    demoNavNoJS,
}

/**
 * Returns the inner HTML string for a pattern demo.
 * @param {string} demoClass
 * @returns {string}
 */
export function buildDemo(demoClass) {
  const builder = demoBuilders[demoClass]
  if (!builder) return `<div class="demo-container">${label(demoClass)}</div>`
  return builder()
}

/**
 * After a demo is inserted into the DOM, run post-render setup.
 * @param {string} demoClass
 */
export function afterRender(demoClass) {
  if (demoClass === 'demo-sticky') {
    const container = document.getElementById('sticky-scroll-container')
    const header    = document.getElementById('sticky-demo-header')
    if (container && header) {
      container.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', container.scrollTop > 4)
      }, { passive: true })
    }
  }

  if (demoClass === 'demo-intrinsic') {
    const grid  = document.getElementById('intrinsic-grid')
    const label = document.getElementById('col-count-label')
    if (grid && label) {
      const update = () => {
        const cols = Math.max(1, Math.floor(grid.offsetWidth / 176))
        label.textContent = `${cols} column${cols !== 1 ? 's' : ''}`
      }
      update()
      const ro = new ResizeObserver(update)
      ro.observe(grid)
      grid._ro = ro  // stash for cleanup
    }
  }
}

/**
 * Cleanup any side effects from a pattern before it's swapped out.
 * @param {string} demoClass
 */
export function beforeUnrender(demoClass) {
  if (demoClass === 'demo-intrinsic') {
    const grid = document.getElementById('intrinsic-grid')
    if (grid?._ro) {
      grid._ro.disconnect()
    }
  }
}
