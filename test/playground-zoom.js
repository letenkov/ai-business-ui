async function checkZoom() {
  const wait = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  const report = document.querySelector('#zoom-result')
  const frame = document.querySelector('iframe')
  const doc = frame.contentDocument
  const [scenario, palette, viewport] = document.querySelectorAll('select')
  const set = async (control, value) => {
    control.value = value
    control.dispatchEvent(new Event('change',{bubbles:true}))
    await wait()
  }
  const snapshots = []
  const checks = []
  for (const width of [360,768,1440]) {
    await set(viewport,width+'px')
    for (const zoom of [1,2]) {
      frame.style.width = width*zoom+'px'
      doc.body.style.zoom = zoom
      await wait()
      for (let i=0;i<5;i++) {
        await set(scenario,i)
        await set(palette,palette.options[i%4].value)
        const panel = doc.querySelector('.abu-panel')
        const key = [width,zoom,scenario.options[i].text].join('/')
        const actual = panel.getBoundingClientRect().width / zoom
        if (Math.abs(actual-(width-16))>1 || doc.documentElement.scrollWidth>width*zoom) throw Error(key+' overflow: '+actual)
        for (const control of panel.querySelectorAll('button,input,select')) {
          if (control.clientWidth < control.scrollWidth-1) throw Error(key+' clipped '+control.outerHTML.slice(0,100))
        }
        checks.push(key)
        if (zoom===1) snapshots.push({width,html:doc.body.innerHTML})
      }
    }
  }
  report.textContent = 'PASS '+checks.length+' · 100% / 200%'
  document.querySelector('main').remove()
  for (const {width,html} of snapshots) {
    const box=document.createElement('div')
    const thumb=document.createElement('iframe')
    const scale=Math.min(1,(innerWidth-32)/5/width)
    thumb.width=width
    thumb.height=width===360 ? 540:470
    thumb.title='Preview '+width
    thumb.style.cssText='border:0;transform-origin:top left;transform:scale('+scale+')'
    box.style.cssText='overflow:hidden; width:'+width*scale+'px; height:'+Number(thumb.height)*scale+'px'
    thumb.srcdoc='<!doctype html><html lang="ru"><style>'+document.querySelector('style').textContent+'</style><body>'+html+'</body></html>'
    box.append(thumb)
    document.querySelector('#previews').append(box)
  }
}
window.addEventListener('load',async () => {
  for (let i=0;i<100 && !document.querySelector('iframe')?.contentDocument?.querySelector('.demo');i++) {
    await new Promise(resolve=>requestAnimationFrame(resolve))
  }
  checkZoom().catch(e=>document.querySelector('#zoom-result').textContent='FAIL '+e.message)
})
