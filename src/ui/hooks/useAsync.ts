import { useEffect, useState } from 'react'

export type AsyncState<T> =
  | { readonly status: 'loading' }
  | { readonly status: 'success'; readonly data: T }
  | { readonly status: 'error'; readonly error: Error }

const LOADING: AsyncState<never> = { status: 'loading' }

const toError = (error: unknown): Error =>
  error instanceof Error ? error : new Error(String(error))

/**
 * Ejecuta `load` y expone su estado como unión discriminada.
 * `load` debe ser estable (useCallback): cuando cambia se vuelve a cargar.
 * El resultado se asocia a la función que lo produjo, de modo que nunca se
 * muestran datos de una petición anterior (p. ej. al cambiar de podcast) y
 * se descartan respuestas que llegan tarde (race conditions).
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
        // El enunciado pide mostrar los errores únicamente en consola (mensaje + traza).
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
