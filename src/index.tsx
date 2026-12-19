import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'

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

export type AppShellProps<K extends string> = NavigationProps<K> & {
  brand: ReactNode
  account?: ReactNode
  children: ReactNode
}

export function AppShell<K extends string>({ brand, account, children, ...navigation }: AppShellProps<K>) {
  return (
    <div className="abu-shell">
      <aside className="abu-sidebar">
        <div className="abu-brand-slot">{brand}</div>
        <Navigation {...navigation} />
        {account != null && <div className="abu-account">{account}</div>}
      </aside>
      <main className="abu-main">{children}</main>
    </div>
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

export * from './fields.js'
export * from './feedback.js'

export type BrandProps = { name: string; icon?: ReactNode }

export function Brand({ name, icon }: BrandProps) {
  return (
    <div className="abu-brand">
      {icon != null && <span className="abu-brand-icon" aria-hidden="true">{icon}</span>}
      <span>{name}</span>
    </div>
  )
}

export type PageHeaderProps = { title: string; subtitle?: ReactNode; actions?: ReactNode }

export function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <header className="abu-page-header">
      <div>
        {subtitle != null && <div className="abu-page-subtitle">{subtitle}</div>}
        <h1 className="abu-page-title">{title}</h1>
      </div>
      {actions != null && <div className="abu-page-actions">{actions}</div>}
    </header>
  )
}

export * from './data-display.js'
