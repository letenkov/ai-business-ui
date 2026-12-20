import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readdirSync, writeFileSync, readFileSync, rmSync, symlinkSync, cpSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { execFileSync } from 'node:child_process'
import { JSDOM } from 'jsdom'
import ts from 'typescript'
import { checkArchive, checkManifest, checkTree } from '../scripts/architecture/check.mjs'

const read = file => readFileSync(file, 'utf8')
function sandbox(t) {
  const temp = mkdtempSync(join(tmpdir(), 'abu-rule-'))
  t.after(() => rmSync(temp, {recursive:true, force:true}))
  return temp
}

function fixture(t, files) {
  const root = sandbox(t)
  for (const [file, text] of Object.entries(files)) {
    const path = join(root, file)
    mkdirSync(dirname(path), {recursive:true})
    writeFileSync(path, text)
  }
  return () => checkTree(join(root,'src'), {
    moduleResolution:ts.ModuleResolutionKind.Bundler, baseUrl:root,
    paths:{'@client/*':['apps/*'], '@ui/*':['src/*']},
  })
}

test('layers allow composition, internal aliases and type-only dependencies', t => {
  const check = fixture(t, {
    'src/foundations/id.ts':'export type Id = string',
    'src/primitives/item.ts':"export type {Id} from '@ui/foundations/id'",
    'src/layouts/main.tsx':"import type {Id} from '../primitives/item.js'; export const label = (id:Id) => id",
    'src/index.tsx':"export * from './layouts/main.js'",
    'apps/main.ts':"fetch('/example')",
  })
  assert.equal(check().modules, 4)
})

for (const [name, code, error] of [
  ['alias to application type', "import type { Model } from '@client/model'", /Outside core/],
  ['re-export from application', "export * from '../../apps/model.js'", /Outside core/],
  ['declaration import type', "export type T = import('@client/model').Model", /Outside core/],
  ['external package', "import 'app-client'", /external import/],
  ['runtime dependency', "require('@client/model')", /Outside core/],
  ['computed module', 'import(path)', /Computed import/],
  ['dynamic dependency', "import('@client/model')", /Outside core/],
  ['triple slash reference', '/// <reference path="../../apps/model.ts" />', /triple-slash/],
  ['network', "window.fetch('/demo')", /Forbidden capability fetch/],
  ['storage', "globalThis['localStorage']", /Forbidden capability localStorage/],
  ['cookie', 'const {cookie} = document', /Forbidden capability cookie/],
  ['environment', 'import.meta.env', /import.meta/],
  ['HTML', 'const props = {dangerouslySetInnerHTML: raw}', /Forbidden capability/],
  ['upward import', "import '@ui/layouts/page'", /Layer violation/],
  ['public entry', "import '../index.js'", /public entry/],
]) {
  test('core rejects ' + name, t => {
    const check = fixture(t, {
      'src/primitives/input.ts':code,
      'src/layouts/page.ts':'export const Page = 1',
      'src/index.tsx':'export {}',
      'apps/model.ts':'export type Model = string',
    })
    assert.throws(check, error)
  })
}

test('mixed module cannot call a layout from a primitive', t => {
  assert.throws(fixture(t, {
    'src/index.tsx':'export function AppShell() {}\nexport function Button() { AppShell() }',
  }), /primitives -> layouts/)
})

test('type cycles include both paths in diagnostic', t => {
  assert.throws(fixture(t, {
    'src/components/a.ts':"import type {B} from './b.js'",
    'src/components/b.ts':"import type {A} from './a.js'",
  }), /cycle: .*a.ts -> .*b.ts -> .*a.ts/)
})

test('symlink into an application is rejected', t => {
  const dir = sandbox(t)
  mkdirSync(join(dir,'src'))
  writeFileSync(join(dir,'model.ts'),'export {}')
  symlinkSync('../model.ts', join(dir,'src','index.tsx'))
  assert.throws(() => checkTree(join(dir,'src')), /Symlink/)
})

