import { useState } from 'react'
import { AppShell, Button, Panel } from '@letenkov/ai-business-ui'
import '@letenkov/ai-business-ui/styles.css'
import '@letenkov/ai-business-ui/themes/revenue.css'
import '@letenkov/ai-business-ui/themes/decision-indigo.css'

const items = [{ id: 'first', label: 'Обзор' }, { id: 'second', label: 'Список' }] as const

export function PackageSmoke({ initial }: { initial: 'revenue' | 'decision-indigo' }) {
  const [theme, setTheme] = useState(initial)
  const [page, setPage] = useState<typeof items[number]['id']>('first')
  return (
    <div className="abu-theme" data-theme={theme}>
      <AppShell brand="Демо" navigation={items} activeId={page} onNavigate={setPage}>
        <h1>{page}</h1>
        <Panel title="Тест пакета">
          <label>Заметка <input name="note" /></label>
          <Button onClick={() => setTheme(theme === 'revenue' ? 'decision-indigo' : 'revenue')}>
            Сменить тему
          </Button>
        </Panel>
      </AppShell>
    </div>
  )
}
