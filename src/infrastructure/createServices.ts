import { createPodcastService, type PodcastService } from '@/application/PodcastService'
import { LocalStorageCache } from './cache/LocalStorageCache'
import { createFetchHttpClient } from './http/HttpClient'
import { createItunesPodcastRepository } from './itunes/ItunesPodcastRepository'
import { createCachedPodcastRepository } from './repositories/CachedPodcastRepository'

export const ONE_DAY_MS = 24 * 60 * 60 * 1000

export interface Services {
  readonly podcastService: PodcastService
}

/** Composition root: único punto donde se ensamblan las implementaciones concretas. */
export const createServices = (): Services => {
  const http = createFetchHttpClient({ corsProxyUrl: import.meta.env.VITE_CORS_PROXY_URL })
  const cache = new LocalStorageCache({ ttlMs: ONE_DAY_MS, namespace: 'podcaster' })
  const repository = createCachedPodcastRepository(createItunesPodcastRepository(http), cache)

  return { podcastService: createPodcastService(repository) }
}
