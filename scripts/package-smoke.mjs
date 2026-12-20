import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { readdirSync, rmSync, readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { basename, resolve, join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { fileHash, pack } from './pack.mjs'
import { checkArchive } from './architecture/check.mjs'

const read = path => readFileSync(path, 'utf8')
export const run = (cwd, command, ...args) =>
  execFileSync(command, args, {cwd, encoding:'utf8', stdio:['ignore','pipe','inherit']}).trim()
export const npm = (cwd, ...args) => run(cwd, 'npm', ...args, '--no-fund', '--no-audit', '--offline')
const tokens = JSON.parse(read('src/tokens.json'))
const palettes = {...tokens.themes}
for (const [alias, base] of Object.entries(tokens.aliases)) palettes[alias] = tokens.themes[base]
const rgb = hex => 'rgb(' + hex.slice(1).match(/../g).map(x => parseInt(x, 16)).join(', ') + ')'
const values = (themes, key) => Object.fromEntries(Object.entries(themes).map(([name, theme]) => [name, rgb(theme[key])]))
export const colors = values(palettes, 'primary')

export function build(dir) {
  console.log(npm(dir, 'run', 'build'))
  const dist = join(dir,'dist')
  const html = read(join(dist,'index.html'))
  const assets = {}
  const sizes = {}
  for (const ext of ['js', 'css']) {
    const paths = [...html.matchAll(/(?:src|href)="\/([^"]+\.(js|css))"/g)]
      .filter(m => m[2] === ext).map(m => m[1])
    assert.equal(paths.length, 1, html)
    const content = read(join(dist,paths[0]))
    assets[ext] = content
    sizes[ext] = {bytes:Buffer.byteLength(content), gzip:gzipSync(content).length}
  }
  return { ...assets, sizes }
}

function browserPage({js, css}, initial, label, themes) {
  // Inline the actual outputs to support file:// without Vite's absolute asset URLs.
  return `<!doctype html><html lang="ru"><meta http-equiv="Content-Security-Policy" content="connect-src 'none'">
    <style>${css}</style><div id="root" data-smoke></div>
    <script>Object.defineProperty(window,'localStorage',{value:{getItem:()=>null,setItem:()=>{}}})</script>
    <script type="module">${js.replace(/<\/script/gi,'<\\/script')}</script>
    <script type="module">const initial=${JSON.stringify(initial)},colors=${JSON.stringify(values(themes,'primary'))}
    const sidebars=${JSON.stringify(values(themes,'sidebar'))}
    const label=${JSON.stringify(label)}
    ${read('test/consumers/browser.js')}</script></html>`
}

// Standalone projects emit diagnostics in their production build.
// Only the optional pilots need a second build to preserve the measured output.
function checkGraph(dir, bundler, standalone) {
  let inputs
  if (bundler === 'esbuild') {
    if (!standalone) run(dir, 'node_modules/.bin/esbuild','src/main.tsx','--bundle','--minify',
      '--outdir=graph','--entry-names=app','--metafile=graph.json')
    inputs = Object.keys(JSON.parse(read(join(dir,'graph.json'))).inputs)
  } else {
    if (!standalone) run(dir, 'node_modules/.bin/vite','build','--outDir','graph','--sourcemap','hidden')
    const assets = join(dir, standalone ? 'dist/assets' : 'graph/assets')
    inputs = readdirSync(assets).filter(name => name.endsWith('.js.map'))
      .flatMap(name => JSON.parse(read(join(assets,name))).sources)
  }
  // Rollup drops a pure re-export entry from source maps. Verify the actual implementations.
  for (const module of ['primitives/controls','components/field','components/feedback',
    'components/data-display','components/navigation','layouts/shell']) {
    assert.ok(inputs.some(path => path.endsWith('@letenkov/ai-business-ui/dist/' + module + '.js')), module)
  }
  const copies = {}
  for (const name of ['react','react-dom']) {
    const marker = 'node_modules/' + name + '/'
    const roots = new Set(inputs.filter(p => p.includes(marker))
      .map(p => resolve(dir, p.slice(0, p.lastIndexOf(marker) + marker.length))))
    assert.equal(roots.size, 1, name + ': ' + [...roots])
    copies[name] = roots.size
  }
  return copies
}

export function install(dir, bundler, pkg, cache) {
  const file = p => join(dir,p)
  const lockHash = fileHash(file('package-lock.json'))
  assert.equal(fileHash(pkg.archive), pkg.sha256)
  npm(dir,'install','--cache',cache,'--ignore-scripts','--no-save',pkg.archive)
  assert.equal(fileHash(file('package-lock.json')), lockHash)
  const ui = file('node_modules/@letenkov/ai-business-ui')
  for (const path of pkg.files) assert.equal(fileHash(join(ui,path)),fileHash(path),path)

  const components = JSON.parse(run(dir, 'node', '--input-type=module', '-e', `
    import * as ui from '@letenkov/ai-business-ui'
    console.log(JSON.stringify(Object.keys(ui).filter(key => typeof ui[key] === 'function').sort()))
  `))
  assert.deepEqual(components, [
    'AppShell', 'Brand', 'Button', 'EmptyState', 'Feedback', 'Field', 'Input', 'Loading',
    'MetricCard', 'MetricGrid', 'Navigation', 'PageHeader', 'Panel', 'Select', 'StatusBadge',
    'TableRegion', 'Textarea',
  ])

  const appRequire = createRequire(file('package.json'))
  const uiRequire = createRequire(join(ui,'dist/index.js'))
  for (const name of ['react','react/jsx-runtime','react-dom','react-dom/client']) {
    assert.equal(uiRequire.resolve(name),appRequire.resolve(name))
  }
  const versions = Object.fromEntries(['react','react-dom','@types/react','@types/react-dom','typescript',bundler]
    .map(name => [name,JSON.parse(read(file('node_modules/'+name+'/package.json'))).version]))
  assert.equal(versions.react,versions['react-dom'])
  console.log(npm(dir,'ls','react','react-dom'))
  return {components, versions}
}

export function inspect(output, dir, bundler, theme, label, standalone = false) {
  const copies = checkGraph(dir, bundler, standalone)
  const themes = {...palettes}
  if (standalone) {
    const {name,base,overrides} = JSON.parse(read(join(dir,'atlas.json')))
    themes[name] = {...palettes[base], ...overrides}
  }
  for (const selector of ['.abu-shell','.abu-nav-item','.abu-panel','.abu-button',...Object.keys(themes)]) {
    assert.ok(output.css.includes(selector), selector)
  }
  return {copies, page:browserPage(output,theme,label,themes)}
}

export function exercise(tmp, output, title, targets, consume) {
  mkdirSync(output, {recursive:true})
  for (const name of ['smoke.html','results.json','browser.json']) rmSync(join(output,name), {force:true})
  const {archive,...info} = pack(tmp)
  checkArchive(archive)
  const results = targets.map(target => consume(target,{archive,...info}))
  const pages = JSON.stringify(results.map(r => r.page)).replaceAll('<','\\u003c')
  const html = `<!doctype html><html lang="ru"><meta charset="utf-8"><title>${title}</title>
    <h1>${title} · Проверка пакета</h1><p id="status">Ожидание</p>
    <script>
    const results = {}
    window.report = (name,status) => {
      results[name] = status
      document.querySelector('#status').textContent = JSON.stringify(results)
    }
    for (const page of ${pages}) {
      const frame = document.createElement('iframe')
      frame.width='100%'; frame.height=540; frame.srcdoc=page
      document.body.append(frame)
    }
    </script></html>`
  const report = { ...info, consumers:results.map(r => r.result) }
  copyFileSync(archive,join(output,basename(archive)))
  writeFileSync(join(output,'smoke.html'),html)
  writeFileSync(join(output,'results.json'),JSON.stringify(report,null,2)+'\n')
  console.log(report.sha256,output)
  return report
}
