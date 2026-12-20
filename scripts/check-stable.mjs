// One-time compatibility gate for 0.2.0 -> 1.0.0.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { fileHash } from './pack.mjs'

const [candidate, baseline] = process.argv.slice(2)
assert.equal(fileHash(baseline),'bcaf2f754a2c044f9790088351f2c1a69d085ae81067e8fca9a0da07cac23e8c',
  'Expected the published v0.2.0 archive')
const read = (file, path) => execFileSync('tar',['-xOf',file,path])
const list = file => execFileSync('tar',['-tzf',file],{encoding:'utf8'}).trim().split('\n').sort()
const files = list(baseline)
assert.deepEqual(list(candidate),files,'Archive paths changed')
const manifest = file => JSON.parse(read(file,'package/package.json'))
const before = manifest(baseline)
const after = manifest(candidate)
assert.equal(before.version,'0.2.0')
assert.equal(after.version,'1.0.0')
for (const key of ['name','type','exports','sideEffects','peerDependencies','license','private']) {
  assert.deepEqual(after[key],before[key],key)
}
const immutable = files.filter(path => !['package/package.json','package/README.md'].includes(path))
for (const path of immutable) assert.ok(read(candidate,path).equals(read(baseline,path)),path)
console.log('PASS 0.2.0 -> 1.0.0:',immutable.length,'identical files including JS, types, CSS, theme tools and LICENSE')
