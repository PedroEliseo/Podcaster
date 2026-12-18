import type { Cache } from './Cache'

interface CacheEntry<T> {
  readonly storedAt: number
  readonly value: T
}

interface LocalStorageCacheOptions {
  readonly ttlMs: number
  readonly namespace: string
  readonly storage?: Storage
  readonly now?: () => number
}

/**
 * Caché persistente en `localStorage` con caducidad por entrada.
 * Sobrevive a recargas y cierres del navegador, que es lo que pide el enunciado
 * ("solo se vuelva a solicitar si ha pasado más de un día").
 */
export class LocalStorageCache implements Cache {
  readonly #ttlMs: number
  readonly #namespace: string
  readonly #storage: Storage
  readonly #now: () => number

  constructor({
    ttlMs,
    namespace,
    storage = window.localStorage,
    now = Date.now,
  }: LocalStorageCacheOptions) {
    this.#ttlMs = ttlMs
    this.#namespace = namespace
    this.#storage = storage
    this.#now = now
  }

  get<T>(key: string): T | undefined {
    const raw = this.#storage.getItem(this.#keyFor(key))
    if (raw === null) return undefined

    const entry = this.#parse<T>(raw)
    if (!entry || this.#isExpired(entry)) {
      this.#storage.removeItem(this.#keyFor(key))
      return undefined
    }
    return entry.value
  }

  set<T>(key: string, value: T): void {
    const entry: CacheEntry<T> = { storedAt: this.#now(), value }
    const serialized = JSON.stringify(entry)

    try {
      this.#storage.setItem(this.#keyFor(key), serialized)
    } catch (error) {
      // Cuota llena: se purgan entradas caducadas y se reintenta una vez.
      this.#evictExpired()
      try {
        this.#storage.setItem(this.#keyFor(key), serialized)
      } catch {
        console.error(error)
      }
    }
  }

  #keyFor(key: string): string {
    return `${this.#namespace}:${key}`
  }

  #isExpired(entry: CacheEntry<unknown>): boolean {
    return this.#now() - entry.storedAt > this.#ttlMs
  }

  #parse<T>(raw: string): CacheEntry<T> | undefined {
    try {
      const parsed: unknown = JSON.parse(raw)
      return isCacheEntry<T>(parsed) ? parsed : undefined
    } catch {
      return undefined
    }
  }

  #evictExpired(): void {
    const prefix = `${this.#namespace}:`
    const keys = Array.from({ length: this.#storage.length }, (_, index) =>
      this.#storage.key(index),
    )

    for (const key of keys) {
      if (!key?.startsWith(prefix)) continue
      const entry = this.#parse(this.#storage.getItem(key) ?? '')
      if (!entry || this.#isExpired(entry)) this.#storage.removeItem(key)
    }
  }
}

const isCacheEntry = <T>(value: unknown): value is CacheEntry<T> =>
  typeof value === 'object' &&
  value !== null &&
  'storedAt' in value &&
  typeof value.storedAt === 'number' &&
  'value' in value
