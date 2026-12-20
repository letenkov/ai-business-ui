import test from 'node:test'
import assert from 'node:assert/strict'
import { search } from './src/adapters/records.ts'
import { Button } from '@letenkov/ai-business-ui'

test('list and empty search', () => {
  assert.equal(typeof Button,'function')
  assert.deepEqual(search(' СЕВ '), ['Север'])
  assert.deepEqual(search('нет'), [])
  assert.equal(search('').length, 3)
})
