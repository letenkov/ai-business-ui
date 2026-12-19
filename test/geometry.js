async function check(width) {
  const frame = document.createElement('iframe')
  frame.width = width
  frame.height = 900
  frame.title = String(width)
  frame.srcdoc = template
  await new Promise(resolve => {
    frame.onload = resolve
    document.body.append(frame)
  })
  const win = frame.contentWindow
  const doc = frame.contentDocument
  const find = selector => doc.querySelector(selector)
  const next = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  await next()
  await doc.fonts.ready
  for (const [name, count] of [['admin', 1], ['analyst', 2], ['decision', 5]]) {
    const menu = find('select')
    menu.value = name
    menu.dispatchEvent(new win.Event('change', {bubbles:true}))
    await next()
    const assert = (ok, message) => {
      if (!ok) throw Error([width, name, message].join(' · '))
    }
    const items = [...doc.querySelectorAll('nav button')]
    assert(items.length === count, 'число разделов')
    assert(doc.documentElement.scrollWidth === width, 'ширина ' + doc.documentElement.scrollWidth)
    assert(find('aside').offsetWidth === (width > 1000 ? 246 : width), 'панель навигации')
    assert(win.getComputedStyle(find('section')).paddingLeft === (width > 740 ? '26px' : '16px'), 'отступ')
    assert(win.getComputedStyle(find('main')).paddingTop === (width > 740 ? '36px' : '24px'), 'main')
    for (const el of doc.querySelectorAll('button')) {
      assert(el.offsetHeight >= 44 && el.scrollWidth <= el.clientWidth, el.textContent)
    }
    items.at(-1).click()
    await next()
    assert(find('h1').textContent === items.at(-1).textContent, 'переход')
  }
}

const widths = [360, 739, 740, 741, 768, 999, 1000, 1001, 1024, 1440]
Promise.allSettled(widths.map(check)).then(results => {
  const errors = results.filter(r => r.status === 'rejected').map(r => r.reason.message)
  document.querySelector('#result').textContent = errors.length
    ? 'FAIL · ' + errors.join(' / ')
    : 'PASS · 3 меню × ' + widths.join(', ') + ' px'
})
