import { describe, expect, it } from 'vitest'
import { formatDate, formatDuration } from './formatters'

describe('formatDate', () => {
  it('formats as d/M/yyyy', () => {
    expect(formatDate('2016-03-01T12:00:00Z')).toBe('1/3/2016')
    expect(formatDate('2015-12-17T12:00:00Z')).toBe('17/12/2015')
  })

  it('returns a dash for invalid dates', () => {
    expect(formatDate('not a date')).toBe('-')
  })
})

describe('formatDuration', () => {
  it('formats durations under an hour as mm:ss', () => {
    expect(formatDuration(840_000)).toBe('14:00')
    expect(formatDuration(903_000)).toBe('15:03')
    expect(formatDuration(5_000)).toBe('00:05')
  })

  it('includes the hours when needed', () => {
    expect(formatDuration(3_723_000)).toBe('1:02:03')
  })

  it('returns a dash when the duration is unknown', () => {
    expect(formatDuration(null)).toBe('-')
    expect(formatDuration(-1)).toBe('-')
  })
})
