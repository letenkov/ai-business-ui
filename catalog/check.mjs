import { preview } from 'vite'
import { chromium } from 'playwright-core'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'
import * as ui from '../dist/index.js'

const {entries} = JSON.parse(readFileSync('dist/index.json','utf8'))
const stories = Object.values(entries).filter(entry => entry.type==='story')
const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js')
const server = await preview({
  configFile:false, preview:{host:'127.0.0.1',port:4173,strictPort:true},
})
let browser
try {
  browser = await chromium.launch({channel:'chrome'})
  for (const component of Object.keys(ui)) {
    const pair = stories.filter(entry => entry.title.split('/').at(-1)===component)
    assert.deepEqual(pair.map(entry=>entry.name).sort(), ['Alternative','Default'],component)
    for (const {id,name} of pair) {
      const page = await browser.newPage()
      const errors = []
      page.on('pageerror', e => errors.push(e.message))
      await page.goto('http://127.0.0.1:4173/iframe.html?viewMode=story&id='+encodeURIComponent(id))
      const root = page.locator('#storybook-root')
      await root.locator('.abu-theme[data-theme=emerald] > *').first().waitFor({state:'attached'})
      if (name==='Default') {
        await page.locator('#storybook-root[data-play-passed=true]').waitFor({state:'attached'})
      }
      await page.addScriptTag({path:axe})
      const issues = await root.evaluate(async el => {
        const {violations} = await window.axe.run(el,{
          runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']},
        })
        return violations.map(v=>[v.id,v.nodes.map(n=>[n.target,n.failureSummary])])
      })
      assert.deepEqual(errors,[],id)
      assert.deepEqual(issues,[],id+' '+JSON.stringify(issues))
      console.log('PASS',id)
      await page.close()
    }
  }
} finally {
  await browser?.close()
  server.httpServer.close()
}
