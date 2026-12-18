import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { LoadingContext } from './LoadingContext'

/**
 * Estado global de "navegación en curso". Usa un contador para soportar
 * varias cargas concurrentes: el indicador solo desaparece cuando terminan todas.
 */
export function LoadingProvider({ children }: { readonly children: ReactNode }) {
  const [pendingCount, setPendingCount] = useState(0)

  const startLoading = useCallback(() => {
    setPendingCount((count) => count + 1)
    let finished = false
    return () => {
      if (finished) return
      finished = true
      setPendingCount((count) => count - 1)
    }
  }, [])

  const value = useMemo(
    () => ({ isLoading: pendingCount > 0, startLoading }),
    [pendingCount, startLoading],
  )

  return <LoadingContext value={value}>{children}</LoadingContext>
}
