import test from 'node:test'
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { publicApi } from '../scripts/public-api.mjs'

const read = path => readFileSync(path, 'utf8')
const expected = JSON.parse(read('test/api/public-api.json'))

function verify(actual) {
  for (const key of Object.keys(expected)) {
    assert.deepEqual(actual[key], expected[key], 'Public API drift: ' + key)
  }
  assert.deepEqual(Object.keys(actual).sort(), Object.keys(expected).sort())
}

test('built package preserves exports, signatures, peers and CSS scopes', async () => {
  verify(await publicApi())
})

// Keep disposable copies under this checkout so React and its declarations resolve.
async function mutate(path, change, expectedFailure) {
  const dir = mkdtempSync('.api-test-')
  try {
    cpSync('dist', join(dir, 'dist'), {recursive:true})
    cpSync('package.json', join(dir, 'package.json'))
    const target = join(dir, path)
    const original = read(target)
    const changed = change(original)
    assert.notEqual(changed, original)
    writeFileSync(target, changed)
    await assert.rejects(async () => verify(await publicApi(dir)), expectedFailure)
  } finally {
    rmSync(dir, {recursive:true, force:true})
  }
}

test('removing a type-only export fails even when runtime exports are unchanged', async () => {
  await mutate('dist/components/navigation.d.ts', text => text.replace('export type NavItem', 'type NavItem'),
    /Public API drift: declarations/)
})

test('removing a theme path fails even when its CSS file still exists', async () => {
  await mutate('package.json', text => {
    const pkg = JSON.parse(text)
    delete pkg.exports['./themes/decision-slate.css']
    return JSON.stringify(pkg)
  }, /Public API drift: paths/)
})

test('making an optional prop mandatory fails the contract', async () => {
  await mutate('dist/primitives/controls.d.ts', text => text.replace('busyLabel?:', 'busyLabel:'),
    /Public API drift: declarations/)
})
