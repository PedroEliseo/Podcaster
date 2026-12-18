import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** En una SPA el scroll no se reinicia solo al cambiar de vista. */
export const useScrollToTopOnNavigation = (): void => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    // `pathname` es el disparador intencionado del efecto aunque no se lea dentro.
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [pathname])
}
