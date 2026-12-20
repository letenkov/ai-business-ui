import { useState } from 'react'
import { Button, EmptyState, Feedback, Field, Input, Panel } from '@letenkov/ai-business-ui'
import { search } from '../adapters/records'

export function Records() {
  const [query, change] = useState('')
  const [selected, select] = useState('')
  const [error, fail] = useState(false)
  const rows = search(query)
  return <Panel title="Записи" actions={<Button variant="secondary" onClick={() => fail(true)}>Проверить ошибку</Button>}>
    <Field label="Поиск">{props => <Input {...props} value={query} onChange={e => {change(e.target.value);select('')}}/>}</Field>
    {error ? <>
      <Feedback tone="error" announce="alert">Список недоступен</Feedback>
      <Button onClick={() => fail(false)}>Повторить</Button>
    </> : selected ? <>
      <h3>{selected}</h3><Button onClick={() => select('')}>Назад</Button>
    </> : rows.length ? rows.map(item => <Button key={item} onClick={() => select(item)}>{item}</Button>)
      : <EmptyState title="Нет совпадений" action={<Button onClick={() => change('')}>Сбросить</Button>}/>}
  </Panel>
}
