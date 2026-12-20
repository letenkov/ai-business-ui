import type { ComponentPropsWithRef } from 'react'

export type ButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: 'primary' | 'secondary'
  busy?: boolean
  busyLabel?: string
}

export function Button({
  variant = 'primary', busy = false, busyLabel = 'Обработка…',
  type = 'button', disabled, children, className, ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={['abu-button', 'abu-button--' + variant, className].filter(Boolean).join(' ')}
      disabled={disabled || busy}
      aria-busy={busy || props['aria-busy']}
    >
      {children}
      {busy && <span>{busyLabel}</span>}
    </button>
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
