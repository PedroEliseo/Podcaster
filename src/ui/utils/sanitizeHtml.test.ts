import { describe, expect, it } from 'vitest'
import { containsHtml, sanitizeHtml } from './sanitizeHtml'

describe('sanitizeHtml', () => {
  it('keeps safe markup', () => {
    expect(sanitizeHtml('<p>Hello <strong>world</strong></p>')).toBe(
      '<p>Hello <strong>world</strong></p>',
    )
  })

  it('removes scripts and inline event handlers', () => {
    const result = sanitizeHtml('<img src="x" onerror="alert(1)"><script>alert(1)</script>')

    expect(result).not.toContain('onerror')
    expect(result).not.toContain('<script')
  })

  it('opens links in a new tab safely', () => {
    expect(sanitizeHtml('<a href="https://a.com">a</a>')).toBe(
      '<a href="https://a.com" target="_blank" rel="noopener noreferrer">a</a>',
    )
  })
})

describe('containsHtml', () => {
  it('detects html tags', () => {
    expect(containsHtml('Hello <br/> world')).toBe(true)
    expect(containsHtml('<p>text</p>')).toBe(true)
  })

  it('ignores plain text with angle brackets', () => {
    expect(containsHtml('Plain text\nwith lines')).toBe(false)
    expect(containsHtml('1 < 2 and 3 > 2')).toBe(false)
  })
})
