import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { transformSync } from 'esbuild'
import * as ui from '@letenkov/ai-business-ui'

test('each public component has parsable CSF, a play test and a second state', () => {
  for (const component of Object.keys(ui)) {
    const source = readFileSync('catalog/' + component + '.stories.tsx', 'utf8')
    transformSync(source, {loader:'tsx'})
    assert.ok(source.includes('component: ' + component + ','))
    assert.match(source, /async play\(/)
    assert.match(source, /export const Alternative/)
  }
})
