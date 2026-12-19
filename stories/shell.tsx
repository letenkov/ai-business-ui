import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AppShell, Button, Panel } from '@letenkov/ai-business-ui'

const examples = {
  analyst: { brand: 'Revenue Recovery', role: 'Аналитик', items: ['Сводка', 'Сверка'] },
  admin: { brand: 'Revenue Recovery', role: 'Администратор', items: ['Импорт'] },
  decision: { brand: 'Память решений', role: 'Редактор', items: ['Реестр', 'Календарь', 'Уроки', 'Новый черновик', 'Похожие'] },
}
const themes = { revenue: 'Revenue', 'decision-indigo': 'Indigo', 'decision-slate': 'Slate Blue', 'decision-plum': 'Plum' }
const glyphs = [
  'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  'M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4',
  'M4 4h16v16H4z M8 9h8 M8 14h6',
  'M12 4v16 M4 12h16',
  'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
]

function Story() {
  const [example, setExample] = useState<keyof typeof examples>('analyst')
  const [theme, setTheme] = useState('revenue')
  const [index, setIndex] = useState('0')
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  const { brand, items, role } = examples[example]
  const navigation = items.map((label, i) => ({
    id: String(i), label,
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={glyphs[i]} /></svg>,
  }))

  return (
    <div className="abu-theme" data-theme={theme}>
      <AppShell
        brand={<strong className="demo-logo">{brand}</strong>}
        account={<span><small>ДЕМО</small>{role}</span>}
        navigation={navigation}
        activeId={index}
        onNavigate={setIndex}
      >
        <small>КАТАЛОГ КОМПОНЕНТОВ · UI-03a</small>
        <h1>{items[Number(index)]}</h1>
        <Panel title="Оболочка и навигация">
          <div className="demo-row">
            <label>Меню
              <select value={example} onChange={event => {
                const value = event.target.value as keyof typeof examples
                setExample(value)
                setTheme(value === 'decision' ? 'decision-indigo' : 'revenue')
                setIndex('0')
              }}>
                <option value="admin">Импорт · 1 раздел</option>
                <option value="analyst">Сводка · 2 раздела</option>
                <option value="decision">Реестр · 5 разделов</option>
              </select>
            </label>
            <label>Тема
              <select value={theme} onChange={event => setTheme(event.target.value)}>
                {Object.entries(themes).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
            </label>
          </div>
        </Panel>
        <Panel title="Действия формы" actions={<label><input type="checkbox" checked={busy} onChange={event => setBusy(event.target.checked)} /> Занято</label>}>
          <form onSubmit={event => { event.preventDefault(); setSaved(true) }} onReset={() => setSaved(false)}>
            <label>Тестовая заметка
              <input name="note" defaultValue="Сравнить темы" onChange={() => setSaved(false)} />
            </label>
            <div className="demo-row">
              <Button type="submit" busy={busy}>Сохранить</Button>
              <Button variant="secondary" type="reset">Сбросить</Button>
              <Button disabled>Недоступно</Button>
            </div>
            <output>{saved ? 'Форма отправлена локально.' : 'Синтетический пример. Данные не отправляются в сеть.'}</output>
          </form>
        </Panel>
      </AppShell>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<Story />)
