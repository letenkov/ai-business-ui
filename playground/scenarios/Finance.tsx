import { useState } from 'react'
import { Field, MetricCard, MetricGrid, Panel, Select, TableRegion } from '@letenkov/ai-business-ui'

const amounts = [0,1234567890.12]
const money = new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB'})
export function Finance() {
  const [period, choose] = useState(0)
  const amount = money.format(amounts[period])
  return <Panel title="Операции">
    <Field label="Период">{props => <Select {...props} value={period} onChange={e => choose(Number(e.target.value))}>
      <option value="0">Ноябрь</option><option value="1">Декабрь</option>
    </Select>}</Field>
    <MetricGrid><MetricCard label="Поступления" value={amount} variant="emphasis"/><MetricCard label="Расходы" value={money.format(0)}/></MetricGrid>
    <TableRegion label="Операции за период"><table><thead><tr><th>Операция</th><th>Сумма</th></tr></thead>
      <tbody><tr><td>Поступление</td><td>{amount}</td></tr><tr><td>Списание</td><td>{money.format(0)}</td></tr></tbody>
    </table></TableRegion>
  </Panel>
}
