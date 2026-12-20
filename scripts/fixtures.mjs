import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { build, exercise, inspect, install, run } from './package-smoke.mjs'

const tmp = mkdtempSync(join(tmpdir(),'abu-fixtures-'))
const output = resolve('test-results/release')
const targets = [['esbuild','emerald'], ['vite','indigo']]

function fixture([bundler, theme], pkg) {
  const dir = mkdtempSync(join(tmp,bundler + '-'))
  const source = join('fixtures',bundler)
  for (const file of ['package.json','package-lock.json','index.html']) {
    copyFileSync(join(source,file), join(dir,file))
  }
  copyFileSync('fixtures/shared/tsconfig.json',join(dir,'tsconfig.json'))
  const src = join(dir,'src')
  mkdirSync(src)
  copyFileSync(join(source,'src/main.tsx'),join(src,'main.tsx'))
  copyFileSync('fixtures/shared/negative.ts',join(src,'negative.ts'))
  copyFileSync('test/consumers/fixture.tsx',join(src,'fixture.tsx'))
  run(dir, 'npm', 'ci', '--ignore-scripts', '--no-fund', '--no-audit', '--prefer-offline')
  const metadata = install(dir, bundler, pkg, join(tmp,'cache'))
  copyFileSync('fixtures/shared/atlas.json', join(dir,'atlas.json'))
  console.log(run(dir,'python3','node_modules/@letenkov/ai-business-ui/tools/abu_theme.py',
    'atlas.json','src/atlas.css'))
  writeFileSync(join(src,'atlas.css.d.ts'), 'export {}\n')
  // Test server-side ESM consumption of the installed archive with each React pair.
  const markup = run(dir,'node','--input-type=module','-e', `
    import {createElement as h} from 'react'
    import {renderToString} from 'react-dom/server'
    import {Panel, Button} from '@letenkov/ai-business-ui'
    console.log(renderToString(h(Panel,{title:'SSR'},h(Button,null,'Action'))))
  `)
  assert.match(markup,/aria-labelledby=/)
  assert.match(markup,/>Action<\/button>/)
  const assets = build(dir)
  const {copies, page} = inspect(assets,dir,bundler,theme,bundler,true)
  return {page, result:{bundler,theme,ssr:true,...metadata,copies,sizes:assets.sizes,archive:pkg.sha256}}
}

async function browserCheck(report) {
  const { chromium } = await import('playwright-core')
  const browser = await chromium.launch({channel:'chrome'})
  try {
    const page = await browser.newPage({offline:true, locale:'ru-RU'})
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(pathToFileURL(join(output,'smoke.html')).href)
    await page.waitForFunction(() => {
      const status = document.getElementById('status').textContent
      return status.includes('FAIL') || (status.startsWith('{') && Object.keys(JSON.parse(status)).length === 2)
    })
    const results = JSON.parse(await page.locator('#status').innerText())
    assert.deepEqual(errors, [])
    assert.deepEqual(results, {esbuild:'PASS', vite:'PASS'})
    const evidence = {browser:browser.version(), archive:report.sha256, results}
    writeFileSync(join(output,'browser.json'), JSON.stringify(evidence,null,2)+'\n')
    console.log(evidence)
  } finally { await browser.close() }
}

try {
  assert.ok(process.argv.slice(2).every(arg => arg === '--browser'), 'Expected --browser or no flags')
  const report = exercise(tmp,output,'AI Business UI',targets,fixture)
  if (process.argv.includes('--browser')) await browserCheck(report)
  else console.log('Browser not run. Open test-results/release/smoke.html or use npm run test:fixtures -- --browser')
} finally {
  rmSync(tmp,{recursive:true,force:true})
}
