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
    for (const control of doc.querySelectorAll('.abu-control')) {
      assert(control.offsetHeight >= 44 && control.getBoundingClientRect().right <= width, control.type)
      assert(control.labels.length === 1, 'подпись ' + control.type)
    }
    assert(win.getComputedStyle(find('h1')).fontSize === (width > 740 ? '32px' : '26px'), 'заголовок')
    const note = find('[name=note]')
    note.value = ''
    find('button[type=submit]').click()
    await next()
    assert(doc.activeElement === note && note.getAttribute('aria-invalid') === 'true', 'ошибка формы')
    assert(note.getAttribute('aria-describedby').split(' ').length === 2, 'подсказка и ошибка')
    find('button[type=reset]').click()
    await next()
    assert(!note.hasAttribute('aria-invalid') && note.value === 'Сравнить темы', 'сброс')
    const mode = doc.querySelectorAll('select')[2]
    for (const [value, selector] of [['loading','[role=status]'],['error','[role=alert]'],['warning','.abu-feedback--warning'],['empty','.abu-empty']]) {
      mode.value = value
      mode.dispatchEvent(new win.Event('change', {bubbles:true}))
      await next()
      assert(find(selector) && doc.documentElement.scrollWidth === width, value)
    }
    find('.abu-empty button').click()
    await next()
    assert(!find('.abu-empty') && note.offsetHeight > 0, 'выход из пустого состояния')
    items.at(-1).click()
    await next()
    assert(find('h1').textContent === items.at(-1).textContent, 'переход')
  }
}

const widths = [360, 739, 740, 741, 768, 999, 1000, 1001, 1024, 1440]
// Each invalid submit focuses its input. Concurrent frames would steal that focus.
async function runChecks() {
  const errors = []
  for (const width of widths) {
    try { await check(width) } catch (error) { errors.push(error.message) }
  }
  document.querySelector('#result').textContent = errors.length
    ? 'FAIL · ' + errors.join(' / ')
    : 'PASS · 3 меню × ' + widths.join(', ') + ' px'
}
runChecks()
