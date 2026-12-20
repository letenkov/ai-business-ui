import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { JSDOM } from 'jsdom'

const read = path => readFileSync(path, 'utf8')
const tokens = JSON.parse(read('dist/tokens.json'))
const atlas = JSON.parse(read('fixtures/shared/atlas.json'))
function compile(t, spec, validateOnly = false) {
  const cwd = mkdtempSync(join(tmpdir(), 'abu-theme-'))
  t.after(() => rmSync(cwd, {recursive:true, force:true}))
  writeFileSync(join(cwd, 'theme.json'), typeof spec === 'string' ? spec : JSON.stringify(spec))
  const output = join(cwd, 'theme.css')
  writeFileSync(output, 'previous')
  const args = [resolve('tools/abu_theme.py'), 'theme.json']
  if (!validateOnly) args.push('theme.css')
  const {status, stderr} = spawnSync('python3', args, {cwd, encoding:'utf8'})
  return {status, stderr, css:read(output)}
}

test('preset aliases preserve every declaration and change only the selector', () => {
  for (const [alias, name] of Object.entries(tokens.aliases)) {
    const css = read('dist/themes/' + alias + '.css')
    assert.equal(css.replace('"' + alias + '"', '"' + name + '"'), read('dist/themes/' + name + '.css'))
    assert.equal(css.match(/--abu-color-/g).length, 39)
  }
})

test('external CSS is complete, scoped and preserves semantic colors', t => {
  const result = compile(t, atlas)
  assert.equal(result.status, 0, result.stderr)
  const base = read('dist/themes/emerald.css')
  const dom = new JSDOM(`<style>${base}${result.css}</style>
    <div class="abu-theme" data-theme="emerald"></div>
    <div class="abu-theme" data-theme="atlas"></div><div data-theme="atlas"></div>`)
  t.after(() => dom.window.close())
  const [original, custom, outside] = Array.from(dom.window.document.querySelectorAll('div'),
    el => dom.window.getComputedStyle(el))
  for (const key of Object.keys({...tokens.themes.emerald,...tokens.semanticColors})) {
    const variable = '--abu-color-' + key.replace(/[A-Z]/g, c => '-' + c.toLowerCase())
    assert.ok(original.getPropertyValue(variable))
    assert.equal(custom.getPropertyValue(variable), atlas.overrides[key] ?? original.getPropertyValue(variable))
    assert.equal(outside.getPropertyValue(variable), '')
  }
  const check = compile(t, atlas, true)
  assert.equal(check.status, 0, check.stderr)
  assert.equal(check.css, 'previous')
})

test('malformed, protected and low contrast themes leave existing CSS intact', t => {
  for (const [change, error] of [
    [{name:'x"]{}'}, /invalid theme/], [{name:'revenue'}, /reserved/],
    [{name:'slate'}, /reserved/], [{schemaVersion:true}, /schemaVersion/],
    [{base:'revenue'}, /unknown base/], [{extra:0}, /extra/],
    [{overrides:{successText:'#ffffff'}}, /protected/],
    [{overrides:{unknown:'#111111'}}, /unknown color/],
    [{overrides:{primary:'#ffffff'}}, /contrast onPrimary/],
    [{overrides:{primary:'#235398ff'}}, /primary: expected/],
    [{overrides:{navHover:'#123456'}}, /navHover: expected/],
    ['{"name":"a","name":"b"}', /duplicate key/],
  ]) {
    const result = compile(t, typeof change === 'string' ? change : {...atlas,...change})
    assert.equal(result.status, 2)
    assert.match(result.stderr, error)
    assert.equal(result.css, 'previous')
  }
})
