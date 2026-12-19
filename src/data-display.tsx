import type { FocusEvent, ReactNode } from 'react'
import type { Tone } from './feedback.js'

export type MetricGridProps = { children: ReactNode }

export function MetricGrid({ children }: MetricGridProps) {
  return <div className="abu-metrics">{children}</div>
}

export type MetricCardProps = {
  label: string
  value: ReactNode
  icon?: ReactNode
  variant?: 'normal' | 'emphasis' | 'warning'
}

export function MetricCard({ label, value, icon, variant = 'normal' }: MetricCardProps) {
  return (
    <dl className={'abu-metric abu-metric--' + variant}>
      <dt className="abu-metric-label">
        {icon != null && <span className="abu-metric-icon" aria-hidden="true">{icon}</span>}
        <span>{label}</span>
      </dt>
      <dd className="abu-metric-value">{value}</dd>
    </dl>
  )
}

export type StatusBadgeProps = { text: string; tone: Tone }

export function StatusBadge({ text, tone }: StatusBadgeProps) {
  return <span className={'abu-badge abu-badge--' + tone}>{text}</span>
}

export type TableRegionProps = { label: string; children: ReactNode }

// Browsers can leave a partly visible control clipped after tabbing into a wide table.
// Move only this region horizontally, allowing space for the focus outline.
function revealControl({ currentTarget: region, target }: FocusEvent<HTMLDivElement>) {
  if (target === region || region.scrollWidth <= region.clientWidth) return
  const bounds = region.getBoundingClientRect()
  const item = target.getBoundingClientRect()
  const left = bounds.left + region.clientLeft + 6
  const right = left + region.clientWidth - 12
  if (item.left < left) region.scrollLeft += item.left - left
  else if (item.right > right) region.scrollLeft += item.right - right
}

export function TableRegion({ label, children }: TableRegionProps) {
  return (
    <div className="abu-table-region" role="region" aria-label={label} tabIndex={0} onFocus={revealControl}>
      {children}
    </div>
  )
}
