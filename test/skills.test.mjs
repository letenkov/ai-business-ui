import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, renameSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'

test('skill descriptions distinguish the five intents and installation preserves duplicates', t => {
  const folder = mkdtempSync(join(tmpdir(),'abu-skills-'))
  t.after(() => rmSync(folder,{recursive:true,force:true}))
  const intents = {bootstrap:'Создать новое',component:'Оценить запрос',integrate:'Подключить AI',review:'Провести review',theme:'цветовую тему'}
  const descriptions = []
  for (const [key,intent] of Object.entries(intents)) {
    const name = 'abu-'+key
    const install = () => execFileSync(process.execPath,['scripts/install-skill.mjs',name,folder],{stdio:'pipe'})
    install()
    const content = readFileSync(join(folder,name,'SKILL.md'),'utf8')
    assert.ok(content.includes('0.2.x') && content.includes('1.0.x') && content.includes('name: '+name))
    const description = content.match(/^description: (.+)/m)[1]
    assert.ok(description.includes(intent))
    descriptions.push(description)
    renameSync(join(folder,name),join(folder,key))
    assert.throws(install,/Already installed/)
    assert.equal(readFileSync(join(folder,key,'SKILL.md'),'utf8'),content)
  }
  for (const intent of Object.values(intents)) assert.equal(descriptions.filter(d=>d.includes(intent)).length,1)
})

test('both integration examples compile against the public contract and Harbor passes contrast', () => {
  execFileSync('node_modules/.bin/tsc',['--strict','--noEmit','--noUncheckedSideEffectImports',
    '--moduleResolution','bundler','--module','esnext','--target','es2022','--jsx','react-jsx',
    'test/skills/control.tsx','test/skills/trial.tsx'])
  const result = execFileSync('python3',['tools/abu_theme.py','test/skills/harbor.json'],{encoding:'utf8'})
  assert.match(result,/PASS: 39 colors, 33 contrast pairs/)
})
