import { useState } from 'react'
import { Button, Panel, StatusBadge } from '@letenkov/ai-business-ui'

export function Documents() {
  const [version, select] = useState(2)
  const [sent, submit] = useState(false)
  const locked = version === 1 || sent
  return <Panel title="Реестр документов">
    {[1,2].map(n => <Button key={n} variant="secondary" aria-pressed={version===n}
      onClick={() => select(n)}>Регламент · версия {n}</Button>)}
    <div role="status">Версия {version}
      <StatusBadge tone={locked ? 'neutral' : 'info'} text={version===1 ? 'Архив' : sent ? 'На согласовании' : 'Черновик'}/>
    </div>
    <Button disabled={locked} onClick={() => submit(true)}>Передать на согласование</Button>
  </Panel>
}
