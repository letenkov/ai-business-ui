import { useState } from 'react'
import { Button, Feedback, Field, Input, Panel, Select } from '@letenkov/ai-business-ui'

export function HR() {
  const [team, setTeam] = useState(['Аналитика','Разработка'])
  const [person, choose] = useState(0)
  const [draft, change] = useState(team[0])
  const [result, report] = useState('')
  return <Panel title="Сотрудники">
    <Field label="Сотрудник">{props => <Select {...props} value={person} onChange={e => {
      const index = Number(e.target.value)
      choose(index); change(team[index]); report('')
    }}><option value="0">Мария А.</option><option value="1">Олег Н.</option></Select>}</Field>
    <form onSubmit={e => {
      e.preventDefault()
      if (!draft.trim()) { report('error'); e.currentTarget.querySelector('input')?.focus(); return }
      setTeam(team.map((value,i) => person===i ? draft.trim() : value))
      report('saved')
    }}>
      <Field label="Подразделение" description="Укажите название отдела" error={result==='error' ? 'Заполните поле' : undefined}>
        {props => <Input {...props} value={draft} onChange={e => {change(e.target.value); report('')}}/>}
      </Field>
      <Button type="submit">Сохранить</Button>
      {result==='saved' && <Feedback announce="status" tone="success">Изменения сохранены</Feedback>}
    </form>
  </Panel>
}
