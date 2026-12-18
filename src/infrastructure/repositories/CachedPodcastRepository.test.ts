import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { PodcastRepository } from '@/domain'
import { buildPodcast } from '@/test/fixtures'
import { LocalStorageCache } from '../cache/LocalStorageCache'
import { createCachedPodcastRepository } from './CachedPodcastRepository'

const ONE_DAY = 24 * 60 * 60 * 1000

describe('CachedPodcastRepository', () => {
  let now: number
  let origin: PodcastRepository
  let repository: PodcastRepository

  beforeEach(() => {
    now = 0
    origin = {
      getTopPodcasts: vi
        .fn<PodcastRepository['getTopPodcasts']>()
        .mockResolvedValue([buildPodcast()]),
      getPodcastWithEpisodes: vi
        .fn<PodcastRepository['getPodcastWithEpisodes']>()
        .mockResolvedValue({
          podcast: { id: '1', title: 't', author: 'a', imageUrl: 'i' },
          episodes: [],
        }),
    }
    const cache = new LocalStorageCache({ ttlMs: ONE_DAY, namespace: 'test', now: () => now })
    repository = createCachedPodcastRepository(origin, cache)
  })

  it('hits the origin only once while the cache is fresh', async () => {
    await repository.getTopPodcasts()
    now += ONE_DAY - 1
    await repository.getTopPodcasts()

    expect(origin.getTopPodcasts).toHaveBeenCalledTimes(1)
  })

  it('requests the origin again once more than a day has passed', async () => {
    await repository.getTopPodcasts()
    now += ONE_DAY + 1
    await repository.getTopPodcasts()

    expect(origin.getTopPodcasts).toHaveBeenCalledTimes(2)
  })

  it('caches podcast details per podcast id', async () => {
    await repository.getPodcastWithEpisodes('1')
    await repository.getPodcastWithEpisodes('1')
    await repository.getPodcastWithEpisodes('2')

    expect(origin.getPodcastWithEpisodes).toHaveBeenCalledTimes(2)
  })

  it('deduplicates concurrent requests for the same resource', async () => {
    await Promise.all([repository.getTopPodcasts(), repository.getTopPodcasts()])

    expect(origin.getTopPodcasts).toHaveBeenCalledTimes(1)
  })

  it('does not cache failed requests', async () => {
    vi.mocked(origin.getTopPodcasts).mockRejectedValueOnce(new Error('boom'))

    await expect(repository.getTopPodcasts()).rejects.toThrow('boom')
    await expect(repository.getTopPodcasts()).resolves.toHaveLength(1)
  })
})
