import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'

export type FieldControlProps = {
  id: string
  'aria-describedby'?: string
  'aria-invalid'?: boolean
}

export type FieldProps = {
  id?: string
  label: string
  description?: string
  error?: string
  'aria-describedby'?: string
  children: (props: FieldControlProps) => ReactNode
}

export function Field({ id, label, description, error, children, 'aria-describedby': external }: FieldProps) {
  const generated = useId()
  const control = id ?? generated
  const hintId = description ? control + '-hint' : undefined
  const errorId = error ? control + '-error' : undefined
  const describedBy = [external, hintId, errorId].filter(Boolean).join(' ')
  return (
    <div className="abu-field">
      <label className="abu-label" htmlFor={control}>{label}</label>
      {children({
        id: control,
        'aria-describedby': describedBy || undefined,
        'aria-invalid': error ? true : undefined,
      })}
      {description && <span className="abu-hint" id={hintId}>{description}</span>}
      {error && <span className="abu-error" id={errorId}>{error}</span>}
    </div>
  )
}

export type InputProps = ComponentPropsWithRef<'input'>
export type SelectProps = ComponentPropsWithRef<'select'>
export type TextareaProps = ComponentPropsWithRef<'textarea'> & { mono?: boolean }

function classes(base: string, extra?: string) {
  return extra ? base + ' ' + extra : base
}

export function Input({ className, ...props }: InputProps) {
  return <input {...props} className={classes('abu-control abu-input', className)} />
}

export function Select({ className, ...props }: SelectProps) {
  return <select {...props} className={classes('abu-control abu-select', className)} />
}

export function Textarea({ className, mono = false, ...props }: TextareaProps) {
  return <textarea {...props} className={classes(mono ? 'abu-control abu-textarea abu-mono' : 'abu-control abu-textarea', className)} />
}
