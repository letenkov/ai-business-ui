import { useState } from 'react'
import { Field, Input } from '@letenkov/ai-business-ui'
import '@letenkov/ai-business-ui/styles.css'
import '@letenkov/ai-business-ui/themes/emerald.css'

export function AuthorFilter({ authors }: { authors: string[] }) {
  const [query, setQuery] = useState('')
  const matches = authors.filter(a =>
    a.toLowerCase().includes(query.trim().toLowerCase()))
  return <div className="abu-theme" data-theme="emerald">
    <Field label="Автор">{control =>
      <Input {...control} value={query}
        onChange={e => setQuery(e.currentTarget.value)} />
    }</Field>
    <p role="status">{matches.join(', ') || 'Нет совпадений'}</p>
  </div>
}
