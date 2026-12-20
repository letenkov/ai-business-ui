import { copyFileSync, cpSync, mkdirSync, readFileSync, writeFileSync, realpathSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join, resolve, basename } from 'node:path'
import { fileURLToPath } from 'node:url'

export function createApp(directory, archive, theme='emerald') {
  const target = resolve(directory)
  const source = realpathSync(archive)
  const name = basename(target)
  if (!/^[a-z][a-z0-9-]*$/.test(name) || !['emerald','indigo'].includes(theme)) throw Error('Expected lowercase name and emerald or indigo')
  mkdirSync(target)
  const template = fileURLToPath(new URL('../templates/vite/',import.meta.url))
  for (const file of ['package.json','package-lock.json','index.html','src','tsconfig.json','test.mjs','README.md']) {
    cpSync(join(template,file),join(target,file),{recursive:true})
  }
  mkdirSync(join(target,'vendor'))
  copyFileSync(source,join(target,'vendor/ui.tgz'))
  const update = (file,fn) => {
    const path = join(target,file)
    writeFileSync(path,fn(readFileSync(path,'utf8')))
  }
  update('package.json', s => {
    const pkg = JSON.parse(s)
    pkg.name = name
    pkg.dependencies['@letenkov/ai-business-ui']='file:vendor/ui.tgz'
    return JSON.stringify(pkg,null,2)+'\n'
  })
  update('index.html', s => s.replace('AI Business UI · Vite',name).replace('<title>', '<meta name="viewport" content="width=device-width, initial-scale=1"><title>'))
  update('src/App.tsx', s => s.replace('Workspace',name))
  if (theme==='indigo') update('src/theme/config.ts', s => s.replace("'emerald','indigo'","'indigo','emerald'"))
  execFileSync('npm',['install','--package-lock-only','--ignore-scripts','--no-fund','--no-audit','--prefer-offline'],{cwd:target})
}
if (import.meta.main) createApp(...process.argv.slice(2))
