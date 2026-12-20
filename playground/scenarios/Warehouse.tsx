import { useState } from 'react'
import { Button, EmptyState, Field, Input, Panel, TableRegion } from '@letenkov/ai-business-ui'

const items = [
  {sku:'T-2026-1200-XL-INDUSTRIAL-00001742', north:21, south:0},
  {sku:'T-2026-0800-M-CLASSIC-00001615', north:5, south:12},
]
export function Warehouse() {
  const [query, search] = useState('')
  const [selection, select] = useState('')
  const rows = items.filter(item => item.sku.includes(query.trim().toUpperCase()))
  return <Panel title="Остатки">
    <Field label="Артикул">{props => <Input {...props} value={query} onChange={e => {search(e.target.value);select('')}}/>}</Field>
    {!rows.length ? <EmptyState title="Позиции не найдены"/> :
      <TableRegion label="Остатки по складам"><table className="wide">
        <thead><tr><th>Артикул</th><th>Север</th><th>Юг</th><th>Карточка</th></tr></thead>
        <tbody>{rows.map(({sku,north,south}) => <tr key={sku}><th scope="row">{sku}</th><td>{north}</td><td>{south}</td>
          <td><Button aria-label={'Открыть '+sku} onClick={() => select(sku)}>Открыть</Button></td></tr>)}</tbody>
      </table></TableRegion>}
    {selection && <div role="status">Выбрано · {selection}</div>}
  </Panel>
}
