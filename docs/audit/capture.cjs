// Run from the UI root with the path to Revenue's isolated frontend as argv[2].
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const fs = require('node:fs')
const { chromium } = require(require.resolve('playwright-core', {paths:[path.resolve(process.argv[2])]}))
async function capture() {
  const dir = fs.mkdtempSync('test-results/baseline-')
  const browser = await chromium.launch({channel:'chrome'})
  try {
    const page = await browser.newPage({viewport:{width:1500,height:960},deviceScaleFactor:1,locale:'ru-RU',offline:true})
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    await page.goto(pathToFileURL(path.resolve('test-results/gallery.html')).href)
    await page.waitForFunction(()=>document.querySelector('#log').textContent.startsWith('Готово 54'))
    for (const frame of await page.locator('iframe').all()) {
      const id = (await frame.getAttribute('id')).replace('/','-')
      await frame.screenshot({path:dir+'/'+id+'.png',animations:'disabled'})
    }
    if(errors.length) throw Error(errors.join('\n'))
    fs.writeFileSync(dir+'/run.json',JSON.stringify({browser:browser.version(),os:process.platform,locale:'ru-RU',widths:await page.locator('#log').innerText()},null,2))
    console.log(dir)
  } finally {await browser.close()}
}
capture().catch(e=>{console.error(e);process.exitCode=1})
