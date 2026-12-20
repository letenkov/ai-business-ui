import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { act, createElement as h, createRef } from 'react'
import { AppShell, Navigation, Button, Panel, MetricGrid, MetricCard, StatusBadge, TableRegion, Brand, PageHeader, Field, Input, Select, Textarea, Feedback, Loading, EmptyState } from '@letenkov/ai-business-ui'

const dom = new JSDOM('<div id="root"></div>')
globalThis.window = dom.window
globalThis.document = dom.window.document
globalThis.IS_REACT_ACT_ENVIRONMENT = true

// The test runner isolates this file in its own process. Also catch attempted
// requests when a component swallows the error.
const network = []
function blocked() {
  network.push('network access')
  throw Error('Unexpected network request in UI')
}
globalThis.fetch = window.fetch = blocked
for (const key of ['XMLHttpRequest','WebSocket','EventSource']) {
  globalThis[key] = window[key] = blocked
}
window.navigator.sendBeacon = blocked
test.afterEach(() => assert.deepEqual(network.splice(0), []))

const { createRoot } = await import('react-dom/client')
const root = createRoot(document.querySelector('#root'))
const render = element => act(() => root.render(element))
const find = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const items = Array.from({ length: 5 }, (_, i) => ({ id: String(i), label: 'Раздел ' + i, icon: '∗' }))

for (const n of [1, 2, 5]) {
  test('controlled navigation with ' + n + ' entries', async () => {
    const calls = []
    const menu = activeId => h(Navigation, {
      navigation: items.slice(0, n), activeId,
      onNavigate: id => calls.push(id), navigationLabel: 'Разделы',
    })
    await render(menu('0'))
    assert.equal(find('nav').getAttribute('aria-label'), 'Разделы')
    assert.equal(all('nav button').length, n)
    assert.equal(all('button[type=button] [aria-hidden=true]').length, n)
    const last = all('button').at(-1)
    last.focus()
    await act(() => last.click())
    assert.deepEqual(calls, [String(n - 1)])
    assert.equal(find('[aria-current]'), find('button'))
    await render(menu(calls[0]))
    assert.deepEqual(all('[aria-current=page]'), [last])
    assert.equal(document.activeElement, last)
  })
}

test('shell slots, named panels and uncontrolled input survive a theme change', async () => {
  const page = theme => h('div', {className:'abu-theme', 'data-theme':theme},
    h(AppShell, { navigation:items, activeId:'1', onNavigate:()=>{}, brand:'Марка', account:'Профиль' },
      h(Panel, {title:'Поля', actions:h(Button, null, 'Очистить')}, h('input')),
      h(Panel, {title:'Итоги'}, 'Сводка'),
      h(Panel, null, 'Без заголовка')))
  await render(page('revenue'))
  assert.equal(all('main').length, 1)
  assert.match(find('aside').textContent, /Марка.*Профиль/)
  assert.equal(find('main button').textContent, 'Очистить')
  for (const section of all('section:has(h2)')) {
    assert.equal(document.getElementById(section.getAttribute('aria-labelledby')), section.querySelector('h2'))
  }
  assert.equal(all('section[aria-labelledby]').length, 2)
  assert.equal(all('section:last-child > *').length, 0)
  find('input').value = 'черновик'
  find('input').focus()
  await render(page('decision-indigo'))
  assert.equal(find('input').value, 'черновик')
  assert.equal(document.activeElement, find('input'))
})

test('native ref, class, name, click and explicit submit', async () => {
  const ref = createRef()
  let clicks = 0, submits = 0
  await render(h('form', {onSubmit:e=>{e.preventDefault(); submits++}},
    h(Button, {ref, name:'action', className:'local', onClick:()=>clicks++, 'aria-label':'Открыть'}, '+'),
    h(Button, {type:'submit', variant:'secondary'}, 'Отправить')))
  assert.equal(ref.current, find('.local.abu-button'))
  assert.equal(ref.current.name, 'action')
  assert.equal(ref.current.getAttribute('aria-label'), 'Открыть')
  await act(() => ref.current.click())
  assert.equal(clicks, 1)
  assert.equal(submits, 0)
  await act(() => find('.abu-button--secondary').click())
  assert.equal(submits, 1)
})

test('busy, disabled and disabled fieldsets block interaction', async () => {
  let calls = 0
  const action = props => h(Button, {...props, onClick:()=>calls++}, 'Запуск')
  await render(h('form', null, action({busy:true, busyLabel:'Ожидание'}), action({disabled:true}),
    h('fieldset', {disabled:true}, action({}))))
  assert.match(find('[aria-busy=true]').textContent, /Ожидание/)
  assert.equal(all('button:disabled').length, 3)
  await act(() => all('button').forEach(button => button.click()))
  assert.equal(calls, 0)
})

