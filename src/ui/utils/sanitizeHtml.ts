import DOMPurify from 'dompurify'

// Los enlaces de las descripciones apuntan a webs externas: se abren en otra pestaña
// sin dar acceso a `window.opener` (evita tabnabbing).
DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (node instanceof HTMLAnchorElement) {
    node.setAttribute('target', '_blank')
    node.setAttribute('rel', 'noopener noreferrer')
  }
})

/** Sanea HTML de terceros (iTunes) antes de interpretarlo: elimina scripts, handlers, etc. */
export const sanitizeHtml = (html: string): string =>
  DOMPurify.sanitize(html, { USE_PROFILES: { html: true }, ADD_ATTR: ['target'] })

const HTML_TAG = /<\/?[a-z][\s\S]*?>/i

export const containsHtml = (value: string): boolean => HTML_TAG.test(value)