for (const [name, css, error] of [
  ['nested global selector','@media (width < 700px) { .abu-ok, body { margin:0 } }', /Unscoped/],
  ['external CSS','@import "x.css"', /at-rule/],
  ['network resource','.abu-ok { background:url(https://example.invalid/a) }', /resource/],
  ['palette literal','.abu-ok {color:rgb(1 2 3)}', /Literal color/],
  ['undefined token','.abu-ok {color:var(--abu-undefined)}', /Missing --abu-undefined/],
]) {
  test('CSS rejects ' + name, t => {
    assert.throws(fixture(t, {'src/styles.css':css}), error)
  })
}

test('neighboring scopes keep their own palette', () => {
  const dom = new JSDOM('<style></style><section class="abu-theme" data-theme="revenue"></section>' +
    '<section class="abu-theme" data-theme="decision-indigo"></section><div></div>')
  try {
    const {document, getComputedStyle} = dom.window
    document.querySelector('style').textContent = ['revenue','decision-indigo']
      .map(name => read('dist/themes/' + name + '.css')).join('\n')
    const tokens = JSON.parse(read('src/tokens.json'))
    for (const el of document.querySelectorAll('section, div')) {
      const expected = tokens.themes[tokens.aliases[el.dataset.theme]]?.primary ?? ''
      assert.equal(getComputedStyle(el).getPropertyValue('--abu-color-primary').trim(), expected)
    }
  } finally { dom.window.close() }
})

test('manifest rejects local and undeclared runtime dependencies', () => {
  const pkg = JSON.parse(read('package.json'))
  assert.throws(() => checkManifest({...pkg, dependencies:{external:'1.0.0'}}), /requires ADR/)
  assert.throws(() => checkManifest({...pkg, devDependencies:{client:'file:../app'}}), /Local dependency/)
})

test('archive rejects type leaks and unlisted files', t => {
  const dir = sandbox(t)
  const pkg = join(dir,'package')
  mkdirSync(pkg)
  mkdirSync(join(pkg,'tools'))
  for (const name of ['dist','package.json','LICENSE','README.md','tools/abu_theme.py','tools/theme.schema.json']) cpSync(name, join(pkg,name), {recursive:true})
  const archive = join(dir,'fixture.tgz')
  function packAndCheck() {
    const files = readdirSync(pkg, {recursive:true, withFileTypes:true})
      .filter(f => f.isFile()).map(f => join(f.parentPath, f.name).slice(dir.length + 1))
    execFileSync('tar', ['-czf',archive,'-C',dir,...files], {env:{...process.env,COPYFILE_DISABLE:'1'}})
    checkArchive(archive)
  }
  writeFileSync(join(pkg,'dist/css.d.ts'), "export type { T } from 'app-model'")
  assert.throws(packAndCheck, /external import/)
  writeFileSync(join(pkg,'dist/extra.js'), '')
  assert.throws(packAndCheck, /Unexpected archive/)
})

test('indirect model imports show the path from the entry through the barrel', t => {
  const check = fixture(t, {
    'src/index.tsx':"export * from './components/barrel.js'",
    'src/components/barrel.ts':"export * from '../primitives/item.js'",
    'src/primitives/item.ts':"export type {Model} from '@client/model'",
    'apps/model.ts':'export type Model = string',
  })
  assert.throws(check, /index.tsx -> components\/barrel.ts -> primitives\/item.ts:1:\d+ Outside core -> @client\/model/)
})

test('foundations reject explicit and implicit React dependencies', t => {
  for (const code of ["import type {ReactNode} from 'react'", 'export const element = <span />']) {
    assert.throws(fixture(t, {'src/foundations/base.tsx':code}), /(React|JSX) in foundations/)
  }
})

test('CSS cannot select unrelated siblings or define another theme', t => {
  assert.throws(fixture(t, {'src/styles.css':'.abu-ok + button {margin:0}'}), /Sibling selector/)
  assert.throws(fixture(t, {'src/themes/a.css':'.abu-theme[data-theme="b"] {--abu-color-text:#333}'}), /Theme scope/)
})
