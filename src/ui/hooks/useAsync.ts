import { useEffect, useState } from 'react'

export type AsyncState<T> =
  | { readonly status: 'loading' }
  | { readonly status: 'success'; readonly data: T }
  | { readonly status: 'error'; readonly error: Error }

const LOADING: AsyncState<never> = { status: 'loading' }

const toError = (error: unknown): Error =>
  error instanceof Error ? error : new Error(String(error))

/**
 * `load` must be memoized: a new reference triggers a new request.
 * Results are tied to the `load` that produced them, so stale data from a
 * previous request is never shown and late responses are ignored.
 */
export const useAsync = <T>(load: () => Promise<T>): AsyncState<T> => {
  const [result, setResult] = useState<{
    readonly source: () => Promise<T>
    readonly state: AsyncState<T>
  } | null>(null)

  useEffect(() => {
    let active = true

    load().then(
      (data) => {
        if (active) setResult({ source: load, state: { status: 'success', data } })
      },
      (error: unknown) => {
        if (!active) return
        const normalized = toError(error)
        // The spec only requires errors to be logged to the console.
        console.error(normalized)
        setResult({ source: load, state: { status: 'error', error: normalized } })
      },
    )

    return () => {
      active = false
    }
  }, [load])

  return result?.source === load ? result.state : LOADING
}
