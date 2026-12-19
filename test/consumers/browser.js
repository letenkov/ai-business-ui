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
  note.value = 'черновик'
  get('nav button:last-child').click()
  await frame()
  check(get('h1').textContent === 'second' && get('nav button:last-child').ariaCurrent === 'page', 'navigation')
  button.click()
  await frame()
  const other = initial === 'revenue' ? 'decision-indigo' : 'revenue'
  check(theme.dataset.theme === other && color() === colors[other], 'theme change')
  check(get('input[name=note]') === note && note.value === 'черновик', 'input identity')
  return 'PASS'
}
verify().then(result => parent.report(initial, result), e => parent.report(initial, 'FAIL ' + e.message))
