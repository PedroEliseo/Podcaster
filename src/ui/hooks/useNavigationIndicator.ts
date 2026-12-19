import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useLoading } from '../providers/LoadingContext'

export const NAVIGATION_INDICATOR_MS = 300

/**
 * Shows the header indicator on every client-side navigation, even when the new view needs no
 * data. The minimum duration keeps instant navigations visible instead of a one-frame flash.
 */
export const useNavigationIndicator = (): void => {
  const { pathname } = useLocation()
  const { startLoading } = useLoading()
  const previousPathname = useRef(pathname)

  useEffect(() => {
    if (previousPathname.current === pathname) return undefined
    previousPathname.current = pathname

    const stopLoading = startLoading()
    const timeoutId = window.setTimeout(stopLoading, NAVIGATION_INDICATOR_MS)
    return () => {
      window.clearTimeout(timeoutId)
      stopLoading()
    }
  }, [pathname, startLoading])
}
