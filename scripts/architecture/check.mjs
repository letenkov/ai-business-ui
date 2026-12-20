import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { lstatSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, sep } from 'node:path'
import ts from 'typescript'
import { checkGraph } from './graph.mjs'
import { checkStyles } from './styles.mjs'

const read = file => JSON.parse(readFileSync(file, 'utf8'))
const api = read(new URL('../../test/api/public-api.json', import.meta.url))
const distFiles = [
  'index.js','index.d.ts','data-display.js','data-display.d.ts','feedback.js','feedback.d.ts',
  'fields.js','fields.d.ts','css.d.ts','styles.css',
  ...Object.keys(api.css).filter(k => k.startsWith('./themes/')).map(k => k.slice(2)),
].sort()
const packFiles = ['README.md','package.json', ...distFiles.map(f => 'dist/' + f)].sort()

export function checkManifest(pkg) {
  for (const field of ['dependencies', 'optionalDependencies', 'bundledDependencies', 'bundleDependencies']) {
    const value = pkg[field]
    assert.ok(!value || (typeof value === 'object' && !Object.keys(value).length), field + ' requires ADR')
  }
  for (const [name, version] of Object.entries(pkg.devDependencies ?? {})) {
    assert.doesNotMatch(version, /^(file|link|workspace):|^\.{0,2}\//, 'Local dependency ' + name)
  }
  assert.deepEqual(pkg.exports, api.paths, 'Public entry points')
  assert.deepEqual(pkg.peerDependencies, api.peerDependencies, 'React peer ranges')
}

export function checkTree(directory, options = {}) {
  const root = realpathSync(directory)
  if (lstatSync(directory).isSymbolicLink()) throw Error('Symlinked root: ' + directory)
  const files = []
  for (const entry of readdirSync(root, {recursive:true})) {
    const stat = lstatSync(join(root, entry))
    if (stat.isSymbolicLink()) throw Error('Symlink in core: ' + entry)
    if (stat.isDirectory()) continue
    const name = entry.split(sep).join('/')
    if (!/\.(?:[cm]?[jt]sx?|css)$/.test(name) && name !== 'tokens.json') throw Error('Unexpected file ' + name)
    files.push(name)
  }
  const modules = checkGraph(root, files, options)
  const themes = checkStyles(root, files)
  return {files:files.sort(), modules, themes}
}

export function checkArchive(archive) {
  const tar = (...args) => execFileSync('tar', args)
  const entries = tar('-tzf', archive).toString().trim().split('\n').sort()
  assert.deepEqual(entries, packFiles.map(f => 'package/' + f), 'Unexpected archive contents')
  const temp = mkdtempSync(join(tmpdir(), 'abu-archive-'))
  try {
    tar('-xzf', archive, '-C', temp)
    const pkg = join(temp, 'package')
    checkManifest(read(join(pkg, 'package.json')))
    const result = checkTree(join(pkg, 'dist'), {moduleResolution:ts.ModuleResolutionKind.Bundler})
    assert.deepEqual(result.files, distFiles)
    for (const file of packFiles) {
      assert.ok(readFileSync(join(pkg, file)).equals(readFileSync(file)), 'Pack drift: ' + file)
    }
    return result
  } finally {
    rmSync(temp, {recursive:true, force:true})
  }
}

function main() {
  checkManifest(read('package.json'))
  const config = ts.getParsedCommandLineOfConfigFile('tsconfig.json', {}, {
    ...ts.sys, onUnRecoverableConfigFileDiagnostic(d) { throw Error(String(d.messageText)) },
  })
  if (config.errors.length) throw Error(String(config.errors[0].messageText))
  const source = checkTree('src', config.options)
  assert.deepEqual(checkTree('dist', config.options).files, distFiles, 'Unexpected dist contents')
  const tmp = mkdtempSync(join(tmpdir(), 'abu-pack-'))
  try {
    const [info] = JSON.parse(execFileSync('npm', ['pack','--json','--offline','--ignore-scripts',
      '--cache', join(tmp,'cache'), '--pack-destination', tmp], {encoding:'utf8'}))
    assert.deepEqual(info.bundled, [])
    const packed = checkArchive(join(tmp, info.filename))
    console.log('Architecture PASS:', source.modules, 'source modules,', packed.modules,
      'packed JS/declarations,', packed.themes, 'themes,', packFiles.length, 'files')
  } finally {
    rmSync(tmp, {recursive:true, force:true})
  }
}
if (import.meta.main) main()
