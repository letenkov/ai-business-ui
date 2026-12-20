import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve, join } from 'node:path'
import { build, colors, exercise, inspect, install, npm, run } from './package-smoke.mjs'

const targets = [
  ['ai-revenue-recovery-starter', '61794a692f067481de5bd22985a1027a4f96f7a2', 'revenue', 'esbuild'],
  ['ai-decision-memory-starter', '97c0c8e53d99f422e9ef96f6dc95240723200415', 'decision-indigo', 'vite'],
]
const read = path => readFileSync(path, 'utf8')
const tmp = mkdtempSync(join(tmpdir(), 'abu-smoke-'))
const output = resolve('test-results/pilots')
const cache = join(tmp, 'cache')

function consumer([repo, sha, theme, bundler], pkg) {
  const source = resolve('..',repo)
  assert.equal(run(source,'git','rev-parse','HEAD'),sha, 'Recheck baseline before changing SHA')
  const work = join(tmp,repo)
  mkdirSync(work)
  run(source,'git','archive','--output='+join(work,'source.tar'),sha,'frontend')
  run(work,'tar','-xf','source.tar')
  const dir = join(work,'frontend')
  const file = p => join(dir,p)
  npm(dir,'ci','--ignore-scripts')
  const before = build(dir).sizes
  const {components, versions} = install(dir, bundler, pkg, cache)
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
  const {page, copies} = inspect(after, dir, bundler, theme, theme)
  if (bundler === 'esbuild') console.log(npm(dir,'test'))
  return {page, result:{repo,sha,components,versions,copies,before,after:after.sizes,archive:pkg.sha256}}
}

try {
  exercise(tmp, output, 'Pilots', targets, consumer)
} finally {
  rmSync(tmp,{recursive:true,force:true})
}
