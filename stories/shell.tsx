import { MetricsExample, TableExample } from './data'
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AppShell, Brand, Button, EmptyState, Feedback, Field, Input, Loading, PageHeader, Panel, Select, Textarea } from '@letenkov/ai-business-ui'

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
  const [mode, setMode] = useState('edit')
  const busy = mode === 'loading'
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const { brand, items, role } = examples[example]
  const navigation = items.map((label, i) => ({
    id: String(i), label,
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={glyphs[i]} /></svg>,
  }))

  return (
    <div className="abu-theme" data-theme={theme}>
      <AppShell
        brand={<Brand name={brand} icon={navigation[0].icon} />}
        account={<span><small>ДЕМО</small>{role}</span>}
        navigation={navigation}
        activeId={index}
        onNavigate={setIndex}
      >
        <PageHeader title={items[Number(index)]} subtitle="КАТАЛОГ КОМПОНЕНТОВ · UI-03c" />
        {example === 'analyst' && index === '0' && <MetricsExample />}
        <Panel title="Оболочка и навигация">
          <div className="demo-fields">
            <Field label="Меню">{props =>
              <Select {...props} value={example} onChange={event => {
                const value = event.target.value as keyof typeof examples
                setExample(value)
                setTheme(value === 'decision' ? 'decision-indigo' : 'revenue')
                setIndex('0')
              }}>
                <option value="admin">Импорт · 1 раздел</option>
                <option value="analyst">Сводка · 2 раздела</option>
                <option value="decision">Реестр · 5 разделов</option>
              </Select>}
            </Field>
            <Field label="Тема">{props =>
              <Select {...props} value={theme} onChange={event => setTheme(event.target.value)}>
                {Object.entries(themes).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </Select>}
            </Field>
            <Field label="Состояние">{props =>
              <Select {...props} value={mode} onChange={event => setMode(event.target.value)}>
                <option value="edit">Редактирование</option>
                <option value="loading">Загрузка</option>
                <option value="empty">Пустой список</option>
                <option value="error">Ошибка</option>
                <option value="warning">Предупреждение</option>
              </Select>}
            </Field>
          </div>
        </Panel>
        <TableExample />
        <Panel title="Тестовая заметка">
          {mode === 'empty' && <EmptyState title="Заметок нет" description="Создайте первую заметку."
            icon={navigation[0].icon} action={<Button onClick={() => setMode('edit')}>Создать</Button>} />}
          {busy && <Loading label="Загрузка заметки…" />}
          {mode === 'error' && <Feedback tone="error" announce="alert">Ошибка загрузки. Повторите попытку.</Feedback>}
          {mode === 'warning' && <Feedback tone="warning" announce="status">Внимание! Введённые данные исчезнут при перезагрузке.</Feedback>}
          <div hidden={mode === 'empty'}>
            <form noValidate onSubmit={event => {
              event.preventDefault()
              const input = event.currentTarget.elements.namedItem('note') as HTMLInputElement
              const valid = Boolean(input.value.trim())
              setError(valid ? '' : 'Введите название заметки.')
              setSaved(valid)
              if (!valid) input.focus()
            }} onReset={() => { setSaved(false); setError('') }} onChange={() => setSaved(false)}>
              <Field label="Название" description="Обязательное поле" error={error}>{props =>
                <Input {...props} name="note" required defaultValue="Сравнить темы" disabled={busy} onChange={() => setError('')} />}
              </Field>
              <div className="demo-fields">
                <Field label="Дата">{props => <Input {...props} type="date" name="date" disabled={busy} />}</Field>
                <Field label="Месяц">{props => <Input {...props} type="month" name="month" disabled={busy} />}</Field>
                <Field label="Файл">{props => <Input {...props} type="file" name="file" disabled={busy} />}</Field>
              </div>
              <Field label="Описание">{props => <Textarea {...props} name="body" rows={3} disabled={busy} />}</Field>
              <div className="demo-row">
                <Button type="submit" busy={busy}>Сохранить</Button>
                <Button variant="secondary" type="reset" disabled={busy}>Сбросить</Button>
                <Button disabled>Недоступно</Button>
              </div>
              {saved && mode === 'edit'
                ? <Feedback tone="success" announce="status">Форма проверена локально.</Feedback>
                : <Feedback tone="info" announce="off">Синтетический пример. Данные и файлы не отправляются в сеть.</Feedback>}
            </form>
          </div>
        </Panel>
      </AppShell>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<Story />)
