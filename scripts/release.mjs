import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { fileHash } from './pack.mjs'
import { checkArchive } from './architecture/check.mjs'

const run = (...args) => execFileSync(args[0],args.slice(1),{encoding:'utf8'}).trim()
const directory = 'test-results/release'
const read = file => JSON.parse(readFileSync(file,'utf8'))
const {name,version,license} = read('package.json')
const filename = name.slice(1).replace('/','-')+'-'+version+'.tgz'
const archive = join(directory, filename)
const info = read(join(directory,'results.json'))
const manifest = join(directory,'manifest.json')
const sums = join(directory,'SHA256SUMS')
for (const file of [manifest,sums]) rmSync(file,{force:true})
assert.equal(run('git','status','--porcelain'),'','Use a clean checkout')
assert.equal(license,'Apache-2.0')
assert.equal(read('package-lock.json').packages[''].version,version)
assert.equal(fileHash(archive),info.sha256)
assert.deepEqual(info.consumers.map(c=>c.bundler).sort(),['esbuild','vite'])
for (const item of info.consumers) {
  assert.equal(item.archive,info.sha256)
  assert.equal(item.ssr,true)
  assert.equal(item.copies.react,1)
  assert.equal(item.copies['react-dom'],1)
}
checkArchive(archive)
for (const file of info.files) {
  assert.doesNotMatch(readFileSync(file,'utf8'), /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|(?:ghp_|github_pat_|npm_)[a-zA-Z0-9_]{32,}|AKIA[A-Z0-9]{16}/,file)
}
const tools = {node:process.version,npm:run('npm','--version'),python:run('python3','--version')}
const result = {name,version,license,filename,commit:run('git','rev-parse','HEAD'),tools,...info}
writeFileSync(manifest, JSON.stringify(result,null,2)+'\n')
writeFileSync(sums,info.sha256+'  '+filename+'\n')
console.log('Verified local archive',filename,info.sha256)
