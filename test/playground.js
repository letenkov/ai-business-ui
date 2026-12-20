async function checkPlayground() {
  const wait = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  function check(condition, message) { if (!condition) throw Error(message) }
  for (let i=0; i<90 && !document.querySelector('iframe')?.contentDocument?.querySelector('.demo'); i++) await wait()
  const [scenario, palette, viewport, state] = document.querySelectorAll('select')
  const view = document.querySelector('iframe').contentDocument
  const get = selector => view.querySelector(selector)
  const click = async el => { el.focus(); el.click(); await wait() }
  async function set(el, value) {
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value').set.call(el, value)
    el.dispatchEvent(new el.ownerDocument.defaultView.Event(el.tagName==='SELECT' ? 'change' : 'input',{bubbles:true}))
    await wait()
  }
  for (const width of [360,768,1440]) {
    await set(viewport,width+'px')
    check(view.documentElement.clientWidth===width,'viewport '+width)
    for (let i=0;i<5;i++) {
      await set(scenario,i)
      check(get('h2') && view.documentElement.scrollWidth<=width,'overflow '+width+' scenario '+i)
      const input = get('input')
      const button = get('button')
      switch(i) {
        case 0:
          await set(input,'000')
          check(get('.abu-empty'),'empty')
          await set(input,'Север')
          await click(get('.row button'))
          check(view.activeElement.tagName==='H2','detail focus')
          await click(get('section section button'))
          check(view.activeElement===get('.row button'),'return focus')
          break
        case 1:
          await set(input,'')
          await click(button)
          check(input.getAttribute('aria-invalid')==='true' && input.ariaDescribedByElements.length===2,'required field')
          await set(input,'Продукт')
          await click(button)
          check(get('[role=status]'),'saved')
          break
        case 2:
          check(get('dd').textContent.startsWith('0'),'zero')
          await set(get('select'),1)
          check(get('dd').textContent.replace(/\D/g,'')==='123456789012','amount')
          break
        case 3: {
          const [old, latest, submit] = view.querySelectorAll('button')
          await click(old)
          check(submit.disabled,'archive')
          await click(latest)
          await click(submit)
          check(submit.disabled && get('.abu-badge').textContent==='На согласовании','submit')
          break
        }
        case 4:
          await set(input,'1742')
          await click(get('td button'))
          check(get('[role=status]').textContent.includes('1742'),'sku')
          check(width!==360 || get('[role=region]').scrollLeft>0,'scroll')
      }
      const text = view.body.innerText
      await set(palette, i%2 ? 'slate':'plum')
      check(get('.demo').dataset.theme===palette.value && text===view.body.innerText,'theme state '+i)
      check(!input || input===get('input'),'remounted')
      check(view.documentElement.scrollWidth<=width,'result overflow '+i)
    }
  }
  for (const [mode, selector] of [['error','[role=alert]'],['empty','.abu-empty'],['loading','.abu-loading']]) {
    await set(state,mode)
    check(get(selector),mode)
  }
  await click(document.querySelector('button'))
  check(state.value==='ready' && !get('input').value,'reset')
}
checkPlayground().then(() => document.getElementById('result').textContent='PASS 5 × 3',
  error => document.getElementById('result').textContent='FAIL '+error.message+' '+error.stack.slice(0,200))
