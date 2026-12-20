import type { ReactNode } from 'react'
import { Navigation, type NavigationProps } from '../components/navigation.js'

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

export type MetricGridProps = { children: ReactNode }

export function MetricGrid({ children }: MetricGridProps) {
  return <div className="abu-metrics">{children}</div>
}
