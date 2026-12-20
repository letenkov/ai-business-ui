import { mkdtempSync, rmSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { createApp } from './bootstrap.mjs'
import { fileHash } from './pack.mjs'

const [archive,previous] = process.argv.slice(2)
const root = mkdtempSync(join(tmpdir(),'abu-starter-'))
const first = join(root,'north')
const second = join(root,'west')
const npm = (cwd,...args) => execFileSync('npm', [...args,'--no-audit','--no-fund'], {cwd,stdio:'inherit'})
function verify(dir, tgz, filename='ui.tgz') {
  assert.equal(fileHash(join(dir,'vendor',filename)),fileHash(tgz))
  npm(dir,'ci','--ignore-scripts','--prefer-offline')
  const installed = join(dir,'node_modules/@letenkov/ai-business-ui/package.json')
  assert.deepEqual(readFileSync(installed),execFileSync('tar',['-xOf',tgz,'package/package.json']))
  npm(dir,'ls','react','react-dom')
  npm(dir,'test')
  npm(dir,'run','build')
}
try {
  createApp(first,archive)
  assert.throws(() => createApp(first,archive),{code:'EEXIST'})
  createApp(second,archive,'indigo')
  verify(second,archive)
  rmSync(second,{recursive:true})
  verify(first,archive)
  if (previous) {
    const config = join(first,'src/theme/config.ts')
    const lock = join(first,'package-lock.json')
    const current = readFileSync(config,'utf8')
    const currentLock = readFileSync(lock)
    const manifest = join(first,'package.json')
    const currentManifest = readFileSync(manifest)
    writeFileSync(config,current.replaceAll('emerald','revenue').replaceAll('indigo','decision-indigo'))
    copyFileSync(previous,join(first,'vendor/previous.tgz'))
    npm(first,'install','--package-lock-only','--ignore-scripts','./vendor/previous.tgz')
    verify(first,previous,'previous.tgz')
    const priorManifest = readFileSync(manifest)
    const priorLock = readFileSync(lock)
    // Keep the 0.2.0 screen and CSS paths untouched throughout the upgrade and rollback.
    for (const [pkg, deps, tgz, filename] of [
      [currentManifest,currentLock,archive,'ui.tgz'],
      [priorManifest,priorLock,previous,'previous.tgz'],
    ]) {
      writeFileSync(manifest,pkg)
      writeFileSync(lock,deps)
      verify(first,tgz,filename)
    }
    writeFileSync(config,current)
    writeFileSync(manifest,currentManifest)
    writeFileSync(lock,currentLock)
    verify(first,archive)
  }
} finally { rmSync(root,{recursive:true,force:true}) }
