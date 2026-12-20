import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createPortal } from 'react-dom'
import { Button, EmptyState, Feedback, Loading, Panel, Select } from '@letenkov/ai-business-ui'
import { scenarios } from './scenarios'
import '@letenkov/ai-business-ui/styles.css'
import '@letenkov/ai-business-ui/themes/emerald.css'
import '@letenkov/ai-business-ui/themes/indigo.css'
import '@letenkov/ai-business-ui/themes/slate.css'
import '@letenkov/ai-business-ui/themes/plum.css'
import './workspace.css'

function Playground() {
  const [theme, setTheme] = useState('emerald')
  const [index, setIndex] = useState(0)
  const [width, setWidth] = useState('100%')
  const [mode, setMode] = useState('ready')
  const [revision, reset] = useState(0)
  const [target, setTarget] = useState<HTMLElement | null>(null)
  const [title, Screen] = scenarios[index]
  const recover = () => setMode('ready')
  const srcDoc = '<!doctype html><html lang="ru"><meta charset="utf-8"><style>' +
    document.querySelector('style')!.textContent + '</style><body></body></html>'
  return <main className="abu-theme studio" data-theme={theme}>
    <header><strong>AI Business UI</strong><span>Playground</span></header>
    <div className="toolbar">
      <label>Сценарий<Select value={index} onChange={e => { setIndex(Number(e.target.value)); recover() }}>
        {scenarios.map(([name],i) => <option key={name} value={i}>{name}</option>)}
      </Select></label>
      <label>Палитра<Select value={theme} onChange={e => setTheme(e.target.value)}>
        {['emerald','indigo','slate','plum'].map(name => <option key={name}>{name}</option>)}
      </Select></label>
      <label>Экран<Select value={width} onChange={e => setWidth(e.target.value)}>
        <option value="100%">По ширине</option>
        {[360,768,1440].map(w => <option key={w} value={w+'px'}>{w} px</option>)}
      </Select></label>
      <label>Состояние<Select value={mode} onChange={e => setMode(e.target.value)}>
        <option value="ready">Данные</option><option value="loading">Загрузка</option>
        <option value="empty">Пусто</option><option value="error">Ошибка</option>
      </Select></label>
      <Button variant="secondary" onClick={() => {reset(v => v+1); recover(); setTheme('emerald'); setWidth('100%')}}>Сбросить</Button>
    </div>
    <div className="viewport">
      <iframe title={title} srcDoc={srcDoc} style={{width}}
        onLoad={e => setTarget(e.currentTarget.contentDocument!.body)} />
    </div>
    {target && createPortal(<div data-theme={theme} className="abu-theme demo">
      <div hidden={mode !== 'ready'}><Screen key={index + '-' + revision}/></div>
      {mode === 'loading' && <Panel><Loading label="Загрузка…"/></Panel>}
      {mode === 'empty' && <Panel><EmptyState title="Нет записей" action={<Button onClick={recover}>Вернуть данные</Button>}/></Panel>}
      {mode === 'error' && <Panel><Feedback tone="error" announce="alert">Не удалось загрузить список</Feedback>
        <Button onClick={recover}>Повторить</Button></Panel>}
    </div>,target)}
  </main>
}
createRoot(document.getElementById('root')!).render(<Playground/>)
