import type { PodcastRepository } from '@/domain'
import type { Cache } from '../cache/Cache'

export const cacheKeys = {
  topPodcasts: 'top-podcasts',
  podcast: (podcastId: string) => `podcast:${podcastId}`,
} as const

/** Decorator that adds a TTL cache to any repository and deduplicates in-flight requests. */
export const createCachedPodcastRepository = (
  repository: PodcastRepository,
  cache: Cache,
): PodcastRepository => {
  const inFlight = new Map<string, Promise<unknown>>()

  const withCache = <T>(key: string, load: () => Promise<T>): Promise<T> => {
    const cached = cache.get<T>(key)
    if (cached !== undefined) return Promise.resolve(cached)

    const pending = inFlight.get(key) as Promise<T> | undefined
    if (pending) return pending

    const request = load()
      .then((value) => {
        cache.set(key, value)
        return value
      })
      .finally(() => inFlight.delete(key))

    inFlight.set(key, request)
    return request
  }

  return {
    getTopPodcasts: () => withCache(cacheKeys.topPodcasts, () => repository.getTopPodcasts()),
    getPodcastWithEpisodes: (podcastId) =>
      withCache(cacheKeys.podcast(podcastId), () => repository.getPodcastWithEpisodes(podcastId)),
  }
}
