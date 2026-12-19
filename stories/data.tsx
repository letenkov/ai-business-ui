import { useState } from 'react'
import { Button, MetricCard, MetricGrid, Panel, StatusBadge, TableRegion } from '@letenkov/ai-business-ui'

const metrics = [
  ['На проверке', '117 500,00 ₽', 'emphasis', 'M7 21V3h6a5 5 0 0 1 0 10H4m0 4h10'],
  ['Подтверждено', '100 000,00 ₽', 'normal', 'M4 12l5 5L20 6'],
  ['Возвращено', '80 000,00 ₽', 'normal', 'M4 9h12a5 5 0 0 1 0 10H8M9 4L4 9l5 5'],
  ['Заблокировано', '2', 'warning', 'M12 3L2 21h20L12 3ZM12 10v4m0 3v.2'],
] as const

export function MetricsExample() {
  return (
    <MetricGrid>
      {metrics.map(([label, value, variant, path]) => (
        <MetricCard key={label} label={label} variant={variant} value={value}
          icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>} />
      ))}
    </MetricGrid>
  )
}

const rows = [
  ['D-01', 1, 'Продлить сопровождение', '01.08.2026', 'Черновик', 'neutral'],
  ['D-02', 2, 'Пересмотреть SLA', '12.09.2026', 'Утверждено', 'success'],
] as const

export function TableExample() {
  const [selected, setSelected] = useState('')
  return (
    <Panel title="Таблица и статусы">
      <TableRegion label="Реестр решений">
        <table className="demo-table">
          <caption>Пример реестра на синтетических данных</caption>
          <thead><tr>
            {['ID', 'Версия', 'Выбор', 'Проверка', 'Статус', 'Действие'].map(label =>
              <th key={label} scope="col">{label}</th>)}
          </tr></thead>
          <tbody>
            {rows.map(([id, version, choice, date, text, tone]) =>
              <tr key={id}>
                <th scope="row">{id}</th><td>{version}</td><td>{choice}</td><td>{date}</td>
                <td><StatusBadge text={text} tone={tone} /></td>
                <td><Button variant="secondary" aria-label={'Выбрать ' + id}
                  aria-pressed={selected === id} onClick={() => setSelected(id)}>
                  {selected === id ? 'Выбрано' : 'Выбрать'}
                </Button></td>
              </tr>)}
          </tbody>
        </table>
      </TableRegion>
      <output>{selected ? 'Выбрано решение ' + selected : 'Выберите решение в таблице.'}</output>
      <div className="demo-row">
        <StatusBadge text="На проверке" tone="warning" />
        <StatusBadge text="Отклонено" tone="error" />
        <StatusBadge text="Обновлено" tone="info" />
      </div>
    </Panel>
  )
}
