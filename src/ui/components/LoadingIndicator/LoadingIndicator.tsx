import styles from './LoadingIndicator.module.css'

interface LoadingIndicatorProps {
  readonly visible: boolean
}

export function LoadingIndicator({ visible }: LoadingIndicatorProps) {
  return (
    <output aria-live="polite" className={styles.container}>
      {visible && (
        <>
          <span className={styles.dot} data-testid="loading-indicator" />
          <span className="visually-hidden">Loading…</span>
        </>
      )}
    </output>
  )
}
