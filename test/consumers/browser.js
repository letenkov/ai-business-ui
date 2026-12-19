// Run only in the synthetic page assembled from the minified production outputs.
const get = selector => document.querySelector(selector)
const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
const check = (condition, label) => { if (!condition) throw Error(label) }
async function verify() {
  for (let i = 0; i < 120 && !get('.abu-button'); i++) await frame()
  const button = get('.abu-button')
  check(button, 'mount')
  const note = get('input[name=note]')
  const panel = get('.abu-panel')
  check(panel.getAttribute('aria-labelledby') === get('.abu-panel-title').id, 'useId')
  check(getComputedStyle(panel).borderRadius === '16px', 'panel CSS')
  check(getComputedStyle(button).minHeight === '44px', 'button CSS')
  const theme = get('.abu-theme')
  const color = () => getComputedStyle(button).backgroundColor
  check(theme.dataset.theme === initial && color() === colors[initial], 'initial theme')
  check(note.labels[0].textContent === 'Заметка' && note.ariaDescribedByElements.length === 1, 'label')
  check(getComputedStyle(note).minHeight === '44px' && getComputedStyle(get('select')).minHeight === '44px', 'controls')
  check(getComputedStyle(get('textarea')).fontFamily.includes('monospace'), 'mono')
  check(get('[role=status]') && get('.abu-brand') && get('.abu-feedback'), 'slots')
  const grid = get('.abu-metrics')
  const region = get('[role=region]')
  check(getComputedStyle(grid).display === 'grid' && get('dd').textContent === '0', 'metrics')
  check(getComputedStyle(region).overflowX === 'auto' && region.tabIndex === 0, 'table region')
  const badge = get('td .abu-badge')
  const statusColor = getComputedStyle(badge).backgroundColor
  check(badge.textContent === 'Проверка' && getComputedStyle(badge).borderRadius === '20px', 'status')
  const metricColor = getComputedStyle(get('.abu-metric--emphasis')).backgroundColor
  note.value = 'черновик'
  get('nav button:last-child').click()
  await frame()
  check(get('h1').textContent === 'second' && get('nav button:last-child').ariaCurrent === 'page', 'navigation')
  check(note.getAttribute('aria-invalid') === 'true' && note.ariaDescribedByElements.length === 2, 'field error')
  check(get('.abu-empty') && !get('[role=status]'), 'empty')
  const visited = new Set()
  for (const _ of Object.keys(colors)) {
    button.click()
    await frame()
    const current = theme.dataset.theme
    check(color() === colors[current], 'theme change ' + current)
    visited.add(current)
    check(get('input[name=note]') === note && note.value === 'черновик', 'input identity')
    check(getComputedStyle(badge).backgroundColor === statusColor, 'stable status')
    if (current !== initial) {
      check(getComputedStyle(get('.abu-metric--emphasis')).backgroundColor !== metricColor, 'metric theme')
    }
  }
  check(visited.size === Object.keys(colors).length && theme.dataset.theme === initial, 'theme cycle')
  return 'PASS'
}
verify().then(result => parent.report(initial, result), e => parent.report(initial, 'FAIL ' + e.message))
