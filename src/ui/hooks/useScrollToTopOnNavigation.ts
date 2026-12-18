import { useEffect } from 'react'
import { useLocation } from 'react-router'

export const useScrollToTopOnNavigation = (): void => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    // `pathname` is intentionally the trigger even though the effect does not read it.
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [pathname])
}
