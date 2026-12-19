// Run from the UI root after sh docs/audit/prepare.sh.
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const fs = require('node:fs')
const os = require('node:os')
const assert = require('node:assert/strict')
const hash = data => require('node:crypto').createHash('sha256').update(data).digest('hex')
const root = process.argv[2] || '../ai-revenue-recovery-starter/frontend'
const { chromium } = require(require.resolve('playwright-core', {paths:[path.resolve(root)]}))
async function capture() {
  const gallery = path.resolve('test-results/gallery.html')
  const browser = await chromium.launch({channel:'chrome'})
  try {
    const dir = fs.mkdtempSync('test-results/baseline-')
    console.log(dir)
    const run = {browser:browser.version(),os:os.version(),arch:os.arch(),locale:'ru-RU',
      timezoneId:'Europe/Moscow',dpr:1,date:new Date().toISOString(),gallery:hash(fs.readFileSync(gallery)),frames:[]}
    for (const [group,count] of [['base',54],['extra',36]]) {
      const page = await browser.newPage({viewport:{width:1500,height:960},deviceScaleFactor:1,
        locale:run.locale,timezoneId:run.timezoneId,offline:true})
      const errors = []
      page.on('pageerror', e => {errors.push(e.message); console.error(e.message)})
      await page.goto(pathToFileURL(gallery).href+'#'+group)
      await page.waitForFunction(n=>document.querySelector('#log').textContent.startsWith('Готово '+n),count)
      const frames = await page.locator('iframe').all()
      assert.equal(frames.length,count)
      // Playwright rounds element bounds outwards. A fractional top can add
      // a row to a 900px iframe. Pin only the outer frame, leaving its DOM intact.
      await page.addStyleTag({content:
        'iframe[data-capture]{position:fixed;top:0;left:0;margin:0;z-index:1}'})
      for (const frame of frames) {
        const info = await frame.evaluate(f=>{
          document.querySelector('iframe[data-capture]')?.removeAttribute('data-capture')
          f.setAttribute('data-capture','')
          const doc=f.contentDocument
          const id=f.id.replace('/','-')
          if (doc.querySelector('[name=token], [placeholder="Токен доступа"]')?.value) throw Error(id)
          if (id.startsWith('approved-')&&!doc.querySelector('.card h2')?.textContent.includes('утверждена')) throw Error(id)
          const style=f.contentWindow.getComputedStyle(doc.body)
          return {id,width:f.clientWidth,height:f.clientHeight,scrollWidth:doc.documentElement.scrollWidth,
            font:style.fontFamily,size:style.fontSize}
        })
        assert.match(info.id,/^[a-zA-Z0-9-]+-(360|768|1440)$/)
        assert.ok(!run.frames.some(x=>x.id===info.id))
        const width = Number(info.id.split('-').at(-1))
        const clip = {x:0,y:0,width,height:900}
        assert.deepEqual(await frame.boundingBox(),clip,info.id+' iframe bounds')
        const data = await page.screenshot({clip,animations:'disabled',scale:'css'})
        assert.equal(data.readUInt32BE(16),width,info.id+' PNG width')
        assert.equal(data.readUInt32BE(20),900,info.id+' PNG height')
        fs.writeFileSync(dir+'/'+info.id+'.png',data)
        run.frames.push({...info,group,sha256:hash(data)})
      }
      assert.deepEqual(errors,[])
      await page.close()
      console.log(group,count)
    }
    fs.writeFileSync(dir+'/run.json',JSON.stringify(run,null,2)+'\n')
    console.log('PASS',dir)
  } finally {await browser.close()}
}
capture().catch(e=>{console.error(e);process.exitCode=1})
