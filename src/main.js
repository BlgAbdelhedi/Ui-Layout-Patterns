import '../styles/base.css'
import '../styles/shimmer.css'
import '../styles/layout.css'
import '../styles/patterns.css'
import '../styles/codeview.css'

import { patterns }                          from './patterns.js'
import { buildDemo, afterRender, beforeUnrender } from './renderer.js'
import { slideTransition }                   from './transitions.js'
import { setCodeView, wireCopyButton, buildCodePanel } from './codeview.js'

// ── State ─────────────────────────────────────────────────────
let currentIdx  = 0
let isAnimating = false
let codeOpen    = false

// ── DOM refs ──────────────────────────────────────────────────
const demoArea      = document.getElementById('demo-area')
const patternName   = document.getElementById('pattern-name')
const patternConcept= document.getElementById('pattern-concept')
const patternCounter= document.getElementById('pattern-counter')
const btnPrev       = document.getElementById('btn-prev')
const btnNext       = document.getElementById('btn-next')
const btnCode       = document.getElementById('btn-code')
const btnMenu       = document.getElementById('btn-menu')
const menuOverlay   = document.getElementById('menu-overlay')
const patternMenu   = document.getElementById('pattern-menu')
const menuList      = document.getElementById('menu-list')
const menuClose     = document.getElementById('menu-close')

// ── Build all pattern slides up-front ────────────────────────
const slides = patterns.map((p, i) => {
  const slide = document.createElement('div')
  slide.className = 'pattern-slide'
  slide.dataset.idx = i

  // Demo half
  const demoHalf = document.createElement('div')
  demoHalf.className = 'demo-half'
  demoHalf.innerHTML = buildDemo(p.demoClass)

  // Code panel
  const codePanelHTML = buildCodePanel()
  const codeWrapper = document.createElement('div')
  codeWrapper.innerHTML = codePanelHTML

  slide.appendChild(demoHalf)
  slide.appendChild(codeWrapper.firstElementChild)

  if (i !== 0) {
    slide.style.display = 'none'
  }

  demoArea.appendChild(slide)
  wireCopyButton(slide, p.keyCSS)

  return slide
})

// Run afterRender for the initial pattern
afterRender(patterns[0].demoClass)

// ── UI update helpers ─────────────────────────────────────────
function updateUI() {
  const p = patterns[currentIdx]

  patternName.textContent    = p.name
  patternConcept.textContent = p.concept
  patternCounter.textContent = `${currentIdx + 1} / ${patterns.length}`

  btnPrev.disabled = currentIdx === 0
  btnNext.disabled = currentIdx === patterns.length - 1

  // Sync code view state on new slide
  if (codeOpen) {
    setCodeView(slides[currentIdx], p.keyCSS, true)
  }

  // Update menu active state
  document.querySelectorAll('.menu-item').forEach((item, i) => {
    item.classList.toggle('active', i === currentIdx)
  })
}

// ── Navigation ────────────────────────────────────────────────
function navigateTo(nextIdx, direction) {
  if (isAnimating || nextIdx < 0 || nextIdx >= patterns.length) return
  if (nextIdx === currentIdx) return

  isAnimating = true

  const currentSlide = slides[currentIdx]
  const nextSlide    = slides[nextIdx]

  // If code panel was open on old slide, close it before transition
  if (codeOpen) {
    setCodeView(currentSlide, patterns[currentIdx].keyCSS, false)
  }

  beforeUnrender(patterns[currentIdx].demoClass)

  slideTransition(currentSlide, nextSlide, direction, () => {
    currentIdx  = nextIdx
    isAnimating = false
    afterRender(patterns[currentIdx].demoClass)
    updateUI()

    // Re-apply code view on new slide if toggle is active
    if (codeOpen) {
      setCodeView(slides[currentIdx], patterns[currentIdx].keyCSS, true)
    }
  })

  // Update counter immediately for responsiveness
  patternCounter.textContent = `${nextIdx + 1} / ${patterns.length}`
}

function goNext() { navigateTo(currentIdx + 1, 'next') }
function goPrev() { navigateTo(currentIdx - 1, 'prev') }

// ── Button listeners ──────────────────────────────────────────
btnNext.addEventListener('click', goNext)
btnPrev.addEventListener('click', goPrev)

// ── Keyboard navigation ───────────────────────────────────────
document.addEventListener('keydown', (e) => {
  // Don't intercept when focus is inside an input or the menu checkbox
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return

  if (e.key === 'ArrowRight') { e.preventDefault(); goNext() }
  if (e.key === 'ArrowLeft')  { e.preventDefault(); goPrev() }
  if (e.key === 'Escape')     { closeMenu() }
})

// ── Code view toggle ──────────────────────────────────────────
btnCode.addEventListener('click', () => {
  codeOpen = !codeOpen
  btnCode.classList.toggle('active', codeOpen)
  btnCode.setAttribute('aria-pressed', codeOpen)
  setCodeView(slides[currentIdx], patterns[currentIdx].keyCSS, codeOpen)
})

// ── Pattern menu ──────────────────────────────────────────────
function openMenu() {
  menuOverlay.classList.add('open')
  patternMenu.classList.add('open')
  menuClose.focus()
  btnMenu.setAttribute('aria-expanded', 'true')
}

function closeMenu() {
  menuOverlay.classList.remove('open')
  patternMenu.classList.remove('open')
  btnMenu.setAttribute('aria-expanded', 'false')
  btnMenu.focus()
}

btnMenu.addEventListener('click', openMenu)
menuClose.addEventListener('click', closeMenu)
menuOverlay.addEventListener('click', closeMenu)

// Build menu items
patterns.forEach((p, i) => {
  const li = document.createElement('li')
  li.className = `menu-item${i === 0 ? ' active' : ''}`
  li.setAttribute('role', 'button')
  li.setAttribute('tabindex', '0')
  li.setAttribute('aria-label', `Go to pattern ${i + 1}: ${p.name}`)
  li.innerHTML = `
    <span class="menu-item-num">${String(i + 1).padStart(2, '0')}</span>
    <span class="menu-item-name">${p.name}</span>
    <span class="menu-item-dot" aria-hidden="true"></span>
  `

  const go = () => {
    const dir = i > currentIdx ? 'next' : 'prev'
    closeMenu()
    setTimeout(() => navigateTo(i, dir), 250)
  }

  li.addEventListener('click', go)
  li.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go() }
  })

  menuList.appendChild(li)
})

// ── Init ──────────────────────────────────────────────────────
updateUI()
