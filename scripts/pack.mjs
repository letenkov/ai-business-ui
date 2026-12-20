import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export const fileHash = path => createHash('sha256').update(readFileSync(path)).digest('hex')

// Pack once per run. Both builders install this exact file from the temporary directory.
export function pack(tmp) {
  function run(...flags) {
    const [info] = JSON.parse(execFileSync('npm', ['pack','--json','--offline','--ignore-scripts',
      '--cache', join(tmp,'cache'), '--pack-destination', tmp, ...flags], {encoding:'utf8'}))
    assert.deepEqual(info.bundled, [])
    return info
  }
  const list = info => info.files.map(f => f.path).sort()
  const planned = list(run('--dry-run'))
  const info = run()
  const files = list(info)
  assert.deepEqual(files, planned)
  const archive = join(tmp, info.filename)
  return {archive, files, sha256:fileHash(archive), bytes:info.size}
}
