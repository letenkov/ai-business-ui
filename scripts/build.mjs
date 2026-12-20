import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'

const read = path => readFile(path, 'utf8')
const { themes, aliases } = JSON.parse(await read('src/tokens.json'))
await mkdir('dist/themes', { recursive: true })
for (const name of Object.keys({...themes, ...aliases})) {
  await copyFile('src/themes/' + name + '.css', 'dist/themes/' + name + '.css')
}
await copyFile('src/tokens.json', 'dist/tokens.json')
await writeFile('dist/styles.css', await read('src/themes/base.css') + await read('src/styles.css'))
// Only the declared side-effect subpaths resolve. Unknown styles remain TS errors.
await writeFile('dist/css.d.ts', 'export {}\n')
