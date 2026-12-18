import { useEffect } from 'react'

const APP_NAME = 'Podcaster'

export const useDocumentTitle = (title?: string): void => {
  useEffect(() => {
    document.title = title ? `${title} | ${APP_NAME}` : APP_NAME
  }, [title])
}
