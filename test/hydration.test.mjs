import test from 'node:test'
import assert from 'node:assert/strict'
import { JSDOM } from 'jsdom'
import { createElement as h, act } from 'react'
import { renderToString } from 'react-dom/server'
import { Panel, Field, Input, Button } from '@letenkov/ai-business-ui'

test('SSR and hydration preserve label associations and pre-hydration text in both directions', async () => {
  const dom = new JSDOM('<div id="root"></div>')
  globalThis.window = dom.window
  globalThis.document = dom.window.document
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  const {hydrateRoot} = await import('react-dom/client')
  const container = document.getElementById('root')
  for (const dir of ['ltr','rtl']) {
    const label = dir==='ltr' ? 'Name' : 'الاسم'
    let clicks = 0
    const tree = h('div',{dir}, h(Panel,{title:label},
      h(Field,{label}, props => h(Input,props)),
      h(Button,{onClick:()=>clicks++},label)))
    const errors = []
    container.innerHTML = renderToString(tree)
    const input = container.querySelector('input')
    input.value = 'draft'
    let root
    await act(() => {
      root = hydrateRoot(container,tree,{onRecoverableError:e=>errors.push(e)})
    })
    assert.deepEqual(errors,[])
    assert.equal(input,container.querySelector('input'))
    assert.equal(input.value,'draft')
    assert.equal(input.labels[0].textContent,label)
    assert.equal(container.firstChild.dir,dir)
    await act(() => container.querySelector('button').click())
    assert.equal(clicks,1)
    await act(() => root.unmount())
  }
  dom.window.close()
})
