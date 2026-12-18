import DOMPurify from 'dompurify'

// Description links point to external sites: open them in a new tab without exposing `window.opener`.
DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (node instanceof HTMLAnchorElement) {
    node.setAttribute('target', '_blank')
    node.setAttribute('rel', 'noopener noreferrer')
  }
})

export const sanitizeHtml = (html: string): string =>
  DOMPurify.sanitize(html, { USE_PROFILES: { html: true }, ADD_ATTR: ['target'] })

const HTML_TAG = /<\/?[a-z][\s\S]*?>/i

export const containsHtml = (value: string): boolean => HTML_TAG.test(value)
