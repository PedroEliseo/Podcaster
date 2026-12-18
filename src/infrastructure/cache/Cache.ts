/** Caché clave/valor con caducidad (TTL). */
export interface Cache {
  get<T>(key: string): T | undefined
  set<T>(key: string, value: T): void
}
