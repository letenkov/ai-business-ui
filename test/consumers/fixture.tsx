import { useState } from 'react'
import { AppShell, Brand, Button, EmptyState, Feedback, Field, Input, Loading, PageHeader, Panel, Select, Textarea } from '@letenkov/ai-business-ui'
import '@letenkov/ai-business-ui/styles.css'
import '@letenkov/ai-business-ui/themes/revenue.css'
import '@letenkov/ai-business-ui/themes/decision-indigo.css'

const items = [{ id: 'first', label: 'Обзор' }, { id: 'second', label: 'Список' }] as const

export function PackageSmoke({ initial }: { initial: 'revenue' | 'decision-indigo' }) {
  const [theme, setTheme] = useState(initial)
  const [page, setPage] = useState<typeof items[number]['id']>('first')
  return (
    <div className="abu-theme" data-theme={theme}>
      <AppShell brand={<Brand name="Демо" />} navigation={items} activeId={page} onNavigate={setPage}>
        <PageHeader title={page} subtitle="Демо" />
        <Panel title="Тест пакета">
          <Field label="Заметка" description="Текст" error={page === 'second' ? 'Проверьте текст' : undefined}>
            {props => <Input {...props} name="note" />}
          </Field>
          <Field label="Тип">{props => <Select {...props}><option>Демо</option></Select>}</Field>
          <Field label="Пример">{props => <Textarea {...props} mono />}</Field>
          {page === 'first' ? <Loading label="Загрузка…" /> : <EmptyState title="Нет записей" />}
          <Feedback tone="info" announce="off">Синтетический пример</Feedback>
          <Button onClick={() => setTheme(theme === 'revenue' ? 'decision-indigo' : 'revenue')}>
            Сменить тему
          </Button>
        </Panel>
      </AppShell>
    </div>
  )
}