test('CSS is scoped and all referenced variables exist for every theme', () => {
  const read = path => readFileSync(path, 'utf8')
  const css = read('dist/styles.css')
  const style = document.createElement('style')
  style.textContent = css
  document.head.append(style)
  function check(rules) {
    for (const rule of rules) {
      if (rule.selectorText) {
        for (const selector of rule.selectorText.split(',')) assert.match(selector.trim(), /^\.abu-/)
      } else check(rule.cssRules)
    }
  }
  assert.ok(style.sheet.cssRules.length > 10)
  check(style.sheet.cssRules)
  assert.doesNotMatch(css, /#[\da-f]{3,8}\b|@import|url\(/i)
  const vars = [...css.matchAll(/var\((--abu-[\w-]+)\)/g)]
  const tokens = JSON.parse(read('src/tokens.json'))
  for (const theme of Object.keys({...tokens.themes, ...tokens.aliases})) {
    const colors = read('dist/themes/' + theme + '.css')
    for (const [,name] of vars) assert.ok((css + colors).includes(name + ':'), theme + ' ' + name)
  }
})

test('brand hides decorative icon and page header renders one h1 and an action', async () => {
  await render(h('div', null, h(Brand, { name:'Демо', icon:h('svg') }),
    h(PageHeader, { title:'Реестр', subtitle:'Пример', actions:h(Button,null,'Создать') })))
  assert.ok(find('.abu-brand [aria-hidden=true] svg'))
  assert.equal(all('h1').length, 1)
  assert.equal(find('h1').textContent, 'Реестр')
  assert.equal(find('header button').textContent, 'Создать')
  assert.equal(find('.abu-page-subtitle').textContent, 'Пример')
})

test('Field merges descriptors, removes stale errors and keeps input identity', async () => {
  const page = error => h('div', null, h('span',{id:'external'},'Условия'),
    h(Field, {label:'Имя', description:'Подсказка', error, 'aria-describedby':'external'},
      props => h(Input, {...props, name:'name'})),
    h(Field, {label:'Дата'}, props => h(Input, {...props, type:'date'})))
  await render(page('Ошибка'))
  const input = find('input')
  const texts = () => input.getAttribute('aria-describedby').split(' ').map(id => document.getElementById(id).textContent)
  assert.deepEqual(texts(), ['Условия','Подсказка','Ошибка'])
  assert.notEqual(input.id, find('input[type=date]').id)
  assert.equal(input.labels[0].textContent, 'Имя')
  assert.equal(input.getAttribute('aria-invalid'), 'true')
  input.focus()
  await render(page(undefined))
  assert.equal(document.activeElement, input)
  assert.deepEqual(texts(), ['Условия','Подсказка'])
  assert.equal(input.hasAttribute('aria-invalid'), false)
  assert.equal(find('input[type=date]').hasAttribute('aria-describedby'), false)
})

for (const type of ['date', 'month', 'file']) {
  test('native input preserves ' + type + ' attributes and ref', async () => {
    const ref = createRef()
    await render(h(Field,{id:'control',label:'Поле'},props =>
      h(Input,{...props,ref,type,required:true,name:'field',className:'custom',disabled:true})))
    const input = ref.current
    assert.equal(input, find('#control.custom.abu-control'))
    assert.equal(input.type, type)
    assert.equal(input.name, 'field')
    assert.ok(input.required && input.disabled)
    if (type === 'file') assert.equal(input.files.length, 0)
  })
}

test('controlled select and mono textarea forward change, ref and form values', async () => {
  const changes = []
  const select = createRef(), text = createRef()
  const page = value => h('form', null,
    h(Select, {ref:select, name:'mode', value, onChange:e=>changes.push(e.target.value)},
      h('option',{value:'a'},'A'),h('option',{value:'b'},'B')),
    h(Textarea,{ref:text, name:'data', mono:true, rows:3, defaultValue:'{}'}))
  await render(page('a'))
  select.current.value = 'b'
  await act(() => select.current.dispatchEvent(new window.Event('change',{bubbles:true})))
  assert.deepEqual(changes, ['b'])
  await render(page('b'))
  assert.equal(text.current, find('textarea.abu-mono'))
  assert.equal(text.current.rows, 3)
  assert.deepEqual(Object.fromEntries(new window.FormData(find('form'))), {mode:'b',data:'{}'})
})

test('feedback announcement is explicit and independent of tone', async () => {
  for (const tone of ['neutral','info','warning','error','success']) {
    for (const announce of ['off','status','alert']) {
      await render(h(Feedback, {tone,announce}, 'Сообщение'))
      const message = find('.abu-feedback--' + tone)
      assert.equal(message.textContent, 'Сообщение')
      assert.equal(message.getAttribute('role'), announce === 'off' ? null : announce)
    }
  }
})

test('loading has a textual status and empty action is operable', async () => {
  let clicks = 0
  await render(h(Loading,{label:'Загрузка…'}))
  assert.equal(find('[role=status]').textContent,'Загрузка…')
  await render(h(EmptyState,{title:'Нет записей',description:'Измените запрос',icon:h('svg'),
    action:h(Button,{onClick:()=>clicks++},'Сбросить')}))
  assert.equal(find('[role=status]'),null)
  assert.ok(find('[aria-hidden=true] svg'))
  assert.equal(find('h3').textContent,'Нет записей')
  await act(()=>find('button').click())
  assert.equal(clicks,1)
})

test('a single metric keeps its default variant and zero value', async () => {
  await render(h(MetricGrid, null, h(MetricCard, {label:'Количество', value:0})))
  assert.equal(find('dt').textContent, 'Количество')
  assert.equal(find('dd').textContent, '0')
  assert.ok(find('dl.abu-metric--normal'))
  assert.equal(find('.abu-metric-icon'), null)
})

test('metric variants follow stable keys when two or four cards are reordered', async () => {
  const values = ['emphasis', 'warning', 'normal', 'normal']
  const grid = order => h(MetricGrid, null, order.map(i => h(MetricCard, {
    key:i, variant:values[i], label:'Значение ' + i, value:h('span', null, String(i)), icon:h('svg'),
  })))
  await render(grid([1,0]))
  const warning = find('.abu-metric--warning')
  assert.equal(warning, find('dl'))
  assert.ok(warning.querySelector('[aria-hidden=true] svg'))
  await render(grid([2,0,1,3]))
  assert.equal(warning, all('dl')[2])
  assert.equal(warning.querySelector('dd').textContent, '1')
  assert.equal(find('.abu-metric--emphasis'), all('dl')[1])
  assert.equal(all('.abu-metric--normal').length, 2)
  assert.doesNotMatch(readFileSync('dist/styles.css','utf8'), /\.abu-metric[^{}]*:(first|last|nth)-child/)
})

test('badges keep visible literal text without making each row a live region', async () => {
  for (const tone of ['warning','success','error','neutral','info']) {
    await render(h(StatusBadge, {text:'<проверка>', tone}))
    const badge = find('.abu-badge--' + tone)
    assert.equal(badge.textContent, '<проверка>')
    assert.equal(badge.childElementCount, 0)
    assert.equal(badge.matches('[role],[aria-live]'), false)
  }
})

test('named table region preserves native headers, focus, form fields and actions', async () => {
  let selected
  const table = h('table', null,
    h('caption', null, 'Записи'),
    h('thead', null, h('tr', null, ['ID','Имя','Выбор'].map(s=>h('th',{key:s,scope:'col'},s)))),
    h('tbody', null, h('tr', null, h('th',{scope:'row'},'01'),
      h('td', null, h(Input,{'aria-label':'Имя 01',defaultValue:'Демо'})),
      h('td', null, h(Button,{onClick:()=>{ selected = '01' }},'Выбрать 01')))))
  await render(h(TableRegion, {label:'Реестр'}, table))
  const region = find('[role=region][aria-label="Реестр"]')
  region.focus()
  assert.equal(document.activeElement, region)
  assert.equal(region.tabIndex, 0)
  assert.equal(find('table').caption.textContent, 'Записи')
  assert.equal(all('th[scope=col]').length, 3)
  assert.equal(find('th[scope=row]').textContent,'01')
  assert.equal(find('td input').value, 'Демо')
  await act(()=>find('td button').click())
  assert.equal(selected,'01')
})

test('table scrolls only far enough to reveal a partly hidden focused control', async () => {
  await render(h(TableRegion, {label:'Таблица'}, h(Button, null, 'Выбрать')))
  const region = find('[role=region]')
  const button = find('button')
  Object.defineProperties(region, {clientWidth:{value:300},scrollWidth:{value:800}})
  region.getBoundingClientRect = () => ({left:10, right:310})
  button.getBoundingClientRect = () => ({left:250, right:350})
  button.focus()
  assert.equal(region.scrollLeft, 46)
  region.focus()
  button.getBoundingClientRect = () => ({left:80, right:180})
  button.focus()
  assert.equal(region.scrollLeft, 46)
  region.focus()
  button.getBoundingClientRect = () => ({left:-20, right:80})
  button.focus()
  assert.equal(region.scrollLeft, 10)
})

test('default navigation and busy labels remain localizable without changing button semantics', async () => {
  const sample = (navigationLabel, busyLabel) => h('div', null,
    h(Navigation, { navigation:items, activeId:'0', onNavigate:()=>{}, navigationLabel }),
    h(Button, {busy:true, busyLabel}, 'Save'))
  await render(sample())
  assert.equal(find('nav').getAttribute('aria-label'), 'Основная навигация')
  const button = find('button[aria-busy=true]')
  assert.equal(button.type, 'button')
  assert.equal(button.disabled, true)
  assert.equal(button.textContent, 'SaveОбработка…')
  await render(sample('Sections', 'Working'))
  assert.equal(find('nav').getAttribute('aria-label'), 'Sections')
  assert.equal(button.textContent, 'SaveWorking')
})

test('consumer composes a link menu with Brand and Panel outside AppShell', () => {
  render(h('div', null, h(Brand, {name:'Workspace'}),
    h('nav', {'aria-label':'Sections'}, h('a', {href:'#list','aria-current':'page'}, 'List')),
    h('main', {id:'list'}, h(Panel, {title:'Records'}, 'No records'))))
  assert.equal(find('nav a').hash, '#list')
  assert.equal(find('main h2').textContent, 'Records')
  assert.equal(find('.abu-navigation'), null)
})
