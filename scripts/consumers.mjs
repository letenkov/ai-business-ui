import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
import { mkdtempSync, readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, resolve, join } from 'node:path'
import { gzipSync } from 'node:zlib'

const targets = [
  ['ai-revenue-recovery-starter', '61794a692f067481de5bd22985a1027a4f96f7a2', 'revenue', 'esbuild'],
  ['ai-decision-memory-starter', '97c0c8e53d99f422e9ef96f6dc95240723200415', 'decision-indigo', 'vite'],
]
const read = path => readFileSync(path, 'utf8')
const fileHash = path => createHash('sha256').update(readFileSync(path)).digest('hex')
const tmp = mkdtempSync(join(tmpdir(), 'abu-smoke-'))
const output = resolve('test-results/ui-04b')
mkdirSync(output, {recursive:true})
const cache = join(tmp, 'cache')
const run = (cwd, command, ...args) =>
  execFileSync(command, args, {cwd, encoding:'utf8', stdio:['ignore','pipe','inherit']}).trim()
const npm = (cwd, ...args) => run(cwd, 'npm', ...args, '--no-fund', '--no-audit', '--offline')
const tokens = JSON.parse(read('src/tokens.json'))
const colors = Object.fromEntries(Object.entries(tokens.themes).map(([name, theme]) => {
  const values = theme.primary.slice(1).match(/../g).map(x => parseInt(x, 16))
  return [name, 'rgb(' + values.join(', ') + ')']
}))

function pack() {
  const allowed = ['README.md','package.json','dist/index.js','dist/index.d.ts','dist/css.d.ts','dist/styles.css',
    'dist/data-display.js','dist/data-display.d.ts',
    'dist/fields.js','dist/fields.d.ts','dist/feedback.js','dist/feedback.d.ts',
    ...Object.keys(colors).map(name => 'dist/themes/' + name + '.css')].sort()
  const args = ['pack','--json','--cache',cache,'--pack-destination',tmp]
  for (const flags of [['--dry-run'], []]) {
    const [info] = JSON.parse(npm('.', ...args, ...flags))
    assert.deepEqual(info.files.map(f => f.path).sort(), allowed)
    assert.deepEqual(info.bundled, [])
    if (!flags.length) {
      const archive = join(tmp, info.filename)
      assert.deepEqual(run('.', 'tar','-tzf',archive).split('\n').sort(), allowed.map(f => 'package/' + f))
      return {archive, files:allowed, sha256:fileHash(archive), bytes:info.size}
    }
  }
}

function build(dir) {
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

function browserPage({js, css}, initial) {
  // Inline the actual outputs to support file:// without Vite's absolute asset URLs.
  return `<!doctype html><html lang="ru"><meta http-equiv="Content-Security-Policy" content="connect-src 'none'">
    <style>${css}</style><div id="root" data-smoke></div>
    <script>Object.defineProperty(window,'localStorage',{value:{getItem:()=>null,setItem:()=>{}}})</script>
    <script type="module">${js.replace(/<\/script/gi,'<\\/script')}</script>
    <script type="module">const initial=${JSON.stringify(initial)},colors=${JSON.stringify(colors)}
    ${read('test/consumers/browser.js')}</script></html>`
}

// Rebuild with diagnostics in a separate directory, preserving the measured output.
function checkGraph(dir, bundler) {
  let inputs
  if (bundler === 'esbuild') {
    run(dir, 'node_modules/.bin/esbuild','src/main.tsx','--bundle','--minify',
      '--outdir=graph','--entry-names=app','--metafile=graph.json')
    inputs = Object.keys(JSON.parse(read(join(dir,'graph.json'))).inputs)
  } else {
    run(dir, 'node_modules/.bin/vite','build','--outDir','graph','--sourcemap','hidden')
    const assets = join(dir,'graph/assets')
    inputs = readdirSync(assets).filter(name => name.endsWith('.js.map'))
      .flatMap(name => JSON.parse(read(join(assets,name))).sources)
  }
  assert.ok(inputs.some(path => path.includes('@letenkov/ai-business-ui/dist/index.js')))
  for (const name of ['react','react-dom']) {
    const marker = 'node_modules/' + name + '/'
    const roots = new Set(inputs.filter(p => p.includes(marker))
      .map(p => resolve(dir, p.slice(0, p.lastIndexOf(marker) + marker.length))))
    assert.equal(roots.size, 1, name + ': ' + [...roots])
  }
}

function consumer([repo, sha, theme, bundler], pkg) {
  const source = resolve('..',repo)
  assert.equal(run(source,'git','rev-parse','HEAD'),sha, 'Recheck baseline before changing SHA')
  const work = join(tmp,repo)
  mkdirSync(work)
  run(source,'git','archive','--output='+join(work,'source.tar'),sha,'frontend')
  run(work,'tar','-xf','source.tar')
  const dir = join(work,'frontend')
  const file = p => join(dir,p)
  const lockHash = fileHash(file('package-lock.json'))
  npm(dir,'ci','--ignore-scripts')
  const before = build(dir).sizes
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
  const entry = file('src/main.tsx')
  const original = read(entry)
  assert.equal(original.split('.render(<App />)').length,2)
  copyFileSync('test/consumers/fixture.tsx',file('src/fixture.tsx'))
  const condition = 'document.querySelector("[data-smoke]")'
  writeFileSync(entry, original.replace('.render(<App />)',
    `.render(${condition} ? <PackageSmoke initial="${theme}" /> : <App />)`) +
    "\nimport { PackageSmoke } from './fixture'\n")
  writeFileSync(file('src/check.ts'), Object.keys(colors).map(name =>
    "import '@letenkov/ai-business-ui/themes/"+name+".css'").join('\n'))
  writeFileSync(file('src/negative.ts'), [
    '// @ts-expect-error The package must not accept arbitrary CSS paths.',
    "import '@letenkov/ai-business-ui/themes/unknown.css'",
  ].join('\n'))
  writeFileSync(file('tsconfig.smoke.json'), JSON.stringify({
    extends:'./tsconfig.json', include:['src/fixture.tsx','src/check.ts','src/negative.ts'],
    compilerOptions:{noUncheckedSideEffectImports:true, skipLibCheck:false},
  }))
  run(dir, 'node_modules/.bin/tsc','-p','tsconfig.smoke.json')
  rmSync(file('src/check.ts'))
  rmSync(file('src/negative.ts'))
  const after = build(dir)
  checkGraph(dir, bundler)
  for (const selector of ['.abu-shell','.abu-nav-item','.abu-panel','.abu-button','decision-indigo','revenue']) {
    assert.ok(after.css.includes(selector), selector)
  }
  if (bundler === 'esbuild') console.log(npm(dir,'test'))
  return {page:browserPage(after,theme), result:{repo,sha,components,versions,before,after:after.sizes,archive:pkg.sha256}}
}

try {
  const {archive,...info} = pack()
  const results = targets.map(target => consumer(target,{archive,...info}))
  const pages = JSON.stringify(results.map(r => r.page)).replaceAll('<','\\u003c')
  const html = `<!doctype html><html lang="ru"><meta charset="utf-8"><title>UI-04b</title>
    <h1>UI-04b · Проверка пакета</h1><p id="status">Ожидание</p>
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
} finally {
  rmSync(tmp,{recursive:true,force:true})
}
