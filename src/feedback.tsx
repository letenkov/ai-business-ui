import type { ReactNode } from 'react'

export type Tone = 'neutral' | 'success' | 'warning' | 'error' | 'info'
export type FeedbackProps = {
  tone: Tone
  announce: 'alert' | 'status' | 'off'
  children: ReactNode
}

export function Feedback({ tone, announce, children }: FeedbackProps) {
  return (
    <div className={'abu-feedback abu-feedback--' + tone} role={announce === 'off' ? undefined : announce}>
      {children}
    </div>
  )
}

export type LoadingProps = { label: string }

export function Loading({ label }: LoadingProps) {
  return <div className="abu-loading" role="status">{label}</div>
}

export type EmptyStateProps = { title: string; description?: string; icon?: ReactNode; action?: ReactNode }

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <div className="abu-empty">
      {icon != null && <span className="abu-empty-icon" aria-hidden="true">{icon}</span>}
      <h3 className="abu-empty-title">{title}</h3>
      {description && <p className="abu-empty-description">{description}</p>}
      {action}
    </div>
  )
}
