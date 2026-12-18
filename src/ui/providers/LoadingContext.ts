import { createContext, useContext, useEffect } from 'react'

export interface LoadingContextValue {
  readonly isLoading: boolean
  /** Registers an active load and returns the callback that ends it. */
  readonly startLoading: () => () => void
}

export const LoadingContext = createContext<LoadingContextValue | null>(null)

export const useLoading = (): LoadingContextValue => {
  const context = useContext(LoadingContext)
  if (!context) throw new Error('useLoading must be used within a LoadingProvider')
  return context
}

export const useTrackLoading = (active: boolean): void => {
  const { startLoading } = useLoading()

  useEffect(() => {
    if (!active) return undefined
    return startLoading()
  }, [active, startLoading])
}
