import { Field, Input } from '@letenkov/ai-business-ui'
import '@letenkov/ai-business-ui/styles.css'
import '@letenkov/ai-business-ui/themes/indigo.css'

export function AuthorFilter({ onFilter }: {
  onFilter: (author: string) => void
}) {
  return (
    <div className="abu-theme" data-theme="indigo">
      <Field label="Автор">
        {props => <Input {...props} name="author"
          onChange={event => onFilter(event.currentTarget.value)} />}
      </Field>
    </div>
  )
}
