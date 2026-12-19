import { build } from 'esbuild'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

await mkdir('test-results', {recursive:true})
await build({
  entryPoints: ['stories/shell.tsx'], bundle: true, minify: true,
  outfile: 'test-results/story.js',
})

// srcdoc keeps the isolated test pages accessible on file:// without an HTTP server.
const template = await readFile('stories/index.html', 'utf8')
const checks = await readFile('test/geometry.js', 'utf8')
const markup = JSON.stringify(template).replaceAll('<', '\\u003c')
await writeFile('test-results/geometry.html', `<!doctype html>
<html lang="ru"><meta charset="utf-8"><title>UI-03a · Геометрия</title>
<h1>Проверка размеров</h1><p id="result">Проверка…</p>
<script>const template = ${markup}
${checks}</script></html>`)
