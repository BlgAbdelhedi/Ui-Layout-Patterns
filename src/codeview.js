/**
 * codeview.js — code panel toggle + syntax highlighting + copy button
 */

/**
 * Syntax-highlight a CSS string into HTML spans.
 * Handles: selectors, properties, values, comments.
 */
function highlightCSS(raw) {
  // Escape HTML entities first
  const escaped = raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  const lines = escaped.split('\n')

  return lines.map(line => {
    // Comment line
    if (/^\s*\/\*/.test(line)) {
      return `<span class="tok-comment">${line}</span>`
    }

    // Selector line (ends with { or is just })
    if (/^\s*[.#@\w:[\]()>~+*"',-]+.*\{$/.test(line.trim()) || line.trim() === '}' || line.trim() === '') {
      return `<span class="tok-sel">${line}</span>`
    }

    // Property: value; line
    const propMatch = line.match(/^(\s*)([\w-]+)(\s*:\s*)(.+?)(;?\s*)$/)
    if (propMatch) {
      const [, indent, prop, colon, val, semi] = propMatch
      return `${indent}<span class="tok-prop">${prop}</span><span class="tok-colon">${colon}</span><span class="tok-val">${val}</span>${semi}`
    }

    return line
  }).join('\n')
}

/**
 * Open or close the code panel for the current slide.
 * @param {HTMLElement} slideEl  - the .pattern-slide element
 * @param {string} keyCSS        - raw CSS string for this pattern
 * @param {boolean} open
 */
export function setCodeView(slideEl, keyCSS, open) {
  const demoHalf  = slideEl.querySelector('.demo-half')
  const codePanel = slideEl.querySelector('.code-panel')
  const codeBlock = slideEl.querySelector('.code-block')

  if (!demoHalf || !codePanel || !codeBlock) return

  if (open) {
    codeBlock.innerHTML = highlightCSS(keyCSS)
    codePanel.classList.add('open')
    slideEl.classList.add('code-open')
  } else {
    codePanel.classList.remove('open')
    slideEl.classList.remove('code-open')
  }
}

/**
 * Wire up the copy button inside a slide's code panel.
 * @param {HTMLElement} slideEl
 * @param {string} keyCSS
 */
export function wireCopyButton(slideEl, keyCSS) {
  const btn = slideEl.querySelector('.copy-btn')
  if (!btn) return

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(keyCSS)
      btn.classList.add('copied')
      btn.textContent = '✓ Copied!'
      setTimeout(() => {
        btn.classList.remove('copied')
        btn.textContent = 'Copy'
      }, 1500)
    } catch {
      // Fallback for environments without clipboard API
      btn.textContent = 'Error'
      setTimeout(() => { btn.textContent = 'Copy' }, 1500)
    }
  })
}

/**
 * Build the HTML for a code panel (injected into each pattern slide).
 * @returns {string}
 */
export function buildCodePanel() {
  return `
<div class="code-panel" role="region" aria-label="CSS code panel">
  <div class="code-panel-header">
    <span>Key CSS</span>
    <button class="copy-btn" aria-label="Copy CSS to clipboard">Copy</button>
  </div>
  <div class="code-scroll">
    <pre><code class="code-block language-css"></code></pre>
  </div>
</div>`
}
