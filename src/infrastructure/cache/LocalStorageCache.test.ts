import { beforeEach, describe, expect, it } from 'vitest'
import { LocalStorageCache } from './LocalStorageCache'

const ONE_DAY = 24 * 60 * 60 * 1000

describe('LocalStorageCache', () => {
  let now: number
  let cache: LocalStorageCache

  beforeEach(() => {
    now = 1_000_000
    cache = new LocalStorageCache({ ttlMs: ONE_DAY, namespace: 'test', now: () => now })
  })

  it('returns undefined for unknown keys', () => {
    expect(cache.get('missing')).toBeUndefined()
  })

  it('returns stored values and namespaces the keys', () => {
    cache.set('key', { a: 1 })

    expect(cache.get('key')).toEqual({ a: 1 })
    expect(window.localStorage.getItem('test:key')).not.toBeNull()
  })

  it('keeps values until the TTL is reached', () => {
    cache.set('key', 'value')
    now += ONE_DAY

    expect(cache.get('key')).toBe('value')
  })

  it('expires and removes values older than the TTL', () => {
    cache.set('key', 'value')
    now += ONE_DAY + 1

    expect(cache.get('key')).toBeUndefined()
    expect(window.localStorage.getItem('test:key')).toBeNull()
  })

  it('ignores corrupted entries', () => {
    window.localStorage.setItem('test:key', '{not json')

    expect(cache.get('key')).toBeUndefined()
  })
})
