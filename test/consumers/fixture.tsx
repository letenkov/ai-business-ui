import { useState } from 'react'
import { AppShell, Brand, Button, EmptyState, Feedback, Field, Input, Loading, MetricCard, MetricGrid, StatusBadge, TableRegion, PageHeader, Panel, Select, Textarea } from '@letenkov/ai-business-ui'
import '@letenkov/ai-business-ui/styles.css'
import '@letenkov/ai-business-ui/themes/revenue.css'
import '@letenkov/ai-business-ui/themes/decision-indigo.css'

import '@letenkov/ai-business-ui/themes/decision-slate.css'
import '@letenkov/ai-business-ui/themes/decision-plum.css'

import '@letenkov/ai-business-ui/themes/emerald.css'
import '@letenkov/ai-business-ui/themes/indigo.css'
import '@letenkov/ai-business-ui/themes/slate.css'
import '@letenkov/ai-business-ui/themes/plum.css'

const builtins = ['emerald', 'indigo', 'slate', 'plum', 'revenue', 'decision-indigo', 'decision-slate', 'decision-plum'] as const
const items = [{ id: 'first', label: 'Обзор' }, { id: 'second', label: 'Список' }] as const

export function PackageSmoke({ initial, external }: { initial: typeof builtins[number], external?: string }) {
  const themes: readonly string[] = external ? [...builtins, external] : builtins
  const [theme, setTheme] = useState<typeof themes[number]>(initial)
  const [page, setPage] = useState<typeof items[number]['id']>('first')
  return (
    <div className="abu-theme" data-theme={theme}>
      <AppShell brand={<Brand name="Демо" />} navigation={items} activeId={page} onNavigate={setPage}>
        <PageHeader title={page} subtitle="Демо" />
        <MetricGrid>
          <MetricCard label="Тест" value={0} variant="emphasis" />
          <MetricCard label="Пример" value="12" variant="warning" icon="!" />
        </MetricGrid>
        <Panel title="Тест пакета">
          <TableRegion label="Примеры">
            <table><caption>Тест</caption><thead><tr><th scope="col">Статус</th></tr></thead>
              <tbody><tr><td><StatusBadge tone="warning" text="Проверка" /></td></tr></tbody>
            </table>
          </TableRegion>
          <Field label="Заметка" description="Текст" error={page === 'second' ? 'Проверьте текст' : undefined}>
            {props => <Input {...props} name="note" />}
          </Field>
          <Field label="Тип">{props => <Select {...props}><option>Демо</option></Select>}</Field>
          <Field label="Пример">{props => <Textarea {...props} mono />}</Field>
          {page === 'first' ? <Loading label="Загрузка…" /> : <EmptyState title="Нет записей" />}
          <Feedback tone="info" announce="off">Синтетический пример</Feedback>
          <Button onClick={() => setTheme(themes[(themes.indexOf(theme) + 1) % themes.length]!)}>
            Сменить тему
          </Button>
        </Panel>
      </AppShell>
    </div>
  )
}
