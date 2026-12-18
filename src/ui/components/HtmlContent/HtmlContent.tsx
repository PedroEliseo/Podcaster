import { useMemo } from 'react'
import { containsHtml, sanitizeHtml } from '../../utils/sanitizeHtml'
import styles from './HtmlContent.module.css'

interface HtmlContentProps {
  readonly content: string
  readonly className?: string | undefined
}

/**
 * Algunas descripciones de iTunes traen HTML (se interpreta, saneado) y otras
 * texto plano con saltos de línea (se respetan con `white-space: pre-line`).
 */
export function HtmlContent({ content, className = '' }: HtmlContentProps) {
  const html = useMemo(() => (containsHtml(content) ? sanitizeHtml(content) : null), [content])

  if (html === null) {
    return <div className={`${styles.content} ${styles.plain} ${className}`}>{content}</div>
  }

  return (
    <div
      className={`${styles.content} ${className}`}
      // Contenido saneado con DOMPurify en `sanitizeHtml`.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
