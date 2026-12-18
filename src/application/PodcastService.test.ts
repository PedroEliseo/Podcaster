import { describe, expect, it, vi } from 'vitest'
import type { PodcastRepository } from '@/domain'
import { buildEpisode, buildPodcast } from '@/test/fixtures'
import { createPodcastService } from './PodcastService'

const createRepository = (): PodcastRepository => ({
  getTopPodcasts: vi
    .fn<PodcastRepository['getTopPodcasts']>()
    .mockResolvedValue([buildPodcast({ id: '1', summary: 'From the ranking' })]),
  getPodcastWithEpisodes: vi.fn<PodcastRepository['getPodcastWithEpisodes']>().mockResolvedValue({
    podcast: { id: '1', title: 'Title', author: 'Author', imageUrl: 'img' },
    episodes: [buildEpisode()],
  }),
})

describe('PodcastService', () => {
  it('merges the ranking summary into the podcast detail', async () => {
    const service = createPodcastService(createRepository())

    const detail = await service.getPodcastDetail('1')

    expect(detail).toMatchObject({ id: '1', title: 'Title', description: 'From the ranking' })
    expect(detail.episodes).toHaveLength(1)
  })

  it('uses an empty description when the podcast is not in the ranking', async () => {
    const repository = createRepository()
    vi.mocked(repository.getTopPodcasts).mockResolvedValue([])

    const detail = await createPodcastService(repository).getPodcastDetail('1')

    expect(detail.description).toBe('')
  })
})
