import { build } from 'esbuild'
import { mkdirSync, writeFileSync } from 'node:fs'

const {outputFiles} = await build({
  entryPoints:['playground/main.tsx'], bundle:true, minify:true, write:false,
  outfile:'playground/dist/app.js', jsx:'automatic',
})
const asset = ext => outputFiles.find(file => file.path.endsWith(ext)).text
const html = `<!doctype html><html lang="ru"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; frame-src 'self' about:; connect-src 'none'">
<title>AI Business UI · Playground</title>
<style>${asset('.css')}</style><div id="root"></div><script>${asset('.js').replaceAll(/<\/script/gi,'<\\/script')}</script></html>`
mkdirSync('playground/dist',{recursive:true})
writeFileSync('playground/dist/index.html',html)

const { readFileSync } = await import('node:fs')
mkdirSync('test-results/playground',{recursive:true})
writeFileSync('test-results/playground/smoke.html', html.replace('<div id="root">','<p id="result">Ожидание</p><div id="root">')
  .replace(/<\/html>$/, '<script>'+readFileSync('test/playground.js','utf8')+'</script></html>'))
