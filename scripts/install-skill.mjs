import { cpSync, mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const [name, directory] = process.argv.slice(2)
if (!/^abu-(bootstrap|component|integrate|review|theme)$/.test(name) || !directory) {
  throw Error('Expected abu-<name> and an existing skills directory')
}
const folder = resolve(directory)
for (const item of readdirSync(folder,{withFileTypes:true})) {
  if (!item.isDirectory()) continue
  try {
    const meta = readFileSync(join(folder,item.name,'SKILL.md'),'utf8')
    if (meta.match(/^name:\s*(\S+)/m)?.[1]===name) throw Error('Already installed: '+item.name)
  } catch (error) { if (error.code !== 'ENOENT') throw error }
}
const target = join(folder,name)
mkdirSync(target)
const source = fileURLToPath(new URL('../skills/'+name,import.meta.url))
for (const item of readdirSync(source)) cpSync(join(source,item),join(target,item),{recursive:true,force:false,errorOnExist:true})
