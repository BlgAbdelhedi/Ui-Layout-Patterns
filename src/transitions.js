import { gsap } from 'gsap'

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Slide current pattern out and new pattern in.
 *
 * @param {HTMLElement} currentEl  - element currently visible
 * @param {HTMLElement} nextEl     - element to show
 * @param {'next'|'prev'} direction
 * @param {() => void} onComplete  - called after transition finishes
 */
export function slideTransition(currentEl, nextEl, direction, onComplete) {
  const outX  = direction === 'next' ? '-100%' : '100%'
  const inX   = direction === 'next' ?  '100%' : '-100%'

  // Make next visible but off-screen before animation starts
  gsap.set(nextEl, { x: inX, opacity: 0, display: 'flex' })

  if (REDUCED) {
    // Instant swap — respect prefers-reduced-motion
    gsap.set(currentEl, { display: 'none' })
    gsap.set(nextEl, { x: 0, opacity: 1 })
    onComplete?.()
    return
  }

  gsap.to(currentEl, {
    x: outX,
    opacity: 0,
    duration: 0.28,
    ease: 'power2.in',
    onComplete: () => {
      gsap.set(currentEl, { display: 'none', x: 0, opacity: 1 })
      gsap.fromTo(
        nextEl,
        { x: inX, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.28,
          ease: 'power2.out',
          onComplete,
        }
      )
    },
  })
}
