import { useRef, useState } from 'react'
import { Button, EmptyState, Field, Input, Panel, StatusBadge } from '@letenkov/ai-business-ui'

const clients = ['Студия Север','Бюро Парус','Группа Вектор']

export function CRM() {
  const [query, search] = useState('')
  const [selected, select] = useState('')
  const last = useRef<HTMLButtonElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const matches = clients.filter(name => name.toLowerCase().includes(query.trim().toLowerCase()))
  return <Panel title="Клиенты" actions={<Button variant="secondary" onClick={() => { search(''); select('') }}>Очистить</Button>}>
    <Field label="Название клиента">{props => <Input {...props} value={query} onChange={e => {search(e.target.value);select('')}}/>}</Field>
    {!matches.length && <EmptyState title="Совпадений нет"/>}
    {matches.map(name => <div key={name} className="row">
      <Button variant="secondary" onClick={e => {
        last.current=e.currentTarget
        select(name)
        requestAnimationFrame(() => heading.current?.focus())
      }}>{name}</Button><StatusBadge tone="success" text="Активен"/>
    </div>)}
    {selected && <section><h2 ref={heading} tabIndex={-1}>{selected}</h2><p>Контакт · Анна К.</p>
      <Button onClick={() => {select(''); last.current?.focus()}}>Назад к списку</Button></section>}
  </Panel>
}
