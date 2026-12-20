import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

// Capture our pinned axe before Storybook loads its own copy. Leave the global
// available to the addon and never run a second audit on its busy instance.
const source = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')
export const initAudit = `(() => {
  const prior = Object.getOwnPropertyDescriptor(window, 'axe')
  try {
    ${source}
    const engine = window.axe
    if (!engine || engine === prior?.value) throw Error('Independent axe instance unavailable')
    Object.defineProperty(window, 'abuAudit', {value: element => engine.run(element, {
      runOnly: {type:'tag', values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}
    })})
  } finally {
    if (prior) Object.defineProperty(window, 'axe', prior)
    else delete window.axe
  }
})()`
