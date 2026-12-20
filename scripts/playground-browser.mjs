import { chromium } from 'playwright-core'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'

const browser = await chromium.launch({channel:'chrome'})
try {
  const page = await browser.newPage({offline:true,viewport:{width:1440,height:960}})
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  await page.goto(pathToFileURL('test-results/playground/smoke.html').href)
  await page.waitForFunction(() => /PASS|FAIL/.test(document.querySelector('#result').textContent))
  assert.equal(await page.locator('#result').innerText(),'PASS 5 × 3')
  await page.goto(pathToFileURL('test-results/playground/zoom.html').href)
  await page.waitForFunction(() => /PASS|FAIL/.test(document.querySelector('#zoom-result').textContent))
  assert.equal(await page.locator('#zoom-result').innerText(),'PASS 30 · 100% / 200%')
  await page.goto(pathToFileURL('playground/dist/index.html').href)
  const frame = page.frameLocator('iframe')
  const controls = page.locator('select')
  for (const width of [360,768,1440]) {
    await controls.nth(2).selectOption(width+'px')
    for (const [i,title] of ['Клиенты','Сотрудники','Операции','Реестр документов','Остатки'].entries()) {
      await controls.first().selectOption(String(i))
      await frame.getByRole('heading',{name:title,exact:true}).waitFor()
      const first = frame.locator('button,input,select').first()
      await first.focus()
      await page.keyboard.press('Tab')
      assert.equal(await first.evaluate(el=>el===el.ownerDocument.activeElement),false)
      await page.keyboard.press('Shift+Tab')
      assert.equal(await first.evaluate(el=>el.matches(':focus-visible')),true)
      if (i===0) {
        await frame.getByRole('button',{name:'Бюро Парус'}).press('Enter')
        await frame.getByRole('heading',{name:'Бюро Парус'}).waitFor()
        await frame.getByRole('button',{name:'Назад к списку'}).press('Enter')
      }
      await page.locator('iframe').screenshot({path:`test-results/playground/${width}-${i}.png`})
    }
  }
  assert.deepEqual(errors,[])
} finally { await browser.close() }
