import type { ReactNode } from 'react'
import styles from './Badge.module.css'

interface BadgeProps {
  readonly children: ReactNode
  readonly label?: string
}

export function Badge({ children, label }: BadgeProps) {
  return (
    <span className={styles.badge} aria-label={label}>
      {children}
    </span>
  )
}
