import { useMemo } from 'react'
import { containsHtml, sanitizeHtml } from '../../utils/sanitizeHtml'
import styles from './HtmlContent.module.css'

interface HtmlContentProps {
  readonly content: string
  readonly className?: string | undefined
}

/** iTunes descriptions are either HTML or plain text with line breaks. */
export function HtmlContent({ content, className = '' }: HtmlContentProps) {
  const html = useMemo(() => (containsHtml(content) ? sanitizeHtml(content) : null), [content])

  if (html === null) {
    return <div className={`${styles.content} ${styles.plain} ${className}`}>{content}</div>
  }

  return (
    <div
      className={`${styles.content} ${className}`}
      // Sanitized with DOMPurify in `sanitizeHtml`.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
