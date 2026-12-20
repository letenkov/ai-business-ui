import { useId, type ReactNode } from 'react'

export type NavItem<K extends string> = { id: K; label: string; icon?: ReactNode }

export type NavigationProps<K extends string> = {
  navigation: readonly NavItem<K>[]
  activeId: NoInfer<K>
  onNavigate: (id: K) => void
  navigationLabel?: string
}

export function Navigation<K extends string>({
  navigation, activeId, onNavigate, navigationLabel = 'Основная навигация',
}: NavigationProps<K>) {
  return (
    <nav className="abu-navigation" aria-label={navigationLabel}>
      {navigation.map(({ id, label, icon }) => (
        <button
          key={id}
          type="button"
          className="abu-nav-item"
          aria-current={id === activeId ? 'page' : undefined}
          onClick={() => onNavigate(id)}
        >
          {icon != null && <span className="abu-nav-icon" aria-hidden="true">{icon}</span>}
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}

export type PanelProps = { title?: string; actions?: ReactNode; children: ReactNode }

export function Panel({ title, actions, children }: PanelProps) {
  const titleId = useId()
  return (
    <section className="abu-panel" aria-labelledby={title ? titleId : undefined}>
      {(title || actions != null) && (
        <div className="abu-panel-header">
          {title && <h2 className="abu-panel-title" id={titleId}>{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  )
}

export type BrandProps = { name: string; icon?: ReactNode }

export function Brand({ name, icon }: BrandProps) {
  return (
    <div className="abu-brand">
      {icon != null && <span className="abu-brand-icon" aria-hidden="true">{icon}</span>}
      <span>{name}</span>
    </div>
  )
}
