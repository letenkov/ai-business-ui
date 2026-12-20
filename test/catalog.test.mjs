import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { transformSync } from 'esbuild'
import * as ui from '@letenkov/ai-business-ui'

test('each public component has parsable CSF, a play test and a second state', () => {
  for (const component of Object.keys(ui)) {
    const source = readFileSync('catalog/' + component + '.stories.tsx', 'utf8')
    transformSync(source, {loader:'tsx'})
    assert.ok(source.includes('component: ' + component + ','))
    assert.match(source, /async play\(/)
    assert.match(source, /export const Alternative/)
  }
})

test('the catalog audit leaves Storybook axe alone and still detects unlabelled controls', async t => {
  const { JSDOM } = await import('jsdom')
  const { initAudit } = await import('../catalog/axe-runner.mjs')
  const dom = new JSDOM('<main><button></button></main>',{runScripts:'outside-only'})
  t.after(() => dom.window.close())
  const { window } = dom
  window.eval(initAudit)
  assert.equal(window.axe,undefined)
  // Reproduce the load order in Chrome, then start both checks in one turn.
  window.eval(readFileSync('node_modules/axe-core/axe.min.js','utf8'))
  const addon = window.axe
  const root = window.document.querySelector('main')
  const [storybook,result] = await Promise.all([
    addon.run(root,{runOnly:{type:'rule',values:['button-name']}}),
    window.abuAudit(root),
  ])
  assert.ok(storybook.violations.some(v=>v.id==='button-name'))
  assert.ok(result.violations.some(v=>v.id==='button-name'))
  assert.equal(window.axe,addon)
})
